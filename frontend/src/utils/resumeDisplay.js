function isFilled(value) {
  return String(value ?? '').trim().length > 0
}

function cleanText(value) {
  return String(value ?? '').trim()
}

function cleanEmptyParagraph(text) {
  // 当文本是空段落<p></p>或者<p><br/></p>时，将其替换为空字符串
  return text.replace(/<p><\/p>|<p><br><\/p>/g, '')
}

function cleanList(values) {
  return (Array.isArray(values) ? values : []).map(cleanText).filter(Boolean)
}

function cleanHtml(html) {
  if (!html) return ''
  return cleanEmptyParagraph(html)
}

function hasAny(entry, keys) {
  return keys.some((key) => {
    const value = entry?.[key]
    if (Array.isArray(value)) return cleanList(value).length > 0
    return isFilled(value)
  })
}

function cleanEntry(entry, textKeys = [], htmlKeys = []) {
  const next = { ...(entry || {}) }
  for (const key of textKeys) next[key] = cleanText(next[key])
  for (const key of htmlKeys) next[key] = cleanHtml(next[key])
  return next
}

function isModuleVisible(moduleConfig, id) {
  if (!Array.isArray(moduleConfig) || !moduleConfig.length) return true
  const match = moduleConfig.find((item) => item.id === id)
  return match ? match.visible !== false : true
}

