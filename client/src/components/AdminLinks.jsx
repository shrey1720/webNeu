import React, { useEffect, useState } from "react";
import style from "../module/adminlinks.module.css";
import Button from "./Button";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setResources } from "../features/resources/resourceSlice";
import Loader from "./Loader";
import { toast, ToastContainer } from "react-toastify";
const envAccess = import.meta.env;

const AdminLinks = ({ setShowNewComponent1 }) => {
  const dispatch = useDispatch();
  const links = useSelector((state) => state.resource.resources);

  const headers = {
    "Content-Type": "application/json",
  };

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLinks = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `${envAccess.VITE_REACT_APP_BASE_URL}resources/api/v1/getResources`,
          {
            withCredentials: true,
            headers: headers,
          }
        );
        dispatch(setResources(res.data.data));
        setLoading(false);
      } catch (error) {
       
        setLoading(false);
      }
    };

    fetchLinks();
  }, [dispatch]);

  const [editingIndex, setEditingIndex] = useState(-1);
  const [editData, setEditData] = useState({
    id: "",
    title: "",
    description: "",
    link: "",
  });

  const handleEditClick = (index) => {
    setEditingIndex(index);
    const link = links[index];
    setEditData({
      id: link._id,
      title: link.title,
      description: link.description,
      category: link.category,
      link: link.link,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await axios.put(
        `${envAccess.VITE_REACT_APP_BASE_URL}resources/api/v1/updateResource`,
        { ...editData },
        {
          withCredentials: true,
          headers: headers,
        }
      );
      dispatch(
        setResources(
          links.map((link, index) =>
            index === editingIndex ? res.data.data : link
          )
        )
      );
      setEditingIndex(-1);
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

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      const res = await axios.delete(
        `${envAccess.VITE_REACT_APP_BASE_URL}resources/api/v1/deleteResource`,
        {
          data: { id },

          withCredentials: true,
          headers: headers,
        }
      );
      // console.log(res);
      dispatch(setResources(links.filter((link) => link._id !== id)));
      setLoading(false);
       if (res.data.success) {
         toast.success(res.data.message, {
           autoClose: 1500,
           closeButton:false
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

  const handleBlankCardClick = () => {
    setShowNewComponent1((showNewComponent1) => !showNewComponent1);
  };

  const handleCancel = () => {
    setEditingIndex(-1);
  };
  return (
    <>
    <ToastContainer />

    <div className={style.body}>
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className={style.btnAdd} onClick={handleBlankCardClick}>
            <Button>Add New Resource</Button>
          </div>
          {links &&
            links.map((link, index) => (
              <div key={index} className={style.element}>
                {editingIndex === index ? (
                  <>
                    <input
                      name="title"
                      value={editData.title}
                      onChange={handleChange}
                      className={style.title}
                    />
                    <textarea
                      name="description"
                      value={editData.description}
                      onChange={handleChange}
                      className={style.description}
                    />
                    <input
                      name="category"
                      value={editData.category}
                      className={style.urlLink}
                      onChange={handleChange}
                    />
                    {editData.category !== "pdf" && (
                      <input
                        name="link"
                        value={editData.link}
                        className={style.urlLink}
                        onChange={handleChange}
                      />
                    )}
                    <div className={style.editButtons}>
                      <div onClick={handleSave}>
                        <Button>Save</Button>
                      </div>
                      <div onClick={handleCancel}>
                        <Button>Cancel</Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <h3>{link.title}</h3>
                    <p>{link.description}</p>
                    <p>{link.url}</p>
                    <p>{link.category}</p>
                    <div className={style.editButtons}>
                      <div onClick={() => handleEditClick(index)}>
                        <Button>Edit</Button>
                      </div>

                      <div
                        className={style.btnDelete}
                        onClick={() => handleDelete(link._id)}
                      >
                        <Button>Delete</Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
        </>
      )}
    </div>
    </>
  );
};

export default AdminLinks;
