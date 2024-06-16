import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";

const Auth = () => {
  const [selected, setSelected] = useState("login");
  return (
    // <Router>
    //   <Routes>
    //     <Route path="/login" element={<Login />} />
    //     <Route path="/signup" element={<Signup />} />
    //   </Routes>
    // </Router>
    <>
      {selected === "login" && <Login />}
      {selected === "signup" && <Signup />}
    </>
  );
};

export default Auth;
