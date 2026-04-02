# AI Resume Assistant - Desktop Application

> AI-powered resume generation and management tool with Git-like version control

AI Resume Assistant is a desktop application built with Wails (Go + Vue 3) that helps users create, manage, and export professional resumes using AI assistance. It features Git-like branch management, multi-document support, visual editing, and PDF export capabilities.

## ✨ Features

### 📄 Multi-Document Management
- Create multiple resume documents with custom names (e.g., "Frontend_Resume_2025", "PM_Resume_v2")
- Document list displayed in sidebar/topbar for easy switching
- Support for renaming, deleting, and duplicating documents
- Each document maintains its own branch history

### 🌿 Git-like Branch Management
- Create multiple branches for each resume document to target different job descriptions
- View all branches with names and last modified timestamps
- Switch between branches easily
- Create new branches from current branch or historical versions
- Automatic version snapshots for every AI generation or manual edit
- Version rollback capabilities (similar to git reset)

### ✏️ Visual Resume Editing
- Real-time resume preview with WYSIWYG (What You See Is What You Get) editing
- Direct text content editing in the preview area
- Drag-and-drop reordering of resume sections (education, work experience, skills, etc.)
- Modular structure with customizable sections: basic info, work experience, education, skills, projects, etc.
- Template selector with multiple preset styles (clean, modern, technical, etc.)
- Optional styling adjustments (spacing, font sizes, etc.)

### 🤖 AI-Powered Content Generation
- Input job descriptions, personal experiences, and basic information
- AI generates resume content based on predefined templates
- Integration with AI services (OpenAI API, etc.) through backend
- Structured resume data returned for easy editing

### 📤 Export Functionality
- Export current branch resume to PDF with preserved formatting
- High-quality PDF generation maintaining visual fidelity

## 🛠 Technology Stack

### Frontend
- **Framework**: Vue 3 + JavaScript
- **State Management**: Pinia
- **UI Components**: Element Plus / Ant Design Vue
- **Styling**: TailwindCSS
- **Build Tool**: Vite

### Backend
- **Framework**: Go (via Wails runtime)
- **AI Integration**: OpenAI API and other AI service integrations
- **Data Storage**: Local file system + SQLite (or Git repository structure for versioning)

### Desktop Framework
- **Wails v2**: Combines Go backend with Vue frontend in a single desktop application

## 🚀 Getting Started

### Prerequisites
- [Go](https://go.dev/dl/) (version 1.21 or later)
- [Node.js](https://nodejs.org/) (version 18 or later)
- [Wails CLI](https://wails.io/docs/gettingstarted/installation)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-resume-assistant
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend && npm install
   ```

3. **Run in development mode**
   ```bash
   wails dev
   ```
   This starts the application with hot reload for both frontend and backend.

### Building for Production

To create a production build:

```bash
wails build
```

The built application will be available in the `build/bin` directory.

## 📖 Usage Guide

### Creating Your First Resume

1. **Create a new document**: Click the "+" button in the document list
2. **Add your information**: Fill in basic details, work experience, education, etc.
3. **Use AI generation**: Paste a job description and let AI generate tailored content
4. **Customize**: Edit the generated content and adjust the template
5. **Manage versions**: Create branches for different job applications
6. **Export**: Generate PDF when ready

### Branch Management Workflow

- **Main branch**: Your primary resume version
- **Feature branches**: Create for each job application
- **Version snapshots**: Automatically created on each significant change
- **Rollback**: Revert to any previous version if needed

## 🗂 Project Structure

```
.
├── main.go                 # Go backend entry point
├── frontend/              # Vue 3 frontend application
│   ├── src/
│   │   ├── components/    # Vue components
│   │   ├── stores/        # Pinia state management
│   │   └── views/         # Page components
│   ├── package.json
│   └── vite.config.js
├── wails.json             # Wails project configuration
├── go.mod                 # Go module dependencies
└── build/                 # Build assets for different platforms
```

## 🔧 Development

### Running Tests

- **Go tests**: `go test ./...`
- **Frontend tests**: `cd frontend && npm test` (if configured)

### Development Servers

- **Full desktop app with hot reload**: `wails dev`
- **Frontend-only development server**: `cd frontend && npm run dev`
- **Frontend production preview**: `cd frontend && npm run preview`

## 📝 Configuration

### Wails Configuration
Edit `wails.json` to modify project settings, build options, and platform-specific configurations.

### AI Service Configuration
Configure AI API keys and endpoints through the application settings UI or environment variables.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
MIT License

Copyright (c) 2024 Chenxi Guan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

**Built with ❤️ using Wails, Go, and Vue 3**
