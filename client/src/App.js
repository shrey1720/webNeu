import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Contact from "./components/Contact";
import Team from "./components/Team";
import About from "./components/About";
import Events from "./components/Events";
import PrevEvents from "./components/PrevEvents";
import Login from "./components/Login";
import LendingPage from "./components/LendingPage";
import Admin from "./components/Admin";
import TopBar from "./components/TopBar";
import Links from "./components/Links";
import Pdf from "./components/Pdf";
import Home from "./components/Home";
import NotFound from "./components/NotFound";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "./features/user/userSlice";
import "react-toastify/dist/ReactToastify.css";
import Sandbox from "./components/Sandbox";
import ScrollSet from "./components/ScrollSet";

import EventPanel from "./components/EventPanel";
import Form from "./components/AdminEvents";
import Resources from "./components/AdminLinks";
import ResForm from "./components/UpResources";
import Teams from "./components/Adminteam";
import Approveteam from "./components/Approveteam";
import AdminUser from "./components/AdminUser";
import AdminFeedback from "./components/AdminFeedback";
import AdminNewsLetter from "./components/AdminNewsLetter";

function App() {
  const [isVisible, setIsVisible] = useState(true);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { isLoggedIn, isAdmin } = useSelector((state) => state.user);

  const [showNewComponent, setShowNewComponent] = useState(false);
  const [showNewComponent1, setShowNewComponent1] = useState(false);

  //getProfile in topbar
  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/users/api/v1/getProfile`, {
        withCredentials: true,
      })
      .then((response) => {
        const { name, email, profilePicture, isAdmin ,_id } = response.data.data;
        dispatch(setUser({ name, email, profilePicture, isAdmin ,_id}));
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        console.error("Failed to fetch user details");
        setLoading(false);
      });
  }, [dispatch]);

  const AccessRoute = ({ element }) => {
    if (loading) {
      return <div>Loading...</div>;
    }
    if (isLoggedIn) {
      return element;
    } else {
      return <Navigate to="/auth/login" />;
    }
  };

  const PrivateRoute = ({ element }) => {
    const { isLoggedIn, isAdmin } = useSelector((state) => state.user);

    if (loading) {
      return <div>Loading...</div>;
    }
    if (isLoggedIn) {
      if (isAdmin) {
        return element;
      } else if (!isAdmin) {
        return <Navigate to="/" />;
      }
      return element;
    } else {
      return <Navigate to="/auth/login" />;
    }
  };

  return (
    <Router>
      <ScrollSet>
        <div>
          <Routes>
            {isVisible ? (
              <Route
                path="/"
                element={<LendingPage setIsVisible={setIsVisible} />}
              />
            ) : (
              <Route path="/" element={<Home />} />
            )}

            <Route path="/auth/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />

            <Route path="/events" element={<Events />} />
            <Route path="/events/previous" element={<PrevEvents />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/resources/sandbox"
              element={<AccessRoute element={<Sandbox />} />}
            />

            <Route
              path="/resources/link"
              element={<AccessRoute element={<Links />} />}
            />

            <Route
              path="/resources/pdf"
              element={<AccessRoute element={<Pdf />} />}
            />

            <Route
              path="/admin/*"
              element={<PrivateRoute element={<Admin />} />}
            >
               <Route
                path=""
                element={<Navigate to="events" replace />}
              />
              <Route
              path="events"
              element={
                showNewComponent ? (
                  <Form setShowNewComponent={setShowNewComponent} />
                ) : (
                  <EventPanel setShowNewComponent={setShowNewComponent} />
                )
              }
            />
            <Route
              path="resources"
              element={
                showNewComponent1 ? (
                  <ResForm setShowNewComponent1={setShowNewComponent1} />
                ) : (
                  <Resources setShowNewComponent1={setShowNewComponent1} />
                )
              }
            />
            <Route path="teams" element={<Teams />} />
            <Route path="approve" element={<Approveteam />} />
            <Route path="user" element={<AdminUser />} />
            <Route path="feedback" element={<AdminFeedback />} />
            <Route path="newsletter" element={<AdminNewsLetter />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
          <TopBar setIsVisible={setIsVisible} />
        </div>
      </ScrollSet>
    </Router>
  );
}

export default App;
