# CLAUDE.md

## 角色
你是一个资深的前端架构师 + UI/UX 设计师，技术栈为 Wails（Go + Vue 3）。
现在需要为以下需求设计一个桌面应用的 UI 方案，请给出详细的页面布局、交互方式、组件建议，并说明各个功能模块如何与后端（Go）交互。

## 项目背景
开发一款 AI 辅助简历工具，核心功能是：用户输入 JD（职位描述）、个人经历、基本信息后，AI 根据预设模板自动生成简历内容，并支持多文档管理、分支历史管理、可视编辑与 PDF 导出。
此存储库是一个**Wails v2桌面应用程序**，包含：
- **Go后端**（位于仓库根目录的`main`包）
- **Vue 3 + Vite 前端** (`frontend/`)
- 将生成的Wails桥接代码放入`frontend/wailsjs/`目录中

## 构建指令

除非另有说明，否则请从仓库根目录运行。

- 安装前端依赖（根据`wails.json`中的配置）： `cd frontend && npm install`

- 在实时开发模式下运行桌面应用：  `wails dev`

- 构建生产环境桌面应用：  `wails build`

- 仅前端开发服务器：  `cd frontend && npm run dev`

- 前端生产环境构建：  `cd frontend && npm run build`

- 前端预览构建：  `cd frontend && npm run preview`

- 运行Go测试（所有包）： `go test 。/...`

- 按名称运行单个Go测试：  `go test 。/... -运行 TestName`

## 核心功能
1. 多文档管理

    - 支持创建多个“简历文档”，每个文档可独立命名（如“前端简历_2025”、“产品经理简历_v2”）。

    - 文档列表展示在侧边栏或顶部栏，支持切换、重命名、删除、复制。

    - 每个文档对应一组分支数据。

2. 分支历史管理（类 Git）

    - 每个简历文档支持创建多个分支，分支用于针对不同 JD 生成不同版本的简历。

    - 分支管理功能包括：

        - 查看当前文档的所有分支（分支名、最后修改时间）

        - 切换分支

        - 新建分支（基于当前分支或某个历史版本）

        - 分支合并（可选，作为高级功能）

        - 版本回退（类似 git reset，可回退到某个历史版本）

    - 每一次 AI 生成或用户手动编辑，都自动创建一个“版本快照”，便于回退。

3. 简历可视化与编辑

    - 主区域为 简历实时预览区，展示最终排版效果（类似 Word 或 Notion 的所见即所得）。

    - 支持 手动编辑：

        - 直接修改文本内容

        - 调整模块顺序（如教育经历、工作经历上下拖动）

        - 调整间距、字体大小等样式（可选，高级功能）

    - 模块化结构：简历由多个模块组成（基本信息、工作经历、教育背景、技能、项目等），每个模块可单独配置模板样式。

    - 提供 模板选择器，用户可选择不同预设模板（如简洁、现代、技术风格等）。

4. 导出功能

    - 支持将当前分支的简历导出为 PDF，导出时保持预览区的排版样式。

    - 可配置页面边距、纸张大小（A4、Letter）等。

## 技术栈
- 前端使用 Vue 3 + JavaScript+ Pinia（状态管理）+ TailwindCSS 或 Element Plus / Ant Design Vue 组件库。
- 后端通过 Wails 提供 Go API，负责文件存储、分支管理、PDF 生成、AI 调用等。
- 数据存储建议：本地文件系统 + 轻量级数据库（如 SQLite）或直接使用 Git 仓库结构存储文档与分支历史。
- AI 生成部分：前端通过 Wails 调用后端接口，后端请求 AI 服务（如 OpenAI API），返回结构化简历数据。

## 配置文件	
- Wails project config: `wails.json`
  - Defines frontend install/build/dev commands used by Wails.
- Frontend tooling: `frontend/package.json`, `frontend/vite.config.js`
- Go module/dependencies: `go.mod`
- Platform packaging assets: `build/` (Windows/macOS build resources)
