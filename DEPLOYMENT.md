# 🚀 Deployment Guide

This guide covers deploying the Finance Advisor AI application to various platforms.

## 📋 Prerequisites

- **Node.js** 16+ 
- **Python** 3.8+
- **Git** for version control
- **Docker** (optional, for containerized deployment)

## 🏗️ Build Process

### 1. Install Dependencies

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies  
cd ../backend
pip install -r requirements.txt
```

### 2. Environment Configuration

```bash
# Copy environment templates
cp .env.example .env
cp backend/.env.example backend/.env

# Update with your values
nano .env
nano backend/.env
```

### 3. Build Frontend

```bash
cd frontend
npm run build
```

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend)

**Frontend (Vercel):**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd frontend
vercel --prod
```

**Backend (Railway):**
1. Connect your GitHub repo to Railway
2. Set environment variables in Railway dashboard
3. Railway will auto-deploy on push

### Option 2: Netlify (Frontend) + Heroku (Backend)

**Frontend (Netlify):**
```bash
# Build and deploy
cd frontend
npm run build
# Upload dist folder to Netlify or connect GitHub repo
```

**Backend (Heroku):**
```bash
# Create Procfile in backend directory
echo "web: uvicorn app:app --host 0.0.0.0 --port \$PORT" > backend/Procfile

# Deploy to Heroku
heroku create your-app-name
git subtree push --prefix backend heroku main
```

### Option 3: Docker Deployment

**Create Dockerfiles:**

```dockerfile
# backend/Dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
```

```dockerfile
# frontend/Dockerfile  
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

**Docker Compose:**
```yaml
# docker-compose.yml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - PORT=8000
      
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend
```

### Option 4: AWS Deployment

**Backend (AWS Lambda + API Gateway):**
```bash
# Install serverless framework
npm install -g serverless

# Create serverless.yml in backend
# Deploy
serverless deploy
```

**Frontend (AWS S3 + CloudFront):**
```bash
# Build and sync to S3
npm run build
aws s3 sync build/ s3://your-bucket-name
```

## 🔧 Environment Variables

### Production Environment Variables

**Backend (.env):**
```env
PORT=8000
DEBUG=false
LOG_LEVEL=warning
ALLOWED_ORIGINS=["https://your-frontend-domain.com"]
```

**Frontend:**
```env
REACT_APP_BACKEND_URL=https://your-backend-domain.com
REACT_APP_COPILOT_PUBLIC_KEY=your_copilot_key
```

## 🔍 Health Checks

Set up monitoring endpoints:
- **Backend Health**: `GET /health`
- **Frontend**: Monitor build status and performance

## 🛡️ Security Considerations

1. **CORS**: Restrict `ALLOWED_ORIGINS` to your domain
2. **API Keys**: Use environment variables, never commit to code
3. **HTTPS**: Ensure all production traffic uses HTTPS
4. **Rate Limiting**: Implement rate limiting for API endpoints

## 📊 Monitoring & Analytics

- **Backend**: Use services like DataDog, New Relic
- **Frontend**: Google Analytics, Sentry for error tracking

## 🔄 CI/CD Pipeline

Example GitHub Actions workflow:

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
    
jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        # Add Railway deployment steps
        
  deploy-frontend:
    runs-on: ubuntu-latest  
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        # Add Vercel deployment steps
```

## 🚨 Troubleshooting

**Common Issues:**
- CORS errors: Check `ALLOWED_ORIGINS` configuration
- Build failures: Ensure all dependencies are installed
- API connection: Verify backend URL in frontend config

**Logs:**
- Backend: Check server logs for API errors
- Frontend: Use browser dev tools for client-side issues
