package service

import "aicv/internal/models"

func hydrateSnapshot(snapshot models.Snapshot) models.Snapshot {
	if snapshot.TemplateID == "" {
		snapshot.TemplateID = "minimal"
	}
	if snapshot.StyleOptions.ThemeColor == "" {
		snapshot.StyleOptions = defaultResumeStyleOptions()
	}
	if len(snapshot.ModuleConfig) == 0 {
		snapshot.ModuleConfig = defaultModuleConfig()
	}
	return snapshot
}
