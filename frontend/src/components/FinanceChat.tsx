/**
 * FinanceChat Component
 * 
 * A custom chat interface that connects to the FastAPI backend for financial queries.
 * Features real-time messaging, loading states, and integration with CopilotKit
 * for enhanced AI capabilities.
 * 
 * Features:
 * - Real-time chat with AI finance advisor
 * - Integration with FastAPI backend (/chat endpoint)
 * - Loading indicators and error handling
 * - CopilotKit integration for context sharing
 * - Responsive design with modern UI
 */

import React, { useState } from 'react';
import { useCopilotReadable } from '@copilotkit/react-core';
import './FinanceChat.css';

// Type definition for chat messages
interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

/**
 * FinanceChat Component
 * 
 * Renders a chat interface for financial queries with AI-powered responses
 */
const FinanceChat: React.FC = () => {
  // State management for chat functionality
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Make the conversation history readable to CopilotKit's AI
  // This allows the AI assistant to have context about the ongoing conversation
  useCopilotReadable({
    description: "Chat history with finance advisor",
    value: messages.map(m => `${m.sender}: ${m.text}`).join('\n')
  });

  /**
   * Handles sending a message to the AI finance advisor
   * 
   * This function:
   * 1. Validates the input
   * 2. Adds the user message to the chat
   * 3. Calls the backend API for AI response
   * 4. Handles loading states and errors
   */
  const handleSendMessage = async () => {
    // Don't send empty messages
    if (!inputValue.trim()) return;
    
    // Create user message object
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user'
    };
    
    // Add user message to chat and clear input
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue; // Store current input before clearing
    setInputValue('');
    setIsLoading(true);

    try {
      // Call the FastAPI backend for AI response
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: currentInput }),
      });
      
      // Check if the response is successful
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      // Parse the response data
      const data = await response.json();
      
      // Create AI response message
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response,
        sender: 'ai'
      };
      
      // Add AI response to chat
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error calling finance API:', error);
      
      // Add error message to chat
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error while fetching financial information. Please try again.',
        sender: 'ai'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      // Always stop loading state
      setIsLoading(false);
    }
  };

  /**
   * Handles keyboard events in the textarea
   * Allows sending messages with Enter key (without Shift)
   */
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="finance-chat">
      <div className="chat-container">
        {/* Messages Display Area */}
        <div className="messages">
          {/* Welcome message when no messages exist */}
          {messages.length === 0 && (
            <div className="welcome-message">
              <h3>Welcome to your AI Finance Advisor!</h3>
              <p>Ask me about:</p>
              <ul>
                <li>Stock prices and market analysis</li>
                <li>Financial planning advice</li>
                <li>Investment recommendations</li>
                <li>Market trends and insights</li>
              </ul>
            </div>
          )}
          
          {/* Render all chat messages */}
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.sender}`}>
              <div className="message-content">
                {message.text}
              </div>
            </div>
          ))}
          
          {/* Loading indicator when AI is responding */}
          {isLoading && (
            <div className="message ai">
              <div className="message-content loading">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Input Area */}
        <div className="input-container">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about stocks, financial advice, market trends..."
            className="chat-input"
            rows={3}
            aria-label="Enter your financial question"
          />
          <button 
            onClick={handleSendMessage} 
            disabled={!inputValue.trim() || isLoading}
            className="send-button"
            aria-label="Send message"
          >
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinanceChat;
