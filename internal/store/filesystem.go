package store

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"

	"aicv/internal/models"
)

type FilesystemStore struct {
	root string
}

type documentIndex struct {
	Documents []models.DocumentMeta `json:"documents"`
}

func NewFilesystemStore(root string) *FilesystemStore {
	return &FilesystemStore{root: root}
}

func (s *FilesystemStore) Ensure() error {
	paths := []string{
		s.root,
		filepath.Join(s.root, "documents"),
	}
	for _, p := range paths {
		if err := os.MkdirAll(p, 0o755); err != nil {
			return err
		}
	}

	// 确保根目录存在
	if err := os.MkdirAll(s.root, 0o755); err != nil {
		return err
	}

	_, err := os.Stat(s.indexPath())
	if errors.Is(err, os.ErrNotExist) {
		if err := s.writeJSON(s.indexPath(), documentIndex{Documents: []models.DocumentMeta{}}); err != nil {
			return err
		}
	}

	_, err = os.Stat(s.settingPath())
	if errors.Is(err, os.ErrNotExist) {
		defaultSettings := models.AppSettings{
			BaseUrl: "",
			ApiKey:  "",
		}
		if err := s.writeJSON(s.settingPath(), defaultSettings); err != nil {
			return err
		}
	}
	return nil
}

func (s *FilesystemStore) indexPath() string {
	return filepath.Join(s.root, "documents", "index.json")
}

func (s *FilesystemStore) documentDir(documentID string) string {
	return filepath.Join(s.root, "documents", documentID)
}

func (s *FilesystemStore) settingPath() string {
	return filepath.Join(s.root, "settings.json")
}

func (s *FilesystemStore) metaPath(documentID string) string {
	return filepath.Join(s.documentDir(documentID), "meta.json")
}

func (s *FilesystemStore) branchPath(documentID, branchID string) string {
	return filepath.Join(s.documentDir(documentID), "branches", branchID+".json")
}

func (s *FilesystemStore) snapshotPath(documentID, snapshotID string) string {
	return filepath.Join(s.documentDir(documentID), "snapshots", snapshotID+".json")
}

func (s *FilesystemStore) readIndex() (documentIndex, error) {
	var idx documentIndex
	if err := s.readJSON(s.indexPath(), &idx); err != nil {
		return documentIndex{}, err
	}
	return idx, nil
}

func (s *FilesystemStore) saveIndex(idx documentIndex) error {
	return s.writeJSON(s.indexPath(), idx)
}

func (s *FilesystemStore) ListDocuments() ([]models.DocumentMeta, error) {
	idx, err := s.readIndex()
	if err != nil {
		return nil, err
	}
	return idx.Documents, nil
}

func (s *FilesystemStore) SaveDocumentMeta(meta models.DocumentMeta) error {
	if err := os.MkdirAll(filepath.Join(s.documentDir(meta.ID), "branches"), 0o755); err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Join(s.documentDir(meta.ID), "snapshots"), 0o755); err != nil {
		return err
	}
	idx, err := s.readIndex()
	if err != nil {
		return err
	}
	updated := false
	for i := range idx.Documents {
		if idx.Documents[i].ID == meta.ID {
			idx.Documents[i] = meta
			updated = true
			break
		}
	}
	if !updated {
		idx.Documents = append(idx.Documents, meta)
	}
	if err := s.saveIndex(idx); err != nil {
		return err
	}
	return s.writeJSON(s.metaPath(meta.ID), meta)
}

func (s *FilesystemStore) DeleteDocument(documentID string) error {
	idx, err := s.readIndex()
	if err != nil {
		return err
	}
	filtered := make([]models.DocumentMeta, 0, len(idx.Documents))
	for _, doc := range idx.Documents {
		if doc.ID != documentID {
			filtered = append(filtered, doc)
		}
	}
	idx.Documents = filtered
	if err := s.saveIndex(idx); err != nil {
		return err
	}
	return os.RemoveAll(s.documentDir(documentID))
}

