import { Routes, Route } from "react-router-dom";
import "./App.css";
import NavigationBar from "./Navbar/Navbar.jsx";
import Layout from "./layout/layout.jsx";
import SignUpPage from "./pages/sign_up/SignUp.jsx";
import LogIn from "./pages/log_in/LogIn.jsx";
import Forgot from "./pages/forgot_password/forgot.jsx";

function App() {
  return (
    <div className="container">
      <NavigationBar />
      <Layout />
      <Routes>
        <Route path="/" element={<SignUpPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/forgot-password" element={<Forgot />} />
      </Routes>
    </div>
  );
}

export default App;
