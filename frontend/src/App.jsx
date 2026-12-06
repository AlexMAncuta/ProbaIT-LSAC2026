import "./App.css";
import { Routes, Route } from "react-router-dom";
import LogIn from "./pages/log_in/LogIn.jsx";
import SignUpPage from "./pages/sign_up/SignUp.jsx";
import NavigationBar from "./Navbar/Navbar.jsx";
import Layout from "./layout/layout.jsx";

function App() {
  return (
    <div className="container">
      <NavigationBar />
      <Layout />
      <Routes>
        <Route path="/" element={<SignUpPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LogIn />} />
      </Routes>
    </div>
  );
}

export default App;
