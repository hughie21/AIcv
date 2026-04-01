package service

import (
	"sort"
	"time"

	"aicv/internal/models"
	"aicv/internal/store"

	"github.com/google/uuid"
)

type SnapshotService struct {
	store *store.FilesystemStore
}

func NewSnapshotService(store *store.FilesystemStore) *SnapshotService {
	return &SnapshotService{store: store}
}

func (s *SnapshotService) ListSnapshots(documentID, branchID string) ([]models.Snapshot, error) {
	snapshots, err := s.store.ListSnapshots(documentID)
	if err != nil {
		return nil, err
	}
	filtered := make([]models.Snapshot, 0, len(snapshots))
	for _, snapshot := range snapshots {
		if snapshot.BranchID == branchID {
			filtered = append(filtered, snapshot)
		}
	}
	sort.Slice(filtered, func(i, j int) bool {
		return filtered[i].CreatedAt > filtered[j].CreatedAt
	})
	return filtered, nil
}

func (s *SnapshotService) SaveSnapshot(input models.SaveSnapshotInput) (models.Snapshot, error) {
	now := time.Now().Format(time.RFC3339)
	snapshot := models.Snapshot{
		ID:           uuid.NewString(),
		DocumentID:   input.DocumentID,
		BranchID:     input.BranchID,
		CreatedAt:    now,
		Source:       input.Source,
		TemplateID:   input.TemplateID,
		StyleOptions: input.StyleOptions,
		ModuleConfig: input.ModuleConfig,
		Content:      input.Content,
	}
	snapshot = hydrateSnapshot(snapshot)
	if err := s.store.SaveSnapshot(snapshot); err != nil {
		return models.Snapshot{}, err
	}
	branch, err := s.store.GetBranch(input.DocumentID, input.BranchID)
	if err != nil {
		return models.Snapshot{}, err
	}
	branch.HeadSnapshotID = snapshot.ID
	branch.UpdatedAt = now
	if err := s.store.SaveBranch(branch); err != nil {
		return models.Snapshot{}, err
	}
	doc, err := s.store.GetDocumentMeta(input.DocumentID)
	if err != nil {
		return models.Snapshot{}, err
	}
	doc.UpdatedAt = now
	if err := s.store.SaveDocumentMeta(doc); err != nil {
		return models.Snapshot{}, err
	}
	return snapshot, nil
}

func (s *SnapshotService) RestoreSnapshot(documentID, branchID, snapshotID string) (models.DocumentPayload, error) {
	snapshot, err := s.store.GetSnapshot(documentID, snapshotID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	snapshot = hydrateSnapshot(snapshot)
	branch, err := s.store.GetBranch(documentID, branchID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	branch.HeadSnapshotID = snapshot.ID
	branch.UpdatedAt = time.Now().Format(time.RFC3339)
	if err := s.store.SaveBranch(branch); err != nil {
		return models.DocumentPayload{}, err
	}
	doc, err := s.store.GetDocumentMeta(documentID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	branches, err := s.store.ListBranches(documentID, doc.BranchIDs)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	snapshots, err := s.store.ListSnapshots(documentID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	return models.DocumentPayload{Document: doc, Branches: branches, Snapshots: snapshots, CurrentBranch: branch, TemplateID: snapshot.TemplateID, StyleOptions: snapshot.StyleOptions, ModuleConfig: snapshot.ModuleConfig, Content: snapshot.Content}, nil
}
