function callApp(method, ...args) {
  const fn = window?.go?.main?.App?.[method]
  if (typeof fn !== 'function') {
    return Promise.reject(new Error(`Wails binding not ready: ${method}`))
  }
  return fn(...args)
}

export const appApi = {
  getAppState: () => callApp('GetAppState'),
  getSetting: () => callApp('GetSetting'),
  getDocument: (documentId) => callApp('GetDocument', documentId),
  createDocument: (name) => callApp('CreateDocument', name),
  renameDocument: (id, name) => callApp('RenameDocument', id, name),
  deleteDocument: (id) => callApp('DeleteDocument', id),
  duplicateDocument: (id, newName) => callApp('DuplicateDocument', id, newName),
  listBranches: (documentId) => callApp('ListBranches', documentId),
  createBranch: (documentId, fromSnapshotId, name) => callApp('CreateBranch', documentId, fromSnapshotId, name),
  deleteBranch: (documentId, branchId) => callApp('DeleteBranch', documentId, branchId),
  switchBranch: (documentId, branchId) => callApp('SwitchBranch', documentId, branchId),
  listSnapshots: (documentId, branchId) => callApp('ListSnapshots', documentId, branchId),
  saveSnapshot: (payload) => callApp('SaveSnapshot', payload),
  restoreSnapshot: (documentId, branchId, snapshotId) => callApp('RestoreSnapshot', documentId, branchId, snapshotId),
  generateResume: (payload, setting) => callApp('GenerateResume', payload, setting),
  exportPdf: (payload) => callApp('ExportPDF', payload),
  saveFileDialog: (payload) => callApp('SaveFileDialog', payload),
  saveSetting: (payload) => callApp('SaveSetting', payload)
}
