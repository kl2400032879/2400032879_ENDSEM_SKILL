import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
      </div>

      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
