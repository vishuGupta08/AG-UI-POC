/**
 * Finance Advisor AI - Main Application Component
 * 
 * This is the root component that integrates CopilotKit for AI-powered
 * financial advisory capabilities with a custom chat interface.
 * 
 * Features:
 * - CopilotKit integration with public API key
 * - Custom finance chat component
 * - Modern gradient UI design
 * - Responsive layout for desktop and mobile
 */

import React from 'react';
import { CopilotKit } from '@copilotkit/react-core';
import { CopilotChat } from '@copilotkit/react-ui';
import '@copilotkit/react-ui/styles.css';
import './App.css';
import FinanceChat from './components/FinanceChat';

/**
 * Main App Component
 * 
 * Wraps the entire application in CopilotKit provider to enable AI capabilities
 * and renders the main UI layout with header and finance chat component.
 */
function App() {
  return (
    <CopilotKit 
      publicApiKey="ck_pub_fe2e3bd5a1c8ef2a15d4a74080cf0792" // CopilotKit public API key for AI features
      runtimeUrl="http://localhost:8000" // Backend API endpoint for financial data
    >
      <div className="App">
        {/* Application Header */}
        <header className="App-header">
          <h1>Finance Advisor AI</h1>
          <p>Get financial insights and advice powered by AI</p>
        </header>
        
        {/* Main Content Area */}
        <main className="App-main">
          <FinanceChat />
        </main>
      </div>
    </CopilotKit>
  );
}

export default App;
