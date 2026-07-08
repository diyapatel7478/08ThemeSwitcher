import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav
      style={{
        backgroundColor: theme === "light" ? "#f4f4f4" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        padding: "15px",
      }}
    >
      <h2>My Website</h2>

      <button onClick={toggleTheme}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </nav>
  );
}

export default Navbar;