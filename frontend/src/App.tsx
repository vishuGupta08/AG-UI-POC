import React from 'react';
import { CopilotKit } from '@copilotkit/react-core';
import { CopilotChat } from '@copilotkit/react-ui';
import '@copilotkit/react-ui/styles.css';
import './App.css';
import FinanceChat from './components/FinanceChat';

function App() {
  return (
    <CopilotKit 
      publicApiKey="ck_pub_fe2e3bd5a1c8ef2a15d4a74080cf0792"
      runtimeUrl="http://localhost:8000"
    >
      <div className="App">
        <header className="App-header">
          <h1>Finance Advisor AI</h1>
          <p>Get financial insights and advice powered by AI</p>
        </header>
        <main className="App-main">
          <FinanceChat />
        </main>
      </div>
    </CopilotKit>
  );
}

export default App;
