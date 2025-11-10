import React, { useState, useEffect } from "react";
import { PostDetail } from "./PostDetail";
import { PostTable } from "./PostTable";

export default function App() {
  const [posts, setPosts] = useState([]);        
  const [selectedPost, setSelectedPost] = useState(null); 
  const [isEditing, setIsEditing] = useState(false);      

  // GET ALL data
  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setPosts(data.slice(0, 10)); // range data 0-10
    };
    fetchPosts();
  }, []);

  // Detail post function
  const handleView = async (id) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await res.json();
    setSelectedPost(data);
    setIsEditing(false);
  };

  // Delete function
  const handleDelete = async (id) => {
    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE",
    });
    setPosts(posts.filter((post) => post.id !== id)); // delete from state
    if (selectedPost && selectedPost.id === id) setSelectedPost(null);
  };

  // Edit function
  const handleEdit = async (updatedPost) => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${updatedPost.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPost),
      }
    );
    const data = await res.json();

    // Update on state
    setPosts(posts.map((p) => (p.id === data.id ? data : p)));
    setSelectedPost(data);
    setIsEditing(false);
  };

  return (
    <div style={{ padding: "20px" }}>


      {!selectedPost && (
        <PostTable
          posts={posts}
          onView={handleView}
          onDelete={handleDelete}
        />
      )}

      {selectedPost && (
        <PostDetail
          post={selectedPost}
          isEditing={isEditing}
          onEdit={handleEdit}
          onBack={() => setSelectedPost(null)}
          setIsEditing={setIsEditing}
        />
      )}
    </div>
  );
}

