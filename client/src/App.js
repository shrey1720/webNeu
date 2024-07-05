import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Contact from "./components/Contact";
import Team from "./components/Team";
import About from "./components/About";
import Events from "./components/Events";
import PrevEvents from "./components/PrevEvents";
import Signup from "./components/Signup";
import Login from "./components/Login";
import LendingPage from "./components/LendingPage";
import Admin from "./components/Admin";
import TopBar from "./components/TopBar";
import Links from "./components/Links";
import Pdf from "./components/Pdf";
import Profile from "./components/Profile";
import Home from "./components/Home";

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<LendingPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Signup />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/previous" element={<PrevEvents />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="/resources/link" element={<Links />} />
          <Route path="/resources/pdf" element={<Pdf />} />
        <Route path="/profile" element={<Profile />} />
        </Routes>
        <TopBar />
      </div>
    </Router>
  );
}

export default App;
