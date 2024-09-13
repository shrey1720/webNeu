import React, { useEffect, useState, useRef } from "react";
import style from "../module/eventpanel.module.css";
import { IoMdAddCircle } from "react-icons/io";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setAllEvent } from "../features/event/eventSlice";
import Loader from "./Loader";
import { ToastContainer, toast } from "react-toastify";
const envAccess = import.meta.env;

const EventPanel = ({ setShowNewComponent }) => {
  const [loading, setLoading] = useState(true);
  const nameRef = useRef("");
  const desRef = useRef("");
  const linkRef = useRef("");
  const fileRef = useRef("");
  const dateRef = useRef("");
  const editFormRef = useRef(null); // Reference for the edit form
  const [editEvent, setEditEvent] = useState(null);
  const dispatch = useDispatch();
  const allEvent = useSelector((state) => state.event.allEvent);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const allEventsResponse = await axios.get(
          `${envAccess.VITE_REACT_APP_BASE_URL}events/api/v1/getEvents`,
          { withCredentials: true }
        );
        dispatch(setAllEvent(allEventsResponse.data.data));
        setLoading(false);
      } catch (error) {
        console.error("Error fetching events:", error);
        setLoading(false);
      }
    };

    fetchEvents();
  }, [dispatch]);

  const handleBlankCardClick = () => {
    setShowNewComponent((showNewComponent) => !showNewComponent);
  };

  const handleDelete = async (eventId) => {
    setLoading(true);
    try {
      const res = await axios.delete(
        `${envAccess.VITE_REACT_APP_BASE_URL}events/api/v1/deleteEvents`,
        { withCredentials: true, data: { id: eventId } }
      );
      dispatch(setAllEvent(allEvent.filter((event) => event._id !== eventId)));
      // console.log(res);
      setLoading(false);
      if (res.data.success) {
        toast.success(res.data.message, {
          autoClose: 1500,
          closeButton: false,
        });
      } else {
        toast.error(res.data.message, {
          autoClose: 1500,
          closeButton: false,
        });
      }
    } catch (error) {
      setLoading(false);
       toast.error(error.response.data.message, {
         autoClose: 1500,
         closeButton: false,
       });
    }
  };

  const handleEdit = (event) => {
    setEditEvent(event);
  };

  useEffect(() => {
    if (editEvent && editFormRef.current) {
      editFormRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [editEvent]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("id", editEvent._id);
    formData.append("title", nameRef.current.value);
    formData.append("description", desRef.current.value);
    formData.append("date", dateRef.current.value);
    if (fileRef.current.files[0]) {
      formData.append("thumbnail", fileRef.current.files[0]);
    }
    formData.append("registrationLink", linkRef.current.value);
    setLoading(true);
    try {
      const res = await axios.put(
        `${envAccess.VITE_REACT_APP_BASE_URL}events/api/v1/updateEvent`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      // console.log(res);
      const updatedEvent = res.data.data;
      dispatch(
        setAllEvent(
          allEvent.map((event) =>
            event._id === updatedEvent._id ? updatedEvent : event
          )
        )
      );
      setEditEvent(null);
      setLoading(false);
      if (res.data.success) {
        toast.success(res.data.message, {
          autoClose: 1500,
          closeButton: false,
        });
      } else {
        toast.error(res.data.message, {
          autoClose: 1500,
          closeButton: false,
        });
      }
    } catch (error) {
      setLoading(false);
       toast.error(error.response.data.message, {
         autoClose: 1500,
         closeButton: false,
       });
    }
  };

  return (
    <>
      <ToastContainer />
      <div className={style.team_container}>
        {loading ? (
          <Loader />
        ) : (
          <div className={style.team_members}>
            {editEvent && (
              <form
                onSubmit={handleUpdate}
                ref={editFormRef}
                className={style.form}
              >
                <input type="hidden" name="id" value={editEvent._id} />
                <input
                  type="text"
                  name="title"
                  defaultValue={editEvent.title}
                  ref={nameRef}
                  placeholder="Title"
                  required
                />
                <input
                  type="text"
                  name="description"
                  defaultValue={editEvent.description}
                  ref={desRef}
                  placeholder="Description"
                />
                <input
                  type="text"
                  name="link"
                  ref={linkRef}
                  defaultValue={editEvent.registrationLink}
                  placeholder="Link"
                />
                <input
                  type="date"
                  name="date"
                  ref={dateRef}
                  defaultValue={
                    new Date(editEvent.date).toISOString().split("T")[0]
                  }
                  required
                />
                <input type="file" name="thumbnail" ref={fileRef} />
                <button type="submit">Update Event</button>
              </form>
            )}
            <div
              className={style.profile_card1}
              key="blank"
              onClick={handleBlankCardClick}
            >
              <div className={style.addNew}>
                <IoMdAddCircle />
              </div>
            </div>

            {allEvent &&
              allEvent.map((member, index) => (
                <div className={style.profile_card} key={index}>
                  <div className={style.img}>
                    <img src={member.thumbnail} alt={member.name} loading="lazy"/>
                  </div>
                  <div className={style.caption}>
                    <h3>{member.title}</h3>
                    <p>{member.date}</p>
                    <div className={style.social_links}>
                      <FiEdit
                        color="white"
                        onClick={() => handleEdit(member)}
                      />
                      <MdDeleteOutline
                        color="white"
                        onClick={() => handleDelete(member._id)}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </>
  );
};

export default EventPanel;
