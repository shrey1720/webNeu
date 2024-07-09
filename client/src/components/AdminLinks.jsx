import React, { useState } from "react";
import style from "../module/adminlinks.module.css";
import Button from "./Button";

const AdminLinks = ({ setShowNewComponent1 }) => {
  const [links, setLinks] = useState([
    {
      title: "Title 1",
      description:
        "Description 1 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc1",
    },
    {
      title: "Title 2",
      description:
        "Description 2 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc2",
    },
    {
      title: "Title 3",
      description:
        "Description 3 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc3",
    },
    {
      title: "Title 4",
      description:
        "Description 4 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc4",
    },
    {
      title: "Title 5",
      description:
        "Description 5 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc5",
    },
    {
      title: "Title 6",
      description:
        "Description 6 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc6",
    },
    {
      title: "Title 7",
      description:
        "Description 7 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc7",
    },
  ]);
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    url: "",
  });

  const handleEditClick = (index) => {
    setEditingIndex(index);
    setEditData(
      index >= 0 ? links[index] : { title: "", description: "", url: "" }
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleSave = () => {
    let updatedLinks = [...links];

    updatedLinks[editingIndex] = editData;

    setLinks(updatedLinks);
    setEditingIndex(-1);
    setEditData({ title: "", description: "", url: "" });
  };
  const handleBlankCardClick = () => {
    setShowNewComponent1((showNewComponent1) => !showNewComponent1);
  };

  const handleDelete = (indexToDelete) => {
    const filteredLinks = links.filter((_, index) => index !== indexToDelete);
    setLinks(filteredLinks);
  };

  return (
    <div className={style.body}>
      <div className={style.btnAdd} onClick={handleBlankCardClick}>
        <Button>Add New Link</Button>
      </div>
      {links.map((link, index) => (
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
                name="url"
                value={editData.url}
                className={style.urlLink}
                onChange={handleChange}
              />
              <div className={style.btns} onClick={handleSave}>
                <Button>Save</Button>
              </div>
            </>
          ) : (
            <>
              <h3>{link.title}</h3>
              <p>{link.description}</p>
              <p>{link.url}</p>
              <div className={style.editButtons}>
                <div onClick={() => handleEditClick(index)}>
                  <Button>Edit</Button>
                </div>
                <div
                  className={style.btnDelete}
                  onClick={() => handleDelete(index)}
                >
                  <Button>Delete</Button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminLinks;
