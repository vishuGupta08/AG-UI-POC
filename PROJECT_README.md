# 🚀 Finance Advisor AI

**A production-ready, full-stack AI-powered financial advisory application**

> Modern React frontend + FastAPI backend + AI integration for intelligent financial insights

[![FastAPI](https://img.shields.io/badge/FastAPI-0.68.0-green)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.0-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.5-blue)](https://www.typescriptlang.org/)
[![CopilotKit](https://img.shields.io/badge/CopilotKit-Latest-purple)](https://copilotkit.ai/)

## ✨ Features

### 🤖 AI-Powered Intelligence
- **Smart Financial Analysis**: Advanced AI using Agno framework
- **Real-time Market Data**: Live stock prices via yfinance API
- **Context-Aware Conversations**: CopilotKit integration for enhanced interactions

### 🎨 Modern User Experience  
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Real-time Chat Interface**: Instant responses with typing indicators
- **Beautiful UI**: Gradient backgrounds with glassmorphism effects
- **Accessibility**: ARIA labels and keyboard navigation support

### 🔧 Production-Ready Architecture
- **FastAPI Backend**: High-performance async Python API
- **React Frontend**: Modern TypeScript-based SPA
- **Error Handling**: Comprehensive error management and logging
- **CORS Support**: Configured for secure cross-origin requests
- **Documentation**: Auto-generated API docs with Swagger UI

## Quick Start

### Option 1: Use the Start Script (Recommended)

```bash
# Make sure you have Python and Node.js installed
./start_app.sh
```

This will start both servers automatically:
- Backend: http://localhost:8000
- Frontend: http://localhost:3000

### Option 2: Manual Start

**Start Backend:**
```bash
cd backend
pip install -r requirements.txt
python app.py
```

**Start Frontend:**
```bash
cd frontend
npm install
npm start
```

## Project Structure

```
ag-ui-poc/
├── backend/                 # FastAPI backend
│   ├── app.py              # Main server file with agno integration
│   └── requirements.txt    # Python dependencies
├── frontend/               # React frontend
│   ├── src/
│   │   ├── App.tsx         # Main app with CopilotKit
│   │   ├── components/     # React components
│   │   └── ...
│   └── package.json        # Node.js dependencies
├── start_app.sh           # Convenience script to start both servers
└── README.md              # This file
```

## Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **agno**: AI agent framework for finance tools
- **yfinance**: Real-time stock market data
- **CORS**: Cross-origin resource sharing enabled

### Frontend
- **React**: Modern JavaScript UI library
- **TypeScript**: Type-safe JavaScript
- **CopilotKit**: AI-powered chat and interactions
- **CSS3**: Modern styling with gradients and animations

## Usage Examples

Once the application is running, you can ask questions like:

- "What's the current price of Apple stock?"
- "Should I invest in Tesla right now?"
- "How is the S&P 500 performing today?"
- "Give me a financial analysis of Microsoft"
- "What are some good dividend stocks?"

## Development

### Backend Development
- The backend uses the agno framework for AI agent capabilities
- YFinance tools provide real-time market data
- CORS is configured for local development

### Frontend Development
- Built with Create React App and TypeScript
- CopilotKit provides AI chat functionality
- Custom FinanceChat component handles backend integration
- Responsive design works on desktop and mobile

## Configuration

### Backend Environment
Create a `.env` file in the backend directory if needed for API keys or configuration.

### CopilotKit
The frontend uses the provided CopilotKit public API key. For production, consider using your own key.

## Troubleshooting

1. **Backend won't start**: Make sure Python dependencies are installed
2. **Frontend won't start**: Run `npm install` in the frontend directory
3. **CORS errors**: Ensure backend is running on port 8000
4. **Stock data issues**: Check your internet connection for yfinance API

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test both frontend and backend
5. Submit a pull request

## License

This project is for educational and demonstration purposes.
