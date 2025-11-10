import React from "react";

export function PostTable({ posts, onView, onDelete }) {
  return (
    <>
    <h1 style={{textAlign: "center"}}>Post Table</h1>
    <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ backgroundColor: "#9d9999ff" }}>
          <th>ID</th>
          <th>Title</th>
          <th>Body</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((post) => (
          <tr key={post.id}>
            <td>{post.id}</td>
            <td>{post.title}</td>
            <td>{post.body}</td>
            <td>
              <button onClick={() => onView(post.id)} 
                style={{marginLeft: "10px", color: "solid", background: "#c3eaffff"}}
                >View</button>
              <button
                onClick={() => onDelete(post.id)}
                style={{ marginLeft: "10px", color: "solid", background: "pink" }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
  );
}
