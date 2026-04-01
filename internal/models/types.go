package models

type ResumeContent struct {
	BasicInfo        BasicInfo         `json:"basicInfo"`
	Summary          string            `json:"summary"`
	Experiences      []Experience      `json:"experiences"`
	Projects         []Project         `json:"projects"`
	Education        []EducationEntry  `json:"education"`
	Skills           []SkillGroup      `json:"skills"`
	Researches       []ResearchEntry   `json:"researches"`
	Awards           []AwardEntry      `json:"awards"`
	Portfolios       []PortfolioEntry  `json:"portfolios"`
	OtherExperiences []OtherExperience `json:"otherExperiences"`
}

type BasicInfo struct {
	Name            string `json:"name"`
	Title           string `json:"title"`
	Email           string `json:"email"`
	Phone           string `json:"phone"`
	Location        string `json:"location"`
	Website         string `json:"website"`
	LinkedIn        string `json:"linkedin"`
	Github          string `json:"github"`
	Age             string `json:"age"`
	CurrentStatus   string `json:"currentStatus"`
	Gender          string `json:"gender"`
	Photo           string `json:"photo"`
	City            string `json:"city"`
	DesiredCity     string `json:"desiredCity"`
	DesiredPosition string `json:"desiredPosition"`
	DesiredSalary   string `json:"desiredSalary"`
}

type Experience struct {
	ID           string   `json:"id"`
	Company      string   `json:"company"`
	Role         string   `json:"role"`
	Location     string   `json:"location"`
	StartDate    string   `json:"startDate"`
	EndDate      string   `json:"endDate"`
	Achievements []string `json:"achievements"`
}

type ArkLLMReturn struct {
	Choices     []ArkChoice `json:"choices"`
	Created     int         `json:"created"`
	Id          string      `json:"id"`
	Model       string      `json:"model"`
	ServiceTier string      `json:"service_tier"`
	Object      string      `json:"object"`
	Usage       ArkUsage    `json:"usage"`
}

type ArkChoice struct {
	FinishReason string     `json:"finish_reason"`
	Index        int        `json:"index"`
	LogProbs     string     `json:"logprobs"`
	Message      ArkMessage `json:"message"`
}

type ArkMessage struct {
	Content string `json:"content"`
	Role    string `json:"role"`
}

type ArkUsage struct {
	CompletionTokens int `json:"completion_tokens"`
	PromptTokens     int `json:"prompt_tokens"`
	TotalTokens      int `json:"total_tokens"`
}

type Project struct {
	ID          string   `json:"id"`
	Name        string   `json:"name"`
	Role        string   `json:"role"`
	StartDate   string   `json:"startDate"`
	EndDate     string   `json:"endDate"`
	Description string   `json:"description"`
	Highlights  []string `json:"highlights"`
	TechStack   []string `json:"techStack"`
	Link        string   `json:"link"`
}

type EducationEntry struct {
	ID               string `json:"id"`
	School           string `json:"school"`
	Degree           string `json:"degree"`
	Major            string `json:"major"`
	StartDate        string `json:"startDate"`
	EndDate          string `json:"endDate"`
	CampusExperience string `json:"campusExperience"`
}

type ResearchEntry struct {
	ID         string `json:"id"`
	Name       string `json:"name"`
	Role       string `json:"role"`
	Department string `json:"department"`
	City       string `json:"city"`
	StartDate  string `json:"startDate"`
	EndDate    string `json:"endDate"`
	Detail     string `json:"detail"`
}

type AwardEntry struct {
	ID   string `json:"id"`
	Date string `json:"date"`
	Name string `json:"name"`
}

type PortfolioEntry struct {
	ID     string `json:"id"`
	Name   string `json:"name"`
	Link   string `json:"link"`
	Detail string `json:"detail"`
}

type OtherExperience struct {
	ID         string `json:"id"`
	Name       string `json:"name"`
	Role       string `json:"role"`
	Department string `json:"department"`
	City       string `json:"city"`
	Time       string `json:"time"`
	Detail     string `json:"detail"`
}

type SkillGroup struct {
	ID    string   `json:"id"`
	Name  string   `json:"name"`
	Items []string `json:"items"`
}

type CustomSection struct {
	ID    string `json:"id"`
	Title string `json:"title"`
	Items []any  `json:"items"`
}

