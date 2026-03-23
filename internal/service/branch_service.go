package service

import (
	"strings"
	"time"

	"aicv/internal/models"
	"aicv/internal/store"

	"github.com/google/uuid"
)

type BranchService struct {
	store *store.FilesystemStore
}

func NewBranchService(store *store.FilesystemStore) *BranchService {
	return &BranchService{store: store}
}

func (s *BranchService) ListBranches(documentID string) ([]models.ResumeBranch, error) {
	doc, err := s.store.GetDocumentMeta(documentID)
	if err != nil {
		return nil, err
	}
	return s.store.ListBranches(documentID, doc.BranchIDs)
}

func (s *BranchService) CreateBranch(documentID, fromSnapshotID, name string) (models.ResumeBranch, error) {
	doc, err := s.store.GetDocumentMeta(documentID)
	if err != nil {
		return models.ResumeBranch{}, err
	}
	if strings.TrimSpace(name) == "" {
		name = "新分支"
	}
	if strings.TrimSpace(fromSnapshotID) == "" {
		branches, err := s.store.ListBranches(documentID, doc.BranchIDs)
		if err != nil {
			return models.ResumeBranch{}, err
		}
		fromSnapshotID = branches[0].HeadSnapshotID
	}
	branch := models.ResumeBranch{
		ID:             uuid.NewString(),
		DocumentID:     documentID,
		Name:           name,
		BaseSnapshotID: fromSnapshotID,
		HeadSnapshotID: fromSnapshotID,
		UpdatedAt:      time.Now().Format(time.RFC3339),
	}
	doc.BranchIDs = append(doc.BranchIDs, branch.ID)
	doc.UpdatedAt = time.Now().Format(time.RFC3339)
	if err := s.store.SaveBranch(branch); err != nil {
		return models.ResumeBranch{}, err
	}
	if err := s.store.SaveDocumentMeta(doc); err != nil {
		return models.ResumeBranch{}, err
	}
	return branch, nil
}

func (s *BranchService) SwitchBranch(documentID, branchID string) (models.DocumentPayload, error) {
	doc, err := s.store.GetDocumentMeta(documentID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	branches, err := s.store.ListBranches(documentID, doc.BranchIDs)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	selected, err := s.store.GetBranch(documentID, branchID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	snapshots, err := s.store.ListSnapshots(documentID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	head, err := s.store.GetSnapshot(documentID, selected.HeadSnapshotID)
	if err != nil {
		return models.DocumentPayload{}, err
	}
	return models.DocumentPayload{Document: doc, Branches: branches, Snapshots: snapshots, CurrentBranch: selected, Content: head.Content}, nil
}