func (s *FilesystemStore) GetDocumentMeta(documentID string) (models.DocumentMeta, error) {
	var meta models.DocumentMeta
	if err := s.readJSON(s.metaPath(documentID), &meta); err != nil {
		return models.DocumentMeta{}, err
	}
	return meta, nil
}

func (s *FilesystemStore) SaveBranch(branch models.ResumeBranch) error {
	if err := os.MkdirAll(filepath.Dir(s.branchPath(branch.DocumentID, branch.ID)), 0o755); err != nil {
		return err
	}
	return s.writeJSON(s.branchPath(branch.DocumentID, branch.ID), branch)
}

func (s *FilesystemStore) DeleteBranch(documentID, branchID string) error {
	if err := os.Remove(s.branchPath(documentID, branchID)); err != nil {
		return err
	}
	return nil
}

func (s *FilesystemStore) GetBranch(documentID, branchID string) (models.ResumeBranch, error) {
	var branch models.ResumeBranch
	if err := s.readJSON(s.branchPath(documentID, branchID), &branch); err != nil {
		return models.ResumeBranch{}, err
	}
	return branch, nil
}

func (s *FilesystemStore) ListBranches(documentID string, branchIDs []string) ([]models.ResumeBranch, error) {
	branches := make([]models.ResumeBranch, 0, len(branchIDs))
	for _, id := range branchIDs {
		branch, err := s.GetBranch(documentID, id)
		if err != nil {
			return nil, err
		}
		branches = append(branches, branch)
	}
	return branches, nil
}

func (s *FilesystemStore) SaveSnapshot(snapshot models.Snapshot) error {
	if err := os.MkdirAll(filepath.Dir(s.snapshotPath(snapshot.DocumentID, snapshot.ID)), 0o755); err != nil {
		return err
	}
	return s.writeJSON(s.snapshotPath(snapshot.DocumentID, snapshot.ID), snapshot)
}

func (s *FilesystemStore) DeleteSnapshot(documentID, snapshotID string) error {
	return os.Remove(s.snapshotPath(documentID, snapshotID))
}

func (s *FilesystemStore) GetSnapshot(documentID, snapshotID string) (models.Snapshot, error) {
	var snapshot models.Snapshot
	if err := s.readJSON(s.snapshotPath(documentID, snapshotID), &snapshot); err != nil {
		return models.Snapshot{}, err
	}
	return snapshot, nil
}

func (s *FilesystemStore) ListSnapshots(documentID string) ([]models.Snapshot, error) {
	glob := filepath.Join(s.documentDir(documentID), "snapshots", "*.json")
	matches, err := filepath.Glob(glob)
	if err != nil {
		return nil, err
	}
	snapshots := make([]models.Snapshot, 0, len(matches))
	for _, path := range matches {
		var snapshot models.Snapshot
		if err := s.readJSON(path, &snapshot); err != nil {
			return nil, err
		}
		snapshots = append(snapshots, snapshot)
	}
	return snapshots, nil
}

func (s *FilesystemStore) SaveSettings(settings models.AppSettings) error {
	return s.writeJSON(s.settingPath(), settings)
}

func (s *FilesystemStore) GetSettings() (models.AppSettings, error) {
	var settings models.AppSettings
	_, err := os.Stat(s.settingPath())
	if os.IsNotExist(err) {
		return models.AppSettings{
			BaseUrl: "",
			ApiKey:  "",
		}, nil
	}
	if err := s.readJSON(s.settingPath(), &settings); err != nil {
		return models.AppSettings{}, err
	}
	return settings, nil
}

func (s *FilesystemStore) readJSON(path string, dest any) error {
	data, err := os.ReadFile(path)
	if err != nil {
		return err
	}
	if err := json.Unmarshal(data, dest); err != nil {
		return fmt.Errorf("unmarshal %s: %w", path, err)
	}
	return nil
}

func (s *FilesystemStore) writeJSON(path string, value any) error {
	data, err := json.MarshalIndent(value, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, data, 0o644)
}
