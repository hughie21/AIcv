package bootstrap

import (
	"os"
	"path/filepath"
	"runtime"

	"aicv/internal/store"
)

type AppState struct {
	Store *store.FilesystemStore
}

func NewAppState() (*AppState, error) {
	root, err := resolveDataRoot()
	if err != nil {
		return nil, err
	}
	fs := store.NewFilesystemStore(root)
	if err := fs.Ensure(); err != nil {
		return nil, err
	}
	return &AppState{Store: fs}, nil
}

func resolveDataRoot() (string, error) {
	if runtime.GOOS == "windows" {
		appData := os.Getenv("APPDATA")
		if appData != "" {
			return filepath.Join(appData, "aicv", "data"), nil
		}
	}
	cfg, err := os.UserConfigDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(cfg, "aicv", "data"), nil
}
