import './App.css';
import { Routes, Route } from "react-router-dom";
import ChatHome from './components/ChatHome';
import ChatbotConversation from './pages/ChatbotConversation';
import QuestionnairePage from './pages/QuestionnairePage';
import ConfigurationPage from './pages/ConfigurationPage';
import { WebSocketProvider } from './services/WebSocketProvider';

export default function App() {
  return (
    <WebSocketProvider>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<ChatHome />} />
          <Route path="/chatbot" element={<ChatbotConversation />} />
          <Route path="/questionnaire" element={<QuestionnairePage />} />
          <Route path="/configuration" element={<ConfigurationPage />} />
          <Route path="room/:id" element={<ChatRoom />} />
        </Routes>
      </div>
    </WebSocketProvider >
  );
}

function ChatRoom() {
  return <h2>Chat Room</h2>;
}