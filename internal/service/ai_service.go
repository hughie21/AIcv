package service

import (
	"fmt"
	"strings"

	"aicv/internal/models"
)

type AIService struct{}

func NewAIService() *AIService {
	return &AIService{}
}

func (s *AIService) Generate(input models.GenerateResumeInput) models.ResumeContent {
	name := input.Candidate.Name
	if strings.TrimSpace(name) == "" {
		name = "候选人"
	}
	title := input.JobTitle
	if strings.TrimSpace(title) == "" {
		title = "目标岗位"
	}
	summary := fmt.Sprintf("%s，聚焦%s方向，能够结合 JD 关键词快速重组简历内容，突出与岗位最相关的业务成果、项目经验与技术能力。", name, title)
	if strings.TrimSpace(input.JD) != "" {
		summary += " 已根据输入的职位描述生成首版结构化内容，可继续手动润色。"
	}
	return models.ResumeContent{
		BasicInfo: models.BasicInfo{
			Name:     name,
			Title:    title,
			Email:    input.Candidate.Email,
			Phone:    input.Candidate.Phone,
			Location: input.Candidate.Location,
			Website:  input.Candidate.Website,
			LinkedIn: input.Candidate.LinkedIn,
			Github:   input.Candidate.Github,
		},
		Summary: summary,
		Experiences: []models.Experience{{
			ID:        "ai-exp-1",
			Company:   "AI 优化后的经历示例",
			Role:      title,
			Location:  "中国",
			StartDate: "2023-01",
			EndDate:   "至今",
			Achievements: []string{
				"围绕岗位需求提炼最相关的业务结果与指标，增强简历匹配度。",
				"将原始经历改写为结果导向表达，突出影响范围、复杂度与协作价值。",
			},
		}},
		Projects: []models.Project{{
			ID:          "ai-proj-1",
			Name:        "定制化简历生成项目",
			Role:        title,
			Description: "根据 JD 与候选人经历自动生成结构化简历内容。",
			Highlights:  []string{"支持多分支版本管理", "支持模板预览与导出配置"},
			TechStack:   []string{"Wails", "Vue 3", "Go", "Element Plus"},
		}},
		Education: []models.EducationEntry{{
			ID:        "ai-edu-1",
			School:    "示例大学",
			Degree:    "本科",
			Major:     "计算机相关专业",
			StartDate: "2017-09",
			EndDate:   "2021-06",
		}},
		Skills: []models.SkillGroup{{
			ID:    "ai-skill-1",
			Name:  "岗位匹配技能",
			Items: []string{"需求分析", "内容重写", "简历结构化", "结果导向表达"},
		}},
		CustomSections: []models.CustomSection{{
			ID:    "ai-custom-1",
			Title: "JD 关键词",
			Items: []string{truncate(input.JD, 120), truncate(input.Experience, 120), defaultTone(input.Tone)},
		}},
	}
}

func truncate(value string, limit int) string {
	value = strings.TrimSpace(value)
	if value == "" {
		return "未提供额外信息"
	}
	runes := []rune(value)
	if len(runes) <= limit {
		return value
	}
	return string(runes[:limit]) + "…"
}

func defaultTone(tone string) string {
	if strings.TrimSpace(tone) == "" {
		return "推荐风格：专业、简洁、结果导向"
	}
	return "目标语气：" + tone
}
