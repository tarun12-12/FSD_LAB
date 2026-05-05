import React, { useState, useEffect, useContext } from "react";
import Card from "./Card";
import Header from "./Header";
import { SettingsContext } from "../context/SettingsContext";

const Dashboard = () => {
  const [users, setUsers] = useState(0);
  const [sales, setSales] = useState(0);
  const [performance, setPerformance] = useState(0);

  const { theme, username } = useContext(SettingsContext);

  useEffect(() => {
    const interval = setInterval(() => {
      setUsers(Math.floor(Math.random() * 1000));
      setSales(Math.floor(Math.random() * 5000));
      setPerformance(Math.floor(Math.random() * 100));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const styles = {
    container: {
      padding: "20px",
      background: theme === "light" ? "#f5f5f5" : "#222",
      color: theme === "light" ? "#000" : "#fff",
      minHeight: "100vh",
    },
    cards: {
      display: "flex",
      gap: "20px",
      marginTop: "20px",
    },
  };

  return (
    <div style={styles.container}>
      <Header />
      <h2>Welcome, {username} 👋</h2>

      <div style={styles.cards}>
        <Card title="Users" value={users} />
        <Card title="Sales" value={sales} />
        <Card title="Performance %" value={performance} />
      </div>
    </div>
  );
};

export default Dashboard;