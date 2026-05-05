import React, { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

const Header = () => {
  const { theme, toggleTheme, username, setUsername } = useContext(SettingsContext);

  return (
    <div style={{ marginBottom: "20px" }}>
      <h1>📊 Dashboard</h1>

      <input
        type="text"
        placeholder="Enter name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={toggleTheme}>
        Toggle Theme ({theme})
      </button>
    </div>
  );
};

export default Header;