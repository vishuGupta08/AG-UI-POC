# Finance Advisor AI - Frontend

A modern React frontend for the Finance Advisor AI application powered by CopilotKit.

## Features

- 🤖 AI-powered financial advice
- 📈 Stock market analysis and data
- 💬 Interactive chat interface
- 🎨 Modern, responsive design
- 🔧 Powered by CopilotKit for enhanced AI capabilities

## Quick Start

### Prerequisites

- Node.js 16+ installed
- Backend server running on `http://localhost:8000`

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Backend Integration

This frontend connects to a FastAPI backend that should be running on `http://localhost:8000`. The backend provides:

- `/chat` endpoint for financial queries
- Integration with yfinance for stock data
- AI-powered financial advice

## CopilotKit Integration

This app uses CopilotKit with the public API key for enhanced AI capabilities:

- **Chat Interface**: Built-in AI chat component
- **Contextual Actions**: Smart actions based on conversation context  
- **Readable State**: Chat history is made available to the AI assistant
- **Custom Actions**: Integration with the backend finance API

## Usage

1. **Ask about stocks**: "What's the price of AAPL?"
2. **Get financial advice**: "Should I invest in tech stocks?"
3. **Market analysis**: "How is the market performing today?"
4. **Portfolio help**: "Help me diversify my portfolio"

## Components

- **App.tsx**: Main application with CopilotKit provider
- **FinanceChat.tsx**: Custom chat component with backend integration
- **Styles**: Modern gradient design with responsive layout

## Development

To make changes:

1. Edit components in `src/components/`
2. Update styles in the respective `.css` files
3. The app will hot-reload automatically

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
