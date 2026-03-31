package service

import (
	"aicv/internal/models"
	"aicv/internal/store"
)

type SettingService struct {
	store *store.FilesystemStore
}

func NewSettingService(store *store.FilesystemStore) *SettingService {
	return &SettingService{store: store}
}

func (s *SettingService) GetSettings() (*models.AppSettings, error) {
	settings, err := s.store.GetSettings()
	if err != nil {
		return nil, err
	}
	return &settings, nil
}

func (s *SettingService) SaveSettings(settings *models.AppSettings) error {
	return s.store.SaveSettings(*settings)
}
