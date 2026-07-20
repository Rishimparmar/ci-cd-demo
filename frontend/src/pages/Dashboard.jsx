import { useState, useEffect } from "react";
import Header from "../components/Header";
import StatusCard from "../components/StatusCard";
import Button from "../components/Button";
import LogBox from "../components/LogBox";
import api from "../services/api";
import socket from "../socket";

function Dashboard() {
  const [status, setStatus] = useState("READY");
  const [logs, setLogs] = useState(["Waiting for pipeline..."]);

  useEffect(() => {
    socket.on("pipeline-log", (message) => {
      setLogs((prevLogs) => [...prevLogs, message]);
    });

    socket.on("pipeline-status", (newStatus) => {
      setStatus(newStatus);
    });

    return () => {
      socket.off("pipeline-log");
      socket.off("pipeline-status");
    };
  }, []);

  const pushCode = async () => {
    try {
      setStatus("RUNNING");
      setLogs([]);

      await api.post("/push-code");
    } catch (error) {
      setStatus("FAILED");
      setLogs(["Error connecting to backend"]);
      console.error(error);
    }
  };

  const pushBug = async () => {
    try {
      setStatus("RUNNING");
      setLogs([]);

      await api.post("/push-bug");
    } catch (error) {
      setStatus("FAILED");
      setLogs(["Error connecting to backend"]);
      console.error(error);
    }
  };

  return (
    <div className="container">
      <Header />

      <StatusCard status={status} />

      <div className="buttons">
        <Button text="🚀 Push Code" onClick={pushCode} />
        <Button text="🐞 Push Bug" onClick={pushBug} />
      </div>

      <LogBox logs={logs} />
    </div>
  );
}

export default Dashboard;