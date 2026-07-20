import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";

import pipelineRoutes from "./routes/pipelineRoutes.js";
import { initializeSocket } from "./socket/socket.js";

dotenv.config();

const app = express();

const server = http.createServer(app);

initializeSocket(server);

app.use(cors());
app.use(express.json());

app.use("/api", pipelineRoutes);

server.listen(5000, () => {
    console.log("Server Running on 5000");
});