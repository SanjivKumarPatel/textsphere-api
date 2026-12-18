import express from "express";
import { classifyText } from "../controllers/classifyController.js";

const router = express.Router();

router.post("/", classifyText);

export default router;
