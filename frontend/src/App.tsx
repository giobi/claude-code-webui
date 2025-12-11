import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ChatPage } from "./components/ChatPage";
import { SettingsProvider } from "./contexts/SettingsContext";

// ELI5 Mode: Skip project selector, go directly to fixed working directory
const DEFAULT_WORKING_DIR = "/home/giobi/brain";

function App() {
  return (
    <SettingsProvider>
      <Router>
        <Routes>
          {/* Redirect root to default project */}
          <Route path="/" element={<Navigate to={`/projects${DEFAULT_WORKING_DIR}`} replace />} />
          <Route path="/projects/*" element={<ChatPage />} />
        </Routes>
      </Router>
    </SettingsProvider>
  );
}

export default App;