function sortModules(moduleConfig) {
  return [...(moduleConfig || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

export function formatDateText(value, format = 'ym') {
  const text = cleanText(value)
  if (!text) return ''
  const normalized = text.replace(/\./g, '-').replace(/\//g, '-')
  const parts = normalized.split('-').filter(Boolean)
  const year = parts[0] || ''
  const month = parts[1] || ''
  if (!month) return year
  if (format === 'slash') return `${year}/${month}`
  if (format === 'cn') return `${year}年${month}月`
  return `${year}.${month}`
}

export function formatDateRange(start, end, format = 'ym') {
  const startText = formatDateText(start, format)
  const endText = formatDateText(end, format)
  if (!startText && !endText) return ''
  return [startText, endText].filter(Boolean).join(' - ')
}

export function getContactItems(basicInfo = {}, infoStyle = 'text') {
  const source = [
    { 
      key: 'phone', 
      label: '电话', 
      icon: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24c1.12.37 2.33.57 3.57.57c.55 0 1 .45 1 1V20c0 .55-.45 1-1 1c-9.39 0-17-7.61-17-17c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1c0 1.25.2 2.45.57 3.57c.11.35.03.74-.25 1.02l-2.2 2.2z', 
      viewBox: '0 0 24 24',
      value: cleanText(basicInfo.phone) 
    },
    { 
      key: 'email', 
      label: '邮箱', 
      icon: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z', 
      viewBox: '0 0 24 24',
      value: cleanText(basicInfo.email) 
    }
  ].filter((item) => item.value)
  return source.map((item) => ({
    ...item,
    prefix: infoStyle === 'icon' ? item.icon : infoStyle === 'text' ? item.label : ''
  }))
}

export function getOtherItems(basicInfo = {}, infoStyle = 'text') {
  var genderIcon = basicInfo.gender === '男'?"M576 128H896v320h-85.333333V273.664l-144.810667 144.810667a298.666667 298.666667 0 1 1-60.330667-60.330667L750.336 213.333333H576V128zM426.666667 384a213.333333 213.333333 0 1 0 0 426.666667 213.333333 213.333333 0 0 0 0-426.666667z"
  : "M512 170.688a213.312 213.312 0 0 1 10.752 426.368h-21.504A213.312 213.312 0 0 1 512 170.688z m42.688 508.992a298.752 298.752 0 1 0-85.376 0v45.824h-128v85.312h128v128h85.376v-128h128v-85.312h-128v-45.824z"
  const source = [
    { 
      key: 'city', 
      label: '城市', 
      icon: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z', 
      viewBox: '0 0 24 24',
      value: cleanText(basicInfo.city || basicInfo.location) 
    },
    {
      key: 'age',
      label: '年龄',
      icon: 'M822.613333 250.88c-23.893333 0-42.666667 18.773333-42.666666 42.666667v11.946666c0 18.773333-15.36 34.133333-34.133334 34.133334h-109.226666c-18.773333 0-34.133333-15.36-34.133334-34.133334v-20.48c0-18.773333-15.36-34.133333-34.133333-34.133333h-109.226667c-18.773333 0-34.133333 15.36-34.133333 34.133333v20.48c0 18.773333-15.36 34.133333-34.133333 34.133334h-109.226667c-18.773333 0-34.133333-15.36-34.133333-34.133334v-11.946666c0-23.893333-18.773333-42.666667-42.666667-42.666667-25.6 0-46.08 20.48-46.08 46.08V819.2c0 23.893333 18.773333 42.666667 42.666667 42.666667h621.226666c23.893333 0 42.666667-18.773333 42.666667-42.666667V293.546667c3.413333-23.893333-18.773333-42.666667-42.666667-42.666667z m-442.026666 443.733333c0 13.653333-11.946667 25.6-25.6 25.6h-35.84c-13.653333 0-25.6-11.946667-25.6-25.6v-35.84c0-15.36 11.946667-25.6 25.6-25.6h35.84c13.653333 0 25.6 11.946667 25.6 25.6v35.84z m0-177.493333c0 15.36-11.946667 25.6-25.6 25.6h-35.84c-13.653333 0-25.6-11.946667-25.6-25.6v-35.84c0-13.653333 11.946667-25.6 25.6-25.6h35.84c13.653333 0 25.6 11.946667 25.6 25.6v35.84z m175.786666 177.493333c0 13.653333-11.946667 25.6-25.6 25.6H494.933333c-15.36 0-25.6-11.946667-25.6-25.6v-35.84c0-15.36 11.946667-25.6 25.6-25.6h35.84c13.653333 0 25.6 11.946667 25.6 25.6v35.84z m0-177.493333c0 15.36-11.946667 25.6-25.6 25.6H494.933333c-15.36 0-25.6-11.946667-25.6-25.6v-35.84c0-13.653333 11.946667-25.6 25.6-25.6h35.84c13.653333 0 25.6 11.946667 25.6 25.6v35.84zM733.866667 694.613333c0 13.653333-11.946667 25.6-25.6 25.6h-35.84c-13.653333 0-25.6-11.946667-25.6-25.6v-35.84c0-15.36 11.946667-25.6 25.6-25.6h35.84c13.653333 0 25.6 11.946667 25.6 25.6v35.84z m0-177.493333c0 15.36-11.946667 25.6-25.6 25.6h-35.84c-13.653333 0-25.6-11.946667-25.6-25.6v-35.84c0-13.653333 11.946667-25.6 25.6-25.6h35.84c13.653333 0 25.6 11.946667 25.6 25.6v35.84z',
      viewBox: '0 0 1024 1024',
      value: cleanText(basicInfo.age)
    },
    {
      key: 'gender',
      label: '性别',
      icon: genderIcon,
      viewBox: '0 0 1024 1024',
      value: cleanText(basicInfo.gender)
    },
    {
      key: 'desiredCity',
      label: '期望城市',
      icon: "M511.743662 869.681332c-5.697769 0-11.139711-2.362814-15.026228-6.526647-12.138458-12.974499-297.224402-319.763744-297.224402-487.031329 0-172.185594 140.070152-312.27212 312.248583-312.27212s312.25677 140.086525 312.25677 312.27212c0 167.267585-285.09106 474.057853-297.226448 487.030305C522.88235 867.319541 517.441431 869.681332 511.743662 869.681332zM511.743662 105.002472c-149.480476 0-271.096325 121.617895-271.096325 271.119861 0 130.844024 212.120119 376.60124 271.096325 442.391642 58.975183-65.806775 271.105534-311.626413 271.105534-442.391642C782.849196 226.618321 661.225161 105.002472 511.743662 105.002472zM936.999019 960.980711l-850.520947 0c-7.330966 0-14.107299-3.903913-17.785062-10.238179-3.689019-6.335289-3.724835-14.161534-0.090051-20.527522l130.513496-228.989321c5.634324-9.870812 18.205641-13.295817 28.065196-7.68503 9.872858 5.624091 13.31219 18.193361 7.682983 28.064172l-112.975051 198.22669 779.070638 0-116.955712-197.952444c-5.783727-9.78997-2.536776-22.390963 7.234775-28.178783 9.740852-5.785773 22.39301-2.538823 28.195156 7.248078l135.280056 228.993414c3.761674 6.363941 3.823072 14.240329 0.157589 20.656459C951.209672 957.024609 944.393429 960.980711 936.999019 960.980711zM511.743662 508.478803c-66.200748 0-120.066563-53.862745-120.066563-120.072703 0-66.228377 53.865815-120.090099 120.066563-120.090099 66.208934 0 120.073726 53.864792 120.073726 120.090099C631.816365 454.616058 577.953619 508.478803 511.743662 508.478803zM511.743662 309.465191c-43.512003 0-78.915327 35.407418-78.915327 78.94091 0 43.51098 35.403325 78.923514 78.915327 78.923514 43.518143 0 78.922491-35.412534 78.922491-78.923514C590.666152 344.872608 555.262828 309.465191 511.743662 309.465191z",
      viewBox: '0 0 1024 1024',
      value: cleanText(basicInfo.desiredCity)
    },
    { 
      key: 'currentStatus', 
      label: '当前状态', 
      icon: 'M650.243667 21.696613a46.591942 46.591942 0 0 1 26.879967 67.839915l-60.479925 104.703869a46.527942 46.527942 0 0 1-50.239937 22.143973 297.919628 297.919628 0 0 0-151.359811 6.079992 46.591942 46.591942 0 0 1-53.887932-21.247974l-59.391926-102.911871A46.591942 46.591942 0 0 1 325.956073 31.296601 508.031365 508.031365 0 0 1 502.595852 0.00064a511.359361 511.359361 0 0 1 147.647815 21.695973z m180.287775 97.215878a46.463942 46.463942 0 0 0-70.079913 12.479985l-59.519925 103.039871a46.655942 46.655942 0 0 0 8.511989 57.279928 299.391626 299.391626 0 0 1 84.351895 139.519826 46.591942 46.591942 0 0 0 44.927944 34.239957h119.87185a46.591942 46.591942 0 0 0 45.631943-55.67993 511.359361 511.359361 0 0 0-173.695783-290.879637zM151.68429 884.991534A509.311363 509.311363 0 0 1 0.964479 614.399872a46.399942 46.399942 0 0 1 45.567943-55.80793H166.404272c20.927974 0 39.295951 13.951983 44.863944 34.111957 12.671984 45.439943 35.775955 87.295891 67.391916 122.303847a46.591942 46.591942 0 0 1 5.759992 54.527932L224.0042 874.367547a46.527942 46.527942 0 0 1-72.19191 10.559987z m414.655482-77.439903a46.463942 46.463942 0 0 1 50.239937 22.271972l60.415925 104.703869a46.527942 46.527942 0 0 1-26.879967 67.839915A511.103361 511.103361 0 0 1 502.595852 1023.99936a508.159365 508.159365 0 0 1-176.57578-31.359961 46.399942 46.399942 0 0 1-24.191969-66.879916l59.391925-102.911872a46.591942 46.591942 0 0 1 53.887933-21.247973 299.775625 299.775625 0 0 0 151.359811 6.015992z m392.19151-248.959689h-119.87185a46.527942 46.527942 0 0 0-44.927944 34.175957 299.519626 299.519626 0 0 1-84.351895 139.583826 46.527942 46.527942 0 0 0-8.511989 57.279928l59.519926 103.039871a46.463942 46.463942 0 0 0 70.079912 12.479985A511.61536 511.61536 0 0 0 1004.163225 614.399872a46.399942 46.399942 0 0 0-45.631943-55.74393zM46.596422 465.472058a46.463942 46.463942 0 0 1-45.631943-55.80793A509.183364 509.183364 0 0 1 151.68429 139.136466a46.463942 46.463942 0 0 1 72.19191 10.559987l60.543924 104.831869a46.527942 46.527942 0 0 1-5.823992 54.463932A304.38362 304.38362 0 0 0 211.204216 431.360101a46.591942 46.591942 0 0 1-44.799944 34.111957H46.532422z', 
      viewBox: '0 0 1024 1024',
      value: cleanText(basicInfo.currentStatus)
    },
    {
      key: 'desiredSalary',
      label: '期望薪资',
      icon: "M281.216 960h-42.816v-1.856A191.232 191.232 0 0 1 64 768V320h174.4V64h704v704a192 192 0 0 1-192 192z m46.784-89.6h422.4a102.4 102.4 0 0 0 102.4-102.4V153.6h-524.8zM153.536 768a102.4 102.4 0 0 0 84.864 100.608V409.6H153.536z m415.488-32v-73.856H449.28a30.912 30.912 0 0 1-30.912-30.848 30.912 30.912 0 0 1 30.912-30.912h119.744v-46.08H449.28a31.232 31.232 0 0 1-31.296-31.296 31.296 31.296 0 0 1 31.296-31.296h80L437.312 332.928a32 32 0 0 1 11.328-42.624 30.784 30.784 0 0 1 42.112 11.584l101.76 176.256a8.448 8.448 0 0 0 11.584 2.88 7.104 7.104 0 0 0 2.944-2.88l101.696-176.256a31.296 31.296 0 0 1 42.624-11.84 32 32 0 0 1 10.944 42.624l-91.904 158.784h80a31.296 31.296 0 0 1 31.232 31.296 31.232 31.232 0 0 1-31.232 31.296h-119.68v46.08h119.68a30.912 30.912 0 0 1 30.848 30.912 30.912 30.912 0 0 1-30.848 30.848h-119.68v73.856a31.04 31.04 0 0 1-31.04 31.04 30.976 30.976 0 0 1-30.656-30.784z",
      viewBox: '0 0 1024 1024',
      value: cleanText(basicInfo.desiredSalary)
    },
    { 
      key: 'website', 
      label: '网站', 
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z', 
      viewBox: '0 0 24 24',
      value: cleanText(basicInfo.website) 
    }
  ].filter((item) => item.value)

  return source.map((item) => ({
    ...item,
    prefix: infoStyle === 'icon' ? item.icon : infoStyle === 'text' ? item.label : ''
  }))
}

export function getDisplayResume(resume = {}, moduleConfig = []) {
  const basicInfo = {
    name: cleanText(resume.basicInfo?.name),
    phone: cleanText(resume.basicInfo?.phone),
    email: cleanText(resume.basicInfo?.email),
    age: cleanText(resume.basicInfo?.age),
    currentStatus: cleanText(resume.basicInfo?.currentStatus),
    gender: cleanText(resume.basicInfo?.gender),
    photo: cleanText(resume.basicInfo?.photo),
    city: cleanText(resume.basicInfo?.city ?? resume.basicInfo?.location),
    desiredCity: cleanText(resume.basicInfo?.desiredCity),
    desiredPosition: cleanText(resume.basicInfo?.desiredPosition ?? resume.basicInfo?.title),
    desiredSalary: cleanText(resume.basicInfo?.desiredSalary),
    website: cleanText(resume.basicInfo?.website),
    linkedin: cleanText(resume.basicInfo?.linkedin),
    github: cleanText(resume.basicInfo?.github)
  }

  const experiences = (resume.experiences || [])
    .map((item) => cleanEntry(item, ['company', 'role', 'location', 'startDate', 'endDate'], ['achievements']))
    .filter((item) => hasAny(item, ['company', 'role', 'location', 'startDate', 'endDate', 'achievements']))

  const projects = (resume.projects || [])
    .map((item) => cleanEntry(item, ['name', 'role', 'startDate','endDate', 'link'], ['description', 'highlights']))
    .filter((item) => hasAny(item, ['name', 'role', 'description', 'startDate','endDate', 'link', 'highlights']))

  const education = (resume.education || [])
    .map((item) => cleanEntry(item, ['school', 'degree', 'major', 'startDate', 'endDate'], ['campusExperience']))
    .filter((item) => hasAny(item, ['school', 'degree', 'major', 'startDate', 'endDate', 'campusExperience']))

  const researches = (resume.researches || [])
    .map((item) => cleanEntry(item, ['name', 'role', 'department', 'city', 'startDate', 'endDate'], ['detail']))
    .filter((item) => hasAny(item, ['name', 'role', 'department', 'city', 'startDate', 'endDate', 'detail']))

  const awards = (resume.awards || [])
    .map((item) => cleanEntry(item, ['date', 'name']))
    .filter((item) => hasAny(item, ['date', 'name'])) 

  const portfolios = (resume.portfolios || [])
    .map((item) => cleanEntry(item, ['name', 'link'], ['detail']))
    .filter((item) => hasAny(item, ['name', 'link', 'detail']))

  const otherExperiences = (resume.otherExperiences || [])
    .map((item) => cleanEntry(item, ['name', 'role', 'department', 'city', 'time'], ['detail']))
    .filter((item) => hasAny(item, ['name', 'role', 'department', 'city', 'time', 'detail']))

  const summary = cleanHtml(resume.summary)

  const display = {
    basicInfo: isModuleVisible(moduleConfig, 'basicInfo') ? basicInfo : {},
    summary: isModuleVisible(moduleConfig, 'summary') ? summary : '',
    experiences: isModuleVisible(moduleConfig, 'experiences') ? experiences : [],
    projects: isModuleVisible(moduleConfig, 'projects') ? projects : [],
    education: isModuleVisible(moduleConfig, 'education') ? education : [],
    researches: isModuleVisible(moduleConfig, 'researches') ? researches : [],
    awards: isModuleVisible(moduleConfig, 'awards') ? awards : [],
    portfolios: isModuleVisible(moduleConfig, 'portfolios') ? portfolios : [],
    otherExperiences: isModuleVisible(moduleConfig, 'otherExperiences') ? otherExperiences : [],
    orderedModules: sortModules(moduleConfig).filter((item) => item.visible !== false)
  }

  return display
}
