import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        background: theme === "light" ? "#ffffff" : "#222222",
        color: theme === "light" ? "#000000" : "#ffffff",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1>Theme Switcher</h1>

      <p>Current Theme: {theme}</p>

      <button onClick={toggleTheme}>
        Switch Theme
      </button>
    </div>
  );
}
export default App;


