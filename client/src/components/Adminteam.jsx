import React, { useEffect, useRef, useState } from "react";
import style from "../module/eventpanel.module.css";
import { IoMdAddCircle } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import Button from "./Button";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setTeamMembers } from "../features/team/teamSlice";
import Loader from "./Loader";
import { toast, ToastContainer } from "react-toastify";
const envAccess = import.meta.env;

const Adminteam = () => {
  const nameRef = useRef("");
  const roleRef = useRef("");
  const imageRef = useRef("");
  const githubRef = useRef("");
  const linkedinRef = useRef("");
  const emailRef = useRef("");
  const subRef = useRef("");
  const editFormRef = useRef(null);

  const dispatch = useDispatch();
  const teamMembers = useSelector((state) => state.team.teamMembers) || [];

  const [loading, setLoading] = useState(true);
  const [isAddingNewMember, setIsAddingNewMember] = useState(false);
  const [editMember, setEditMember] = useState(null);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `${envAccess.VITE_REACT_APP_BASE_URL}teams/api/v1/getAllTeamMembers`
        );
        dispatch(setTeamMembers(res?.data?.data));
        setLoading(false);
      } catch (error) {
        console.error("Error fetching team members:", error);
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, [dispatch]);

  const handleBlankCardClick = () => {
    setIsAddingNewMember((isAddingNewMember) => !isAddingNewMember);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("fullname", nameRef.current.value);
    formData.append("job_role", roleRef.current.value);
    formData.append("profile_photo", imageRef.current.files[0]);
    formData.append("position", subRef.current.value);
    formData.append("githubLink", githubRef.current.value);
    formData.append("linkedinLink", linkedinRef.current.value);
    formData.append("email", emailRef.current.value);
    setLoading(true);
    try {
      const res = await axios.post(
        `${envAccess.VITE_REACT_APP_BASE_URL}teams/api/v1/addNewMember`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      dispatch(setTeamMembers([...teamMembers, res?.data?.data]));
      setIsAddingNewMember(false);
      setLoading(false);
      if (res?.data?.success) {
        toast.success(res?.data?.message, {
          autoClose: 1500,
          closeButton: false,
        });
      } else {
        toast.error(res?.data?.message, {
          autoClose: 1500,
        });
      }
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message, {
        autoClose: 1500,
        closeButton: false,
      });
    }
  };

  const handleEdit = (member) => {
    setEditMember(member);
  };

  useEffect(() => {
    if (editMember && editFormRef.current) {
      editFormRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [editMember]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("id", editMember._id);
    formData.append("fullname", nameRef.current.value);
    formData.append("job_role", roleRef.current.value);
    formData.append("profile_photo", imageRef.current.files[0]);
     formData.append("position", subRef.current.value);
    formData.append("githubLink", githubRef.current.value);
    formData.append("linkedinLink", linkedinRef.current.value);
    formData.append("email", emailRef.current.value);
    setLoading(true);
    try {
      const res = await axios.put(
        `${envAccess.VITE_REACT_APP_BASE_URL}teams/api/v1/updateTeam`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      const updatedMember = res?.data?.data;
      dispatch(
        setTeamMembers(
          teamMembers.map((member) =>
            member._id === updatedMember._id ? updatedMember : member
          )
        )
      );
      setEditMember(null);
      setLoading(false);
      if (res?.data?.success) {
        toast.success(res?.data?.message, {
          autoClose: 1500,
          closeButton: false,
        });
      } else {
        toast.error(res?.data?.message, {
          autoClose: 1500,
          closeButton: false,
        });
      }
    } catch (error) {
    
      setLoading(false);
       toast.error(error?.response?.data?.message, {
         autoClose: 1500,
         closeButton: false,
       });
    }
  };

  const handleDelete = async (memberId) => {
    setLoading(true);
    try {
      const res = await axios.delete(
        `${envAccess.VITE_REACT_APP_BASE_URL}teams/api/v1/deleteTeam`,
        { withCredentials: true, data: { id: memberId } }
      );
      dispatch(
        setTeamMembers(teamMembers.filter((member) => member._id !== memberId))
      );
      setLoading(false);
      if (res?.data?.success) {
        toast.success(res?.data?.message, {
          autoClose: 1500,
          closeButton: false,
        });
      } else {
        toast.error(res?.data?.message, {
          autoClose: 1500,
          closeButton: false,
        });
      }
    } catch (error) {
      setLoading(false);
       toast.error(error?.response?.data?.message, {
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
          <>
            {isAddingNewMember && (
              <form className={style.formModal} onSubmit={handleSubmit}>
                <input name="name" placeholder="Name" ref={nameRef} required />
                <select name="role" className={style.role} ref={roleRef} required>
                  <option value="">Select Role</option>
                  <option value="teamHead">Team Head</option>
                  <option value="webTeam">Web Team</option>
                  <option value="aiTeam">AI Team</option>
                </select>
                <input
                  name="email"
                  placeholder="Email"
                  ref={emailRef}
                  required
                />
                        <input
                  name="text"
                  placeholder="subrole"
                  ref={subRef}
                  required
                />
                <input
                  name="github"
                  placeholder="GitHub link"
                  ref={githubRef}
                  required
                />
                <input
                  name="linkedin"
                  placeholder="LinkedIn link"
                  ref={linkedinRef}
                  required
                />
                <input
                  type="file"
                  name="img"
                  accept="image/*"
                  ref={imageRef}
                  required
                />
                <div type="submit">
                  <Button>Save</Button>
                </div>
              </form>
            )}
            {editMember && (
              <form
                className={style.formModal}
                ref={editFormRef}
                onSubmit={handleUpdate}
              >
                <input
                  name="name"
                  placeholder="Name"
                  defaultValue={editMember.fullname}
                  ref={nameRef}
                  required
                />
                <input
                  name="role"
                  placeholder="Role"
                  defaultValue={editMember.job_role}
                  ref={roleRef}
                  required
                />
                     <input
                  name="subrole"
                  placeholder="subrole"
                  defaultValue={editMember.position}
                  ref={subRef}
                  required
                />
                <input
                  name="email"
                  placeholder="Email"
                  defaultValue={editMember.email}
                  ref={emailRef}
                  required
                />
                <input
                  name="github"
                  placeholder="GitHub link"
                  defaultValue={editMember.githubLink}
                  ref={githubRef}
                  required
                />
                <input
                  name="linkedin"
                  placeholder="LinkedIn link"
                  defaultValue={editMember.linkedinLink}
                  ref={linkedinRef}
                  required
                />
                <input type="file" name="img" accept="image/*" ref={imageRef} />
                <div type="submit">
                  <Button>Update</Button>
                </div>
              </form>
            )}
            <div className={style.team_members}>
              <div
                className={style.profile_card1}
                key="blank"
                onClick={handleBlankCardClick}
              >
                <h3 className={style.addNew}>
                  <IoMdAddCircle />
                </h3>
              </div>
              {teamMembers.length === 0 ? (
                <p>No members are added</p>
              ) : (
                <>
                  {teamMembers.map((member, index) => (
                    <div className={style.profile_card} key={index}>
                      <div className={style.img}>
                        <img
                          src={member?.profile_photo || ""}
                          alt={member?.fullname || "Member"}
                          loading="lazy"
                        />
                      </div>
                      <div className={style.caption}>
                        <h3>{member?.fullname}</h3>
                             <p>{member?.position}</p>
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
                </>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Adminteam;