type DocumentMeta struct {
	ID        string   `json:"id"`
	Name      string   `json:"name"`
	CreatedAt string   `json:"createdAt"`
	UpdatedAt string   `json:"updatedAt"`
	BranchIDs []string `json:"branchIds"`
}

type ResumeBranch struct {
	ID             string `json:"id"`
	DocumentID     string `json:"documentId"`
	Name           string `json:"name"`
	BaseSnapshotID string `json:"baseSnapshotId"`
	HeadSnapshotID string `json:"headSnapshotId"`
	UpdatedAt      string `json:"updatedAt"`
}

type ModuleConfigItem struct {
	ID        string `json:"id"`
	Label     string `json:"label"`
	Visible   bool   `json:"visible"`
	Removable bool   `json:"removable"`
	Order     int    `json:"order"`
}

type ResumeStyleOptions struct {
	OnePageMode  bool     `json:"onePageMode"`
	ModuleGap    int      `json:"moduleGap"`
	LineHeight   float64  `json:"lineHeight"`
	PageMargin   int      `json:"pageMargin"`
	InfoStyle    string   `json:"infoStyle"`
	ThemeColor   string   `json:"themeColor"`
	HeadingStyle string   `json:"headingStyle"`
	DateFormat   string   `json:"dateFormat"`
	DateAlign    string   `json:"dateAlign"`
	FontSize     int      `json:"fontSize"`
}

type Snapshot struct {
	ID           string             `json:"id"`
	DocumentID   string             `json:"documentId"`
	BranchID     string             `json:"branchId"`
	CreatedAt    string             `json:"createdAt"`
	Source       string             `json:"source"`
	TemplateID   string             `json:"templateId"`
	StyleOptions ResumeStyleOptions `json:"styleOptions"`
	ModuleConfig []ModuleConfigItem `json:"moduleConfig"`
	Content      ResumeContent      `json:"content"`
}

type DocumentPayload struct {
	Document      DocumentMeta        `json:"document"`
	Branches      []ResumeBranch      `json:"branches"`
	Snapshots     []Snapshot          `json:"snapshots"`
	CurrentBranch ResumeBranch        `json:"currentBranch"`
	TemplateID    string              `json:"templateId"`
	StyleOptions  ResumeStyleOptions  `json:"styleOptions"`
	ModuleConfig  []ModuleConfigItem  `json:"moduleConfig"`
	Content       ResumeContent       `json:"content"`
}

type SaveSnapshotInput struct {
	DocumentID   string             `json:"documentId"`
	BranchID     string             `json:"branchId"`
	Source       string             `json:"source"`
	TemplateID   string             `json:"templateId"`
	StyleOptions ResumeStyleOptions `json:"styleOptions"`
	ModuleConfig []ModuleConfigItem `json:"moduleConfig"`
	Content      ResumeContent      `json:"content"`
}

type GenerateResumeInput struct {
	DocumentID string        `json:"documentId"`
	BranchID   string        `json:"branchId"`
	JobTitle   string        `json:"jobTitle"`
	JD         string        `json:"jd"`
	Tone       string        `json:"tone"`
	Experience string        `json:"experience"`
	TemplateID string        `json:"templateId"`
	Resume     ResumeContent `json:"Resume"`
}

type GenerateResumeResult struct {
	Content      ResumeContent `json:"content"`
	ErrorMessage string        `json:"errorMessage"`
}

type TemplateMeta struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Description string `json:"description"`
}

type ExportPDFInput struct {
	DocumentID string `json:"documentId"`
	BranchID   string `json:"branchId"`
	TemplateID string `json:"templateId"`
	PageSize   string `json:"pageSize"`
	Margin     string `json:"margin"`
	HTML       string `json:"html"`
}

type ExportResult struct {
	Path    string `json:"path"`
	Message string `json:"message"`
}

type InitialAppState struct {
	Documents      []DocumentMeta   `json:"documents"`
	ActiveDocument *DocumentPayload `json:"activeDocument"`
	Templates      []TemplateMeta   `json:"templates"`
}

type AppSettings struct {
	ModelName string `json:"modelName"`
	BaseUrl   string `json:"baseUrl"`
	ApiKey    string `json:"apiKey"`
}
