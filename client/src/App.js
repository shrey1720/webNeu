import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Team from "./components/Team";
import About from "./components/About";
import Profile from "./components/Profile";
import Events from "./components/Events";


import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import LoginSignup from "./components/LoginSignup";
import Signup from "./components/Signup";
import Login from "./components/Login";
import LendingPage from "./components/LendingPage";
import TopBar from "./components/TopBar";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<LendingPage />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Signup />} />
      {/* <Route path="/resources/pdf" element={<Resources/>} />
      <Route path="/resources/link" element={<Resources/>} /> */}
      <Route path="/events" element={<Events />} />
      <Route path="/events/previous" element={<Events />} />
      <Route path="/about" element={<About />} />
      <Route path="/team" element={<Team />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
  )
);

function App() {
  return (
    <div>
      {/* <Navbar /> */}
      {/* <Contact /> */}
      {/* <Team /> */}
      {/* <Auth /> */}
      {/* <About /> */}
      {/* <Home /> */}
      {/* <Footer /> */}
      {/* <Profile/> */}
      <TopBar/>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
