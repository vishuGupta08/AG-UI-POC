from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from agno.agent.agent import Agent
from agno.tools.yfinance import YFinanceTools
import time
import uuid
from dotenv import load_dotenv
import os

# Load environment variables from .env file
load_dotenv()
app = FastAPI(title="Agno Finance Agent", description="Finance advisor using Agno framework")

# Configure CORS for both local development and ngrok
allowed_origins = [
    "http://localhost:3000",
    "http://localhost:3001", 
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "https://*.ngrok.io",
    "https://*.ngrok-free.app",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for debugging
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods
    allow_headers=["*"],  # Allow all headers
)

finance_agent = Agent(
    name="Finance Advisor",
    tools=[YFinanceTools()],
)


@app.post("/chat")
async def chat_endpoint(request: Request):
    body = await request.json()
    prompt = body.get("prompt", "")
    response = finance_agent.run(prompt)
    
    # Extract serializable content from the response
    if hasattr(response, 'content'):
        response_content = response.content
    elif hasattr(response, 'message'):
        response_content = response.message
    elif isinstance(response, str):
        response_content = response
    else:
        # Fallback to string representation
        response_content = str(response)
    
    return {"response": response_content}