import express from "express";

import {
    pushCode,
    pushBug,
    getPipelineStatus,
    getPipelineLogs
} from "../controllers/pipelineController.js";

const router = express.Router();

router.post("/push-code", pushCode);

router.post("/push-bug", pushBug);

router.get("/pipeline-status", getPipelineStatus);

router.get("/pipeline-logs", getPipelineLogs);

export default router;