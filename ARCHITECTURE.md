# DevPilot – System Architecture

## 1. Project Overview

DevPilot is an AI-powered open-source developer toolkit designed to help developers automate common software development tasks.

The platform aims to provide code analysis, documentation generation, test generation, code explanations, and GitHub repository insights through a unified interface.

## 2. Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React

### Backend
- Python
- Django
- Django REST Framework

### Database
- PostgreSQL

### AI Integration
- Ollama
- Open-source language models

### Version Control
- Git
- GitHub

## 3. High-Level Architecture

The application follows a frontend-backend architecture.

React frontend communicates with the Django REST API through HTTP requests. Django handles application logic, authentication, AI integrations, and database operations.

PostgreSQL stores application data.

## 4. Backend Structure

```text
backend/
├── config/
│   ├── settings.py
│   ├── urls.py
│   └── views.py
├── accounts/
├── code_analyzer/
├── ai_tools/
├── github_integration/
└── manage.py
```

### Application Responsibilities

**Accounts**
- User registration
- User authentication
- User profile management

**Code Analyzer**
- Source code analysis
- Code quality suggestions
- Bug and issue detection

**AI Tools**
- README generation
- Test case generation
- Code explanation

**GitHub Integration**
- GitHub repository connection
- Repository analysis
- Repository activity insights

## 5. Frontend Structure

```text
frontend/src/
├── components/
├── pages/
├── services/
├── features/
│   ├── authentication/
│   ├── code-analyzer/
│   ├── ai-tools/
│   └── github-integration/
├── shared/
│   ├── components/
│   ├── hooks/
│   └── utils/
├── App.jsx
└── main.jsx
```

## 6. Database Architecture

DevPilot uses PostgreSQL as its primary relational database.

Database name: `devpilot_db`

The Django ORM manages database operations and application models.

## 7. API Architecture

The backend exposes REST API routes.

| API Prefix | Responsibility |
|---|---|
| `/api/health/` | Backend health check |
| `/api/accounts/` | Authentication |
| `/api/analyzer/` | Code analysis |
| `/api/tools/` | AI developer tools |
| `/api/github/` | GitHub integration |

## 8. Development Workflow

1. User interacts with the React frontend.
2. Frontend sends requests to the Django REST API.
3. Django processes the requests.
4. Application logic interacts with PostgreSQL or AI services when required.
5. Django returns a response to the frontend.
6. React displays the result.

## 9. Project Development Status

- [x] Project initialization
- [x] Django backend setup
- [x] React frontend setup
- [x] PostgreSQL integration
- [x] Backend application structure
- [x] API routing foundation
- [x] Frontend feature folder structure
- [ ] User authentication
- [ ] AI code analyzer
- [ ] README generator
- [ ] Test generator
- [ ] GitHub integration
- [ ] Deployment

## 10. Future Improvements

- Add secure JWT authentication.
- Integrate local and configurable AI models.
- Implement code analysis and developer productivity tools.
- Add automated testing.
- Improve security and performance.
- Deploy the platform and publish documentation.

---

**DevPilot – AI-Powered Developer Toolkit**

An open-source platform built to simplify and improve developer workflows.