package service

import (
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"time"

	"aicv/internal/models"
)

type ExportService struct{}

func NewExportService() *ExportService {
	return &ExportService{}
}

func (s *ExportService) Export(input models.ExportPDFInput) (models.ExportResult, error) {
	dir, err := exportDir()
	if err != nil {
		return models.ExportResult{}, err
	}
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return models.ExportResult{}, err
	}
	path := filepath.Join(dir, fmt.Sprintf("resume-%s-%d.html", input.TemplateID, time.Now().Unix()))
	content := input.HTML
	if content == "" {
		content = "<html><body><h1>AI Resume Export Placeholder</h1><p>PDF export pipeline is ready for a real renderer.</p></body></html>"
	}
	if err := os.WriteFile(path, []byte(content), 0o644); err != nil {
		return models.ExportResult{}, err
	}
	return models.ExportResult{Path: path, Message: "已生成导出占位文件，可在下一步接入真实 PDF 渲染。"}, nil
}

func exportDir() (string, error) {
	if runtime.GOOS == "windows" {
		doc := os.Getenv("USERPROFILE")
		if doc != "" {
			return filepath.Join(doc, "Documents", "aicv-exports"), nil
		}
	}
	home, err := os.UserHomeDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(home, "aicv-exports"), nil
}
