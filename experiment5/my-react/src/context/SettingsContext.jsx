import React, { createContext, useState } from "react";

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [username, setUsername] = useState("User");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <SettingsContext.Provider value={{ theme, toggleTheme, username, setUsername }}>
      {children}
    </SettingsContext.Provider>
  );
};