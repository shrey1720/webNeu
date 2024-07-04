import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Contact from "./components/Contact";
import Team from "./components/Team";
import About from "./components/About";
import Profile from "./components/Profile";
import Events from "./components/Events";
import PrevEvents from "./components/PrevEvents";
import Signup from "./components/Signup";
import Login from "./components/Login";
import LendingPage from "./components/LendingPage";
import Admin from "./components/Admin";
import TopBar from "./components/TopBar";

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<LendingPage />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Signup />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/previous" element={<PrevEvents />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
        <TopBar />
      </div>
    </Router>
  );
}

export default App;
