export const moduleDefinitions = [
  { id: 'basicInfo', label: '基本信息', kind: 'basic', visible: true, removable: false },
  { id: 'education', label: '教育经历', kind: 'list', visible: true, removable: true },
  { id: 'experiences', label: '工作经历', kind: 'list', visible: true, removable: true },
  { id: 'projects', label: '项目经历', kind: 'list', visible: true, removable: true },
  { id: 'researches', label: '研究经历', kind: 'list', visible: true, removable: true },
  { id: 'awards', label: '荣誉奖项', kind: 'list', visible: true, removable: true },
  { id: 'portfolios', label: '作品集', kind: 'list', visible: true, removable: true },
  { id: 'otherExperiences', label: '其他经历', kind: 'list', visible: true, removable: true },
  { id: 'summary', label: '个人总结', kind: 'summary', visible: true, removable: true }
]

export function createDefaultModuleConfig() {
  return moduleDefinitions.map((item, index) => ({
    id: item.id,
    label: item.label,
    visible: item.visible,
    removable: item.removable,
    order: index
  }))
}

export function getModuleDefinition(id) {
  return moduleDefinitions.find((item) => item.id === id) || null
}
