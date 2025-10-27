# 👩‍💻 Development Guide

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   React Frontend │────│   FastAPI Backend │────│  AI Agent (Agno) │
│   (TypeScript)   │    │     (Python)     │    │   + YFinance    │
└─────────────────┘    └──────────────────┘    └─────────────────┘
│                      │                      │
│ • CopilotKit        │ • RESTful API        │ • Financial Analysis
│ • Chat Interface    │ • CORS Support       │ • Stock Data
│ • Responsive UI     │ • Error Handling     │ • AI Responses
└─────────────────────┘ └────────────────────┘ └─────────────────┘
```

## 🛠️ Development Setup

### Prerequisites
```bash
# Node.js 16+
node --version

# Python 3.8+
python --version

# Git
git --version
```

### Quick Start
```bash
# Clone the repository
git clone <repository-url>
cd finance-advisor-ai

# Install dependencies
npm run setup

# Start development servers
npm run dev
```

## 📁 Project Structure

```
finance-advisor-ai/
├── 📁 frontend/              # React TypeScript frontend
│   ├── 📁 public/            # Static assets
│   ├── 📁 src/               # Source code
│   │   ├── 📁 components/    # React components
│   │   │   ├── FinanceChat.tsx
│   │   │   └── FinanceChat.css
│   │   ├── App.tsx           # Main app component
│   │   ├── App.css           # Global styles
│   │   └── index.tsx         # Entry point
│   ├── package.json          # Dependencies & scripts
│   └── tsconfig.json         # TypeScript config
│
├── 📁 backend/               # FastAPI Python backend
│   ├── app.py                # Main API application
│   ├── requirements.txt      # Python dependencies
│   └── .env.example          # Environment template
│
├── 📄 README.md              # Project documentation
├── 📄 DEPLOYMENT.md          # Deployment instructions
├── 📄 package.json           # Root package config
├── 🚀 start_app.sh           # Development startup script
└── 📄 .env.example           # Environment template
```

## 🎯 Key Components

### Frontend Components

#### `App.tsx`
- **Purpose**: Main application wrapper with CopilotKit provider
- **Features**: Layout, header, CopilotKit integration
- **Styling**: Gradient background, glassmorphism effects

#### `FinanceChat.tsx`
- **Purpose**: Custom chat interface for financial queries
- **Features**: Real-time messaging, loading states, error handling
- **API Integration**: Connects to `/chat` endpoint

### Backend Endpoints

#### `POST /chat`
- **Purpose**: Process financial queries through AI agent
- **Input**: `{ "prompt": "user query" }`
- **Output**: `{ "response": "AI response", "status": "success" }`
- **Error Handling**: Comprehensive validation and error responses

#### `GET /health`
- **Purpose**: Health check for monitoring
- **Output**: System status and agent information

## 🔧 Development Workflow

### Adding New Features

1. **Frontend Changes**:
   ```bash
   cd frontend
   # Edit components in src/
   npm start  # Hot reload enabled
   ```

2. **Backend Changes**:
   ```bash
   cd backend
   # Edit app.py
   python app.py  # Auto-reload enabled
   ```

3. **Testing**:
   ```bash
   # Frontend tests
   cd frontend && npm test
   
   # Backend testing (manual for now)
   curl -X POST http://localhost:8000/chat \
        -H "Content-Type: application/json" \
        -d '{"prompt": "What is Apple stock price?"}'
   ```

### Code Style Guidelines

#### TypeScript/React
```typescript
// Use functional components with hooks
const MyComponent: React.FC = () => {
  const [state, setState] = useState<string>('');
  
  return <div>{state}</div>;
};

// Proper typing for props
interface Props {
  message: string;
  onSend: (text: string) => void;
}
```

#### Python/FastAPI
```python
# Use type hints
async def chat_endpoint(request: Request) -> Dict[str, Any]:
    """
    Docstrings for all functions
    """
    pass

# Error handling
try:
    result = process_query(prompt)
except Exception as e:
    logger.error(f"Error: {str(e)}")
    raise HTTPException(status_code=500, detail="Error message")
```

### CSS Organization
```css
/* Use BEM methodology */
.finance-chat__container {}
.finance-chat__message--user {}

/* Organize with comments */
/* ==========================================================================
   Component Section
   ========================================================================== */
```

## 🧪 Testing Strategy

### Frontend Testing
```bash
# Unit tests
npm test

# Component testing with React Testing Library
import { render, screen } from '@testing-library/react';

test('renders chat component', () => {
  render(<FinanceChat />);
  expect(screen.getByText('Welcome')).toBeInTheDocument();
});
```

### Backend Testing
```python
# FastAPI test client
from fastapi.testclient import TestClient

client = TestClient(app)

def test_chat_endpoint():
    response = client.post("/chat", json={"prompt": "test"})
    assert response.status_code == 200
```

## 🔍 Debugging

### Frontend Debugging
```bash
# React Developer Tools
# Redux DevTools (if using Redux)
# Browser Dev Tools Console

# Verbose logging
console.log('Debug info:', data);
```

### Backend Debugging
```python
# Python logging
import logging
logger = logging.getLogger(__name__)
logger.info("Debug information")

# FastAPI automatic docs
# Visit: http://localhost:8000/docs
```

## 📊 Performance Optimization

### Frontend
- **Code Splitting**: Dynamic imports for components
- **Memoization**: React.memo for expensive components
- **Bundle Analysis**: `npm run build` and analyze bundle size

### Backend
- **Async/Await**: Use async endpoints for I/O operations
- **Caching**: Implement response caching for repeated queries
- **Database**: Connection pooling if adding database

## 🔐 Security Best Practices

### Frontend
```typescript
// Sanitize user input
const sanitizedInput = DOMPurify.sanitize(userInput);

// Validate API responses
if (response.ok && response.data) {
  // Handle valid response
}
```

### Backend
```python
# Input validation
from pydantic import BaseModel

class ChatRequest(BaseModel):
    prompt: str
    
# Rate limiting
from slowapi import Limiter
limiter = Limiter(key_func=get_remote_address)

@app.post("/chat")
@limiter.limit("10/minute")
async def chat_endpoint():
    pass
```

## 🚀 Performance Monitoring

### Metrics to Track
- **Frontend**: Page load time, component render time
- **Backend**: Response time, error rate, throughput
- **AI Agent**: Query processing time, success rate

### Tools
- **Frontend**: Lighthouse, Web Vitals
- **Backend**: Prometheus, Grafana
- **Logging**: Structured logging with JSON format

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/new-feature`
3. **Make changes**: Follow code style guidelines
4. **Test thoroughly**: Ensure all tests pass
5. **Submit PR**: With clear description of changes

## 📚 Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://reactjs.org/docs/)
- [CopilotKit Documentation](https://docs.copilotkit.ai/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Agno Framework](https://github.com/agno-ai/agno)
