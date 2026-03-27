export namespace models {
	
	export class AwardEntry {
	    id: string;
	    date: string;
	    name: string;
	
	    static createFrom(source: any = {}) {
	        return new AwardEntry(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.date = source["date"];
	        this.name = source["name"];
	    }
	}
	export class BasicInfo {
	    name: string;
	    title: string;
	    email: string;
	    phone: string;
	    location: string;
	    website: string;
	    linkedin: string;
	    github: string;
	    age: string;
	    currentStatus: string;
	    gender: string;
	    photo: string;
	    city: string;
	    desiredCity: string;
	    desiredPosition: string;
	    desiredSalary: string;
	
	    static createFrom(source: any = {}) {
	        return new BasicInfo(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.name = source["name"];
	        this.title = source["title"];
	        this.email = source["email"];
	        this.phone = source["phone"];
	        this.location = source["location"];
	        this.website = source["website"];
	        this.linkedin = source["linkedin"];
	        this.github = source["github"];
	        this.age = source["age"];
	        this.currentStatus = source["currentStatus"];
	        this.gender = source["gender"];
	        this.photo = source["photo"];
	        this.city = source["city"];
	        this.desiredCity = source["desiredCity"];
	        this.desiredPosition = source["desiredPosition"];
	        this.desiredSalary = source["desiredSalary"];
	    }
	}
	export class CustomSection {
	    id: string;
	    title: string;
	    items: any[];
	
	    static createFrom(source: any = {}) {
	        return new CustomSection(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.title = source["title"];
	        this.items = source["items"];
	    }
	}
	export class DocumentMeta {
	    id: string;
	    name: string;
	    createdAt: string;
	    updatedAt: string;
	    branchIds: string[];
	
	    static createFrom(source: any = {}) {
	        return new DocumentMeta(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.createdAt = source["createdAt"];
	        this.updatedAt = source["updatedAt"];
	        this.branchIds = source["branchIds"];
	    }
	}
	export class OtherExperience {
	    id: string;
	    name: string;
	    role: string;
	    department: string;
	    city: string;
	    time: string;
	    detail: string;
	
	    static createFrom(source: any = {}) {
	        return new OtherExperience(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.role = source["role"];
	        this.department = source["department"];
	        this.city = source["city"];
	        this.time = source["time"];
	        this.detail = source["detail"];
	    }
	}
	export class PortfolioEntry {
	    id: string;
	    name: string;
	    link: string;
	    detail: string;
	
	    static createFrom(source: any = {}) {
	        return new PortfolioEntry(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.link = source["link"];
	        this.detail = source["detail"];
	    }
	}
	export class ResearchEntry {
	    id: string;
	    name: string;
	    role: string;
	    department: string;
	    city: string;
	    startDate: string;
	    endDate: string;
	    detail: string;
	
	    static createFrom(source: any = {}) {
	        return new ResearchEntry(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.role = source["role"];
	        this.department = source["department"];
	        this.city = source["city"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.detail = source["detail"];
	    }
	}
	export class SkillGroup {
	    id: string;
	    name: string;
	    items: string[];
	
	    static createFrom(source: any = {}) {
	        return new SkillGroup(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.items = source["items"];
	    }
	}
	export class EducationEntry {
	    id: string;
	    school: string;
	    degree: string;
	    major: string;
	    startDate: string;
	    endDate: string;
	    campusExperience: string;
	
	    static createFrom(source: any = {}) {
	        return new EducationEntry(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.school = source["school"];
	        this.degree = source["degree"];
	        this.major = source["major"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.campusExperience = source["campusExperience"];
	    }
	}
	export class Project {
	    id: string;
	    name: string;
	    role: string;
	    startDate: string;
	    endDate: string;
	    description: string;
	    highlights: string[];
	    techStack: string[];
	    link: string;
	
	    static createFrom(source: any = {}) {
	        return new Project(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.role = source["role"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.description = source["description"];
	        this.highlights = source["highlights"];
	        this.techStack = source["techStack"];
	        this.link = source["link"];
	    }
	}
	export class Experience {
	    id: string;
	    company: string;
	    role: string;
	    location: string;
	    startDate: string;
	    endDate: string;
	    achievements: string[];
	
	    static createFrom(source: any = {}) {
	        return new Experience(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.company = source["company"];
	        this.role = source["role"];
	        this.location = source["location"];
	        this.startDate = source["startDate"];
	        this.endDate = source["endDate"];
	        this.achievements = source["achievements"];
	    }
	}
	export class ResumeContent {
	    basicInfo: BasicInfo;
	    summary: string;
	    experiences: Experience[];
	    projects: Project[];
	    education: EducationEntry[];
	    skills: SkillGroup[];
	    researches: ResearchEntry[];
	    awards: AwardEntry[];
	    portfolios: PortfolioEntry[];
	    otherExperiences: OtherExperience[];
	    customSections: CustomSection[];
	
	    static createFrom(source: any = {}) {
	        return new ResumeContent(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.basicInfo = this.convertValues(source["basicInfo"], BasicInfo);
	        this.summary = source["summary"];
	        this.experiences = this.convertValues(source["experiences"], Experience);
	        this.projects = this.convertValues(source["projects"], Project);
	        this.education = this.convertValues(source["education"], EducationEntry);
	        this.skills = this.convertValues(source["skills"], SkillGroup);
	        this.researches = this.convertValues(source["researches"], ResearchEntry);
	        this.awards = this.convertValues(source["awards"], AwardEntry);
	        this.portfolios = this.convertValues(source["portfolios"], PortfolioEntry);
	        this.otherExperiences = this.convertValues(source["otherExperiences"], OtherExperience);
	        this.customSections = this.convertValues(source["customSections"], CustomSection);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class Snapshot {
	    id: string;
	    documentId: string;
	    branchId: string;
	    createdAt: string;
	    source: string;
	    templateId: string;
	    content: ResumeContent;
	
	    static createFrom(source: any = {}) {
	        return new Snapshot(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.documentId = source["documentId"];
	        this.branchId = source["branchId"];
	        this.createdAt = source["createdAt"];
	        this.source = source["source"];
	        this.templateId = source["templateId"];
	        this.content = this.convertValues(source["content"], ResumeContent);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ResumeBranch {
	    id: string;
	    documentId: string;
	    name: string;
	    baseSnapshotId: string;
	    headSnapshotId: string;
	    updatedAt: string;
	
	    static createFrom(source: any = {}) {
	        return new ResumeBranch(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.documentId = source["documentId"];
	        this.name = source["name"];
	        this.baseSnapshotId = source["baseSnapshotId"];
	        this.headSnapshotId = source["headSnapshotId"];
	        this.updatedAt = source["updatedAt"];
	    }
	}
	export class DocumentPayload {
	    document: DocumentMeta;
	    branches: ResumeBranch[];
	    snapshots: Snapshot[];
	    currentBranch: ResumeBranch;
	    content: ResumeContent;
	
	    static createFrom(source: any = {}) {
	        return new DocumentPayload(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.document = this.convertValues(source["document"], DocumentMeta);
	        this.branches = this.convertValues(source["branches"], ResumeBranch);
	        this.snapshots = this.convertValues(source["snapshots"], Snapshot);
	        this.currentBranch = this.convertValues(source["currentBranch"], ResumeBranch);
	        this.content = this.convertValues(source["content"], ResumeContent);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	export class ExportPDFInput {
	    documentId: string;
	    branchId: string;
	    templateId: string;
	    pageSize: string;
	    margin: string;
	    html: string;
	
	    static createFrom(source: any = {}) {
	        return new ExportPDFInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.documentId = source["documentId"];
	        this.branchId = source["branchId"];
	        this.templateId = source["templateId"];
	        this.pageSize = source["pageSize"];
	        this.margin = source["margin"];
	        this.html = source["html"];
	    }
	}
	export class ExportResult {
	    path: string;
	    message: string;
	
	    static createFrom(source: any = {}) {
	        return new ExportResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.path = source["path"];
	        this.message = source["message"];
	    }
	}
	export class GenerateResumeInput {
	    documentId: string;
	    branchId: string;
	    jobTitle: string;
	    jd: string;
	    tone: string;
	    experience: string;
	    templateId: string;
	    candidate: BasicInfo;
	
	    static createFrom(source: any = {}) {
	        return new GenerateResumeInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.documentId = source["documentId"];
	        this.branchId = source["branchId"];
	        this.jobTitle = source["jobTitle"];
	        this.jd = source["jd"];
	        this.tone = source["tone"];
	        this.experience = source["experience"];
	        this.templateId = source["templateId"];
	        this.candidate = this.convertValues(source["candidate"], BasicInfo);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class GenerateResumeResult {
	    content: ResumeContent;
	    snapshot: Snapshot;
	
	    static createFrom(source: any = {}) {
	        return new GenerateResumeResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.content = this.convertValues(source["content"], ResumeContent);
	        this.snapshot = this.convertValues(source["snapshot"], Snapshot);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class TemplateMeta {
	    id: string;
	    name: string;
	    description: string;
	
	    static createFrom(source: any = {}) {
	        return new TemplateMeta(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.description = source["description"];
	    }
	}
	export class InitialAppState {
	    documents: DocumentMeta[];
	    activeDocument?: DocumentPayload;
	    templates: TemplateMeta[];
	
	    static createFrom(source: any = {}) {
	        return new InitialAppState(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.documents = this.convertValues(source["documents"], DocumentMeta);
	        this.activeDocument = this.convertValues(source["activeDocument"], DocumentPayload);
	        this.templates = this.convertValues(source["templates"], TemplateMeta);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	
	
	
	
	
	export class SaveSnapshotInput {
	    documentId: string;
	    branchId: string;
	    source: string;
	    templateId: string;
	    content: ResumeContent;
	
	    static createFrom(source: any = {}) {
	        return new SaveSnapshotInput(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.documentId = source["documentId"];
	        this.branchId = source["branchId"];
	        this.source = source["source"];
	        this.templateId = source["templateId"];
	        this.content = this.convertValues(source["content"], ResumeContent);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	

}

