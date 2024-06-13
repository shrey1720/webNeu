import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Team from "./components/Team";
import LoginSignup from "./components/Login-Signup";
import About from "./components/About";
import Login_Signup from "./components/Login-Signup";
// import Profile from "./components/Profile";
import Events from "./components/Events";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Login_Signup />} />
      {/* <Route path="/resources/:type" element={<Resources/>} /> */}
      <Route path="/events/:timeline" element={<Events/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/team" element={<Team/>} />
      <Route path="/contact" element={<Contact/>} />
      {/* <Route path="/profile" element={<Profile/>} /> */}
    </Route>
  )
);

function App() {
  return (
    <div>
      {/* <Navbar /> */}
      {/* <Contact /> */}
      {/* <Team /> */}
      {/* <LoginSignup /> */}
      {/* <About /> */}
      {/* <Home /> */}
      {/* <Footer /> */}
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
