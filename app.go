package main

import (
	"context"
	"strings"

	"aicv/internal/bootstrap"
	"aicv/internal/models"
	"aicv/internal/service"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type App struct {
	ctx             context.Context
	state           *bootstrap.AppState
	documentService *service.DocumentService
	branchService   *service.BranchService
	snapshotService *service.SnapshotService
	aiService       *service.AIService
	exportService   *service.ExportService
	settingService  *service.SettingService
}

func NewApp() *App {
	state, err := bootstrap.NewAppState()
	if err != nil {
		panic(err)
	}
	return &App{
		state:           state,
		documentService: service.NewDocumentService(state.Store),
		branchService:   service.NewBranchService(state.Store),
		snapshotService: service.NewSnapshotService(state.Store),
		aiService:       service.NewAIService(),
		exportService:   service.NewExportService(),
		settingService:  service.NewSettingService(state.Store),
	}
}

func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *App) ListDocuments() ([]models.DocumentMeta, error) {
	return a.documentService.ListDocuments()
}

func (a *App) CreateDocument(name string) (models.DocumentPayload, error) {
	return a.documentService.CreateDocument(name)
}

func (a *App) RenameDocument(id string, name string) error {
	return a.documentService.RenameDocument(id, name)
}

func (a *App) DeleteDocument(id string) error {
	return a.documentService.DeleteDocument(id)
}

func (a *App) DuplicateDocument(id string, newName string) (models.DocumentPayload, error) {
	return a.documentService.DuplicateDocument(id, newName)
}

func (a *App) GetDocument(id string) (models.DocumentPayload, error) {
	return a.documentService.GetDocument(id)
}

func (a *App) ListBranches(documentID string) ([]models.ResumeBranch, error) {
	return a.branchService.ListBranches(documentID)
}

func (a *App) CreateBranch(documentID string, fromSnapshotID string, name string) (models.ResumeBranch, error) {
	return a.branchService.CreateBranch(documentID, fromSnapshotID, name)
}

func (a *App) DeleteBranch(documentID string, branchID string) error {
	return a.branchService.DeleteBranch(documentID, branchID)
}

func (a *App) SwitchBranch(documentID string, branchID string) (models.DocumentPayload, error) {
	return a.branchService.SwitchBranch(documentID, branchID)
}

func (a *App) ListSnapshots(documentID string, branchID string) ([]models.Snapshot, error) {
	return a.snapshotService.ListSnapshots(documentID, branchID)
}

func (a *App) SaveSnapshot(input models.SaveSnapshotInput) (models.Snapshot, error) {
	if strings.TrimSpace(input.Source) == "" {
		input.Source = "manual"
	}
	if strings.TrimSpace(input.TemplateID) == "" {
		input.TemplateID = "minimal"
	}
	return a.snapshotService.SaveSnapshot(input)
}

func (a *App) RestoreSnapshot(documentID string, branchID string, snapshotID string) (models.DocumentPayload, error) {
	return a.snapshotService.RestoreSnapshot(documentID, branchID, snapshotID)
}

func (a *App) GenerateResume(input models.GenerateResumeInput) (models.GenerateResumeResult, error) {
	content := a.aiService.Generate(input)
	snapshot, err := a.snapshotService.SaveSnapshot(models.SaveSnapshotInput{
		DocumentID: input.DocumentID,
		BranchID:   input.BranchID,
		Source:     "ai",
		TemplateID: input.TemplateID,
		Content:    content,
	})
	if err != nil {
		return models.GenerateResumeResult{}, err
	}
	return models.GenerateResumeResult{Content: content, Snapshot: snapshot}, nil
}

func (a *App) ListTemplates() ([]models.TemplateMeta, error) {
	return []models.TemplateMeta{
		{ID: "minimal", Name: "简洁专业", Description: "适合绝大多数岗位投递。"},
		{ID: "modern", Name: "现代双栏", Description: "强调结构与信息密度。"},
		{ID: "tech", Name: "技术风格", Description: "突出项目与技能模块。"},
	}, nil
}

func (a *App) ExportPDF(input models.ExportPDFInput) (models.ExportResult, error) {
	return a.exportService.Export(input)
}

func (a *App) GetAppState() (models.InitialAppState, error) {
	documents, err := a.documentService.ListDocuments()
	if err != nil {
		return models.InitialAppState{}, err
	}
	templates, _ := a.ListTemplates()
	state := models.InitialAppState{Documents: documents, Templates: templates}
	if len(documents) == 0 {
		return state, nil
	}
	payload, err := a.documentService.GetDocument(documents[0].ID)
	if err != nil {
		return models.InitialAppState{}, err
	}
	state.ActiveDocument = &payload
	return state, nil
}

func (a *App) SaveFileDialog(name string) (string, error) {
	saved, err := runtime.SaveFileDialog(a.ctx, runtime.SaveDialogOptions{
		DefaultFilename: name,
		Title:           "Save File",
		Filters: []runtime.FileFilter{
			{
				DisplayName: "PDF Files",
				Pattern:     "*.pdf",
			},
		},
	})
	if err != nil {
		return "", err
	}
	return saved, nil
}

func (a *App) SaveSetting(input models.AppSettings) error {
	err := a.settingService.SaveSettings(&input)
	if err != nil {
		return err
	}
	return nil
}

func (a *App) GetSetting() (models.AppSettings, error) {
	setting, err := a.settingService.GetSettings()
	if err != nil {
		return models.AppSettings{}, err
	}
	return *setting, nil
}
