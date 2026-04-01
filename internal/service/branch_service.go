package service

import (
	"fmt"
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

func (s *BranchService) DeleteBranch(documentID string, branchID string) error {
	doc, err := s.store.GetDocumentMeta(documentID)
	if err != nil {
		return err
	}
	allBranches, err := s.store.ListBranches(documentID, doc.BranchIDs)
	if err != nil {
		return err
	}
	allSnapshots, err := s.store.ListSnapshots(documentID)
	if err != nil {
		return err
	}

	var branchSnapshots []models.Snapshot
	for _, snap := range allSnapshots {
		if snap.BranchID == branchID {
			branchSnapshots = append(branchSnapshots, snap)
		}
	}

	// 检查是否被其他分支引用
	for _, snap := range branchSnapshots {
		if isReferencedByOtherBranches(snap.ID, branchID, allBranches) {
			return fmt.Errorf("cannot delete branch: snapshot %s is referenced by another branch", snap.ID)
		}
	}

	for _, snap := range branchSnapshots {
		if err := s.store.DeleteSnapshot(documentID, snap.ID); err != nil {
			return fmt.Errorf("failed to delete snapshot %s: %w", snap.ID, err)
		}
	}

	if err := s.store.DeleteBranch(documentID, branchID); err != nil {
		return fmt.Errorf("failed to delete branch file: %w", err)
	}

	doc.BranchIDs = removeString(doc.BranchIDs, branchID)
	doc.UpdatedAt = time.Now().Format(time.RFC3339)

	if err := s.store.SaveDocumentMeta(doc); err != nil {
		return fmt.Errorf("failed to update document meta: %w", err)
	}
	return nil
}

func removeString(s []string, branchID string) []string {
	for i, v := range s {
		if v == branchID {
			return append(s[:i], s[i+1:]...)
		}
	}
	return s
}

func isReferencedByOtherBranches(snapshotID, excludeBranchID string, branches []models.ResumeBranch) bool {
	for _, branch := range branches {
		if branch.ID == excludeBranchID {
			continue
		}
		if branch.BaseSnapshotID == snapshotID || branch.HeadSnapshotID == snapshotID {
			return true
		}
	}
	return false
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
	head = hydrateSnapshot(head)
	return models.DocumentPayload{Document: doc, Branches: branches, Snapshots: snapshots, CurrentBranch: selected, TemplateID: head.TemplateID, StyleOptions: head.StyleOptions, ModuleConfig: head.ModuleConfig, Content: head.Content}, nil
}
