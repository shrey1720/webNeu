import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Team from "./components/Team";
import About from "./components/About";
import Profile from "./components/Profile";
import Events from "./components/Events";
import Signup from "./components/Signup";
import Login from "./components/Login";
import UpResources from "./components/UpResources";
import DarkMode from "./components/DarkMode";

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <DarkMode />
        {/* <UpResources /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Signup />} />
          <Route path="/events/current" element={<Events />} />
          <Route path="/events/previous" element={<Events />} />
          <Route path="/events/upcoming" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
