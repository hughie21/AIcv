package service

import (
	"sort"
	"strings"
	"time"

	"aicv/internal/models"
	"aicv/internal/store"

	"github.com/google/uuid"
)

type DocumentService struct {
	store *store.FilesystemStore
}

func NewDocumentService(store *store.FilesystemStore) *DocumentService {
	return &DocumentService{store: store}
}

func (s *DocumentService) ListDocuments() ([]models.DocumentMeta, error) {
	docs, err := s.store.ListDocuments()
	if err != nil {
		return nil, err
	}
	sort.Slice(docs, func(i, j int) bool {
		return docs[i].UpdatedAt > docs[j].UpdatedAt
	})
	return docs, nil
}

func (s *DocumentService) CreateDocument(name string) (models.DocumentPayload, error) {
	if strings.TrimSpace(name) == "" {
		name = "未命名简历"
	}
	now := time.Now().Format(time.RFC3339)
	docID := uuid.NewString()
	branchID := uuid.NewString()
	snapshotID := uuid.NewString()
	content := defaultResumeContent(name)
	doc := models.DocumentMeta{
		ID:        docID,
		Name:      name,
		CreatedAt: now,
		UpdatedAt: now,
		BranchIDs: []string{branchID},
	}
	branch := models.ResumeBranch{
		ID:             branchID,
		DocumentID:     docID,
		Name:           "main",
		BaseSnapshotID: snapshotID,
		HeadSnapshotID: snapshotID,
		UpdatedAt:      now,
	}
	snapshot := models.Snapshot{
		ID:           snapshotID,
		DocumentID:   docID,
		BranchID:     branchID,
		CreatedAt:    now,
		Source:       "manual",
		TemplateID:   "minimal",
		StyleOptions: defaultResumeStyleOptions(),
		ModuleConfig: defaultModuleConfig(),
		Content:      content,
	}
	if err := s.store.SaveDocumentMeta(doc); err != nil {
		return models.DocumentPayload{}, err
	}
	if err := s.store.SaveBranch(branch); err != nil {
		return models.DocumentPayload{}, err
	}
	if err := s.store.SaveSnapshot(snapshot); err != nil {
		return models.DocumentPayload{}, err
	}
	return models.DocumentPayload{Document: doc, Branches: []models.ResumeBranch{branch}, Snapshots: []models.Snapshot{snapshot}, CurrentBranch: branch, TemplateID: snapshot.TemplateID, StyleOptions: snapshot.StyleOptions, ModuleConfig: snapshot.ModuleConfig, Content: content}, nil
}

func (s *DocumentService) RenameDocument(id string, name string) error {
	doc, err := s.store.GetDocumentMeta(id)
	if err != nil {
		return err
	}
	doc.Name = strings.TrimSpace(name)
	doc.UpdatedAt = time.Now().Format(time.RFC3339)
	return s.store.SaveDocumentMeta(doc)
}

func (s *DocumentService) DeleteDocument(id string) error {
	return s.store.DeleteDocument(id)
}

func (s *DocumentService) DuplicateDocument(id string, newName string) (models.DocumentPayload, error) {
	payload, err := s.GetDocument(id)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	cloned, err := s.CreateDocument(newName)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	cloned.Content = payload.Content
	return cloned, nil
}

func (s *DocumentService) GetDocument(id string) (models.DocumentPayload, error) {
	doc, err := s.store.GetDocumentMeta(id)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	branches, err := s.store.ListBranches(id, doc.BranchIDs)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	snapshots, err := s.store.ListSnapshots(id)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	current := branches[0]
	for _, branch := range branches {
		if branch.Name == "main" {
			current = branch
			break
		}
	}
	head, err := s.store.GetSnapshot(id, current.HeadSnapshotID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	head = hydrateSnapshot(head)
	return models.DocumentPayload{Document: doc, Branches: branches, Snapshots: snapshots, CurrentBranch: current, TemplateID: head.TemplateID, StyleOptions: head.StyleOptions, ModuleConfig: head.ModuleConfig, Content: head.Content}, nil
}

func defaultResumeContent(name string) models.ResumeContent {
	return models.ResumeContent{
		BasicInfo: models.BasicInfo{Name: name, Title: "目标岗位", Email: "name@example.com", Phone: "+86 138-0000-0000", Location: "上海"},
		Summary:   "在这里填写你的职业亮点、业务成绩和技术优势。",
		Experiences: []models.Experience{{
			ID:        uuid.NewString(),
			Company:   "示例公司",
			Role:      "前端工程师",
			Location:  "上海",
			StartDate: "2022-01",
			EndDate:   "2023-06",
			Achievements: []string{
				"负责核心业务系统的前端架构设计与实现。",
				"推动组件化建设，提升研发效率与一致性。",
			},
		}},
		Projects: []models.Project{{
			ID:          uuid.NewString(),
			Name:        "AI 简历助手",
			Role:        "产品 / 前端负责人",
			Description: "面向求职场景的多版本简历编辑与生成工具。",
			Highlights:  []string{"支持多文档与分支管理", "提供模板切换与预览导出"},
			TechStack:   []string{"Vue 3", "Wails", "Go"},
		}},
		Education: []models.EducationEntry{{
			ID:        uuid.NewString(),
			School:    "示例大学",
			Degree:    "本科",
			Major:     "计算机科学与技术",
			StartDate: "2017-09",
			EndDate:   "2021-06",
		}},
		Skills: []models.SkillGroup{{
			ID:    uuid.NewString(),
			Name:  "技术栈",
			Items: []string{"Vue 3", "JavaScript", "Go", "Wails"},
		}},
	}
}


func defaultResumeStyleOptions() models.ResumeStyleOptions {
	return models.ResumeStyleOptions{
		OnePageMode:  false,
		ModuleGap:    18,
		LineHeight:   1.6,
		PageMargin:   24,
		InfoStyle:    "text",
		ThemeColor:   "#2563eb",
		HeadingStyle: "bar",
		DateFormat:   "ym",
		DateAlign:    "right",
		FontSize:     14,
	}
}

func defaultModuleConfig() []models.ModuleConfigItem {
	ids := []string{"basicInfo", "education", "experiences", "projects", "researches", "awards", "portfolios", "otherExperiences", "summary"}
	labels := []string{"基本信息", "教育经历", "工作经历", "项目经历", "研究经历", "荣誉奖项", "作品集", "其他经历", "个人总结"}
	result := make([]models.ModuleConfigItem, 0, len(ids))
	for idx := range ids {
		result = append(result, models.ModuleConfigItem{
			ID:        ids[idx],
			Label:     labels[idx],
			Visible:   true,
			Removable: ids[idx] != "basicInfo",
			Order:     idx,
		})
	}
	return result
}
