import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Home() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#222",
        color: theme === "light" ? "#000" : "#fff",
        minHeight: "90vh",
        padding: "20px",
      }}
    >
      <h1>Home Page</h1>
      <p>
        This page changes automatically when the theme is switched.
      </p>
    </div>
  );
}

export default Home;