import React, { useState } from "react";

export function PostDetail({ post, isEditing, setIsEditing, onEdit, onBack }) {
  const [editedPost, setEditedPost] = useState(post);

  // Update input data
  const handleChange = (e) => {
    setEditedPost({ ...editedPost, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2 style={{textAlign: "center"}}> Post Detail</h2>

      {isEditing ? (
        <>
          <div>
            <label>Title:</label>
            <input
              type="text"
              name="title"
              value={editedPost.title}
              onChange={handleChange}
              style={{ width: "100%", margin: "5px 0" }}
            />
          </div>
          <div>
            <label>Body:</label>
            <textarea
              name="body"
              value={editedPost.body}
              onChange={handleChange}
              style={{ width: "100%", height: "100px", margin: "5px 0" }}
            />
          </div>
          <button onClick={() => onEdit(editedPost)}>Save</button>
          <button onClick={() => setIsEditing(false)} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <p><b>ID:</b> {post.id}</p>
          <p><b>Title:</b> {post.title}</p>
          <p><b>Body:</b> {post.body}</p>

          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={onBack} style={{ marginLeft: "10px" }}>
            Back
          </button>
        </>
      )}
    </div>
  );
}
