import React, { useState } from "react";
import style from "../module/adminlinks.module.css";

const AdminLinks = () => {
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
    if (editingIndex === -2) {
      updatedLinks.push(editData);
    } else {
      updatedLinks[editingIndex] = editData;
    }
    setLinks(updatedLinks);
    setEditingIndex(-1);
    setEditData({ title: "", description: "", url: "" });
  };

  return (
    <div className={style.body}>
      <button className={style.btnAdd} onClick={() => handleEditClick(-2)}>
        Add New Link
      </button>
      {editingIndex === -2 && (
        <div className={style.element}>
          <input
            name="title"
            value={editData.title}
            onChange={handleChange}
            className={style.title}
            placeholder="Title"
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleChange}
            className={style.description}
            placeholder="Description"
          />
          <input
            name="url"
            value={editData.url}
            className={style.urlLink}
            onChange={handleChange}
            placeholder="URL"
          />
          <button className={style.btns} onClick={handleSave}>
            Save
          </button>
        </div>
      )}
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
              <button className={style.btns} onClick={handleSave}>
                Save
              </button>
            </>
          ) : (
            <>
              <h3>{link.title}</h3>
              <p>{link.description}</p>
              <p>{link.url}</p>
              <button onClick={() => handleEditClick(index)}>Edit</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminLinks;
