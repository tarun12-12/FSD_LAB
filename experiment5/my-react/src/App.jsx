import React from "react";
import Dashboard from "./components/Dashboard";
import { SettingsProvider } from "./context/SettingsContext";

const App = () => {
  return (
    <SettingsProvider>
      <Dashboard />
    </SettingsProvider>
  );
};

export default App;