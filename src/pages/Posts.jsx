import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";
import PostForm from "../components/PostForm";
import { fetchPosts, createPost } from "../api/posts";
import "./Posts.css";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadPosts() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchPosts();
        if (isMounted) {
          setPosts(data);
        }
      } catch (err) {
        if (isMounted) {
          setError("Failed to load posts. Please try again later.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAddPost = async (formData) => {
    const newPost = await createPost(formData);
    // jsonplaceholder always returns id: 101 for new posts, so prefix
    // with a timestamp to keep React keys unique across submissions.
    setPosts((prev) => [{ ...newPost, id: `local-${Date.now()}` }, ...prev]);
  };

  return (
    <div className="posts-page">
      <h1>Posts</h1>

      {loading && <p className="status-message">Loading posts...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && (
        <div className="posts-grid">
          {posts.map((post) => (
            <PostCard key={post.id} title={post.title} body={post.body} />
          ))}
        </div>
      )}

      <section className="add-post-section">
        <h2>Add a New Post</h2>
        <PostForm onSubmit={handleAddPost} submitLabel="Add Post" />
      </section>
    </div>
  );
}

export default Posts;
