import { getIO } from "../socket/socket.js";

import {
  pullLatest,
  modifyFile,
  commitChanges,
  pushChanges,
} from "../services/gitService.js";

// Push Code Pipeline
export const pushCode = async (req, res) => {
  const io = getIO();

  res.json({
    success: true,
  });

  try {
    io.emit("pipeline-status", "RUNNING");

    await pullLatest(io);
    await modifyFile(io);
    await commitChanges(io);
    await pushChanges(io);

    io.emit("pipeline-log", "🎉 Git Pipeline Finished");
    io.emit("pipeline-status", "SUCCESS");
  } catch (error) {
    console.error(error);

    io.emit("pipeline-log", `❌ ${error.message}`);
    io.emit("pipeline-status", "FAILED");
  }
};

// Push Bug Pipeline (temporary)
export const pushBug = async (req, res) => {
  const io = getIO();

  res.json({
    success: true,
  });

  io.emit("pipeline-status", "RUNNING");

  io.emit("pipeline-log", "🐞 Bug pipeline started");
  io.emit("pipeline-log", "❌ Build Failed");
  io.emit("pipeline-status", "FAILED");
};

// Get Pipeline Status
export const getPipelineStatus = (req, res) => {
  res.json({
    status: "READY",
  });
};

// Get Pipeline Logs
export const getPipelineLogs = (req, res) => {
  res.json({
    logs: [],
  });
};