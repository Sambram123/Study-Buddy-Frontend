import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import UploadNotes from "./pages/UploadNotes";
import Quiz from "./pages/Quiz";
import Achievements from "./pages/Achievements";
import Dashboard from "./pages/Dashboard";
import AuthPage from "./pages/AuthPage";

export default function App() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/auth"; // hide navbar on auth

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<UploadNotes />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}
