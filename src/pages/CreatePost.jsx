import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { createPost } from "../api/posts";
import "./CreatePost.css";

function CreatePost() {
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState("");

  const handleCreatePost = async (formData) => {
    await createPost(formData);
    setSuccessMessage("Post created successfully!");
  };

  return (
    <div className="create-post-page">
      <h1>Create a New Post</h1>
      <p className="page-description">
        Fill out the form below to submit a new post to the API.
      </p>

      {successMessage && <p className="success-message">{successMessage}</p>}

      <PostForm onSubmit={handleCreatePost} submitLabel="Create Post" />

      <button className="view-posts-link" onClick={() => navigate("/posts")}>
        View all posts
      </button>
    </div>
  );
}

export default CreatePost;
