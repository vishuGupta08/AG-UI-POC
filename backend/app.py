"""
Finance Advisor AI - Backend API

A FastAPI-based backend service that provides AI-powered financial advice
using the Agno framework and yfinance for real-time market data.

Features:
- AI-powered financial analysis using Agno agents
- Real-time stock market data via yfinance
- RESTful API with CORS support for web frontend
- Error handling and response serialization
- Support for both local development and production deployment

Author: Finance Advisor AI Team
Version: 1.0.0
"""

import os
import logging
from typing import Dict, Any
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from agno.agent.agent import Agent
from agno.tools.yfinance import YFinanceTools
from dotenv import load_dotenv

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables from .env file
load_dotenv()

# Initialize FastAPI application
app = FastAPI(
    title="Finance Advisor AI API",
    description="AI-powered financial advisory service using Agno framework",
    version="1.0.0",
    docs_url="/docs",  # Swagger UI
    redoc_url="/redoc"  # ReDoc documentation
)

# CORS configuration for frontend integration
ALLOWED_ORIGINS = [
    "http://localhost:3000",      # React development server
    "http://localhost:3001",      # Alternative React port
    "http://127.0.0.1:3000",      # Alternative localhost format
    "http://127.0.0.1:3001",      # Alternative localhost format
    "https://*.ngrok.io",         # ngrok tunneling (development)
    "https://*.ngrok-free.app",   # ngrok free tier
]

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for POC - restrict in production
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

# Initialize the AI finance agent with yfinance tools
finance_agent = Agent(
    name="Finance Advisor",
    tools=[YFinanceTools()],
    description="AI agent specialized in financial analysis and market insights"
)

logger.info("Finance Advisor AI backend initialized successfully")


# API Endpoints

@app.get("/")
async def root():
    """
    Health check endpoint
    
    Returns:
        dict: API status and information
    """
    return {
        "message": "Finance Advisor AI API is running",
        "version": "1.0.0",
        "status": "healthy",
        "docs": "/docs"
    }


@app.get("/health")
async def health_check():
    """
    Detailed health check endpoint
    
    Returns:
        dict: System health status
    """
    return {
        "status": "healthy",
        "agent_status": "initialized",
        "tools": ["YFinanceTools"],
        "timestamp": "2024-10-24T12:00:00Z"
    }


@app.post("/chat")
async def chat_endpoint(request: Request):
    """
    Main chat endpoint for financial queries
    
    Processes user queries through the AI finance agent and returns
    intelligent financial advice and market insights.
    
    Args:
        request (Request): HTTP request containing the user prompt
        
    Returns:
        dict: AI-generated financial advice and insights
        
    Raises:
        HTTPException: For invalid requests or processing errors
    """
    try:
        # Parse request body
        body = await request.json()
        prompt = body.get("prompt", "").strip()
        
        # Validate input
        if not prompt:
            raise HTTPException(
                status_code=400,
                detail="Prompt is required and cannot be empty"
            )
        
        if len(prompt) > 1000:  # Reasonable limit for POC
            raise HTTPException(
                status_code=400,
                detail="Prompt is too long. Please keep it under 1000 characters."
            )
        
        logger.info(f"Processing query: {prompt[:100]}...")
        
        # Get AI response from finance agent
        response = finance_agent.run(prompt)
        
        # Extract serializable content from the agent response
        # The agent response may contain non-serializable objects like Timer
        if hasattr(response, 'content'):
            response_content = response.content
        elif hasattr(response, 'message'):
            response_content = response.message
        elif isinstance(response, str):
            response_content = response
        else:
            # Fallback to string representation
            response_content = str(response)
        
        logger.info("Query processed successfully")
        
        return {
            "response": response_content,
            "status": "success",
            "timestamp": "2024-10-24T12:00:00Z"
        }
        
    except HTTPException:
        # Re-raise HTTP exceptions
        raise
    except Exception as e:
        logger.error(f"Error processing chat request: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="An error occurred while processing your request. Please try again."
        )


# Run the application
if __name__ == "__main__":
    import uvicorn
    
    # Get port from environment or use default
    port = int(os.getenv("PORT", 8000))
    
    logger.info(f"Starting Finance Advisor AI API on port {port}")
    
    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=port,
        reload=True,  # Enable auto-reload for development
        log_level="info"
    )