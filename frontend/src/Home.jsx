import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1 style={{ fontSize: "3rem" }}>Hi, I'm Srikar 👋</h1>

      <h2 style={{ color: "#38bdf8", marginTop: "10px" }}>
        MERN Stack Developer
      </h2>

      <p style={{ maxWidth: "600px", margin: "20px auto" }}>
        I build modern, scalable web applications using MongoDB, Express,
        React, and Node.js.
      </p>

      <button onClick={() => navigate("/projects")}>
        View My Work
      </button>
    </div>
  );
}

export default Home;