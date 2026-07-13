import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1>Welcome to Post Feed</h1>
      <p>Browse posts fetched live from an API, all in one simple feed.</p>
      <button onClick={() => navigate("/posts")}>View Posts</button>
    </div>
  );
}

export default Home;
