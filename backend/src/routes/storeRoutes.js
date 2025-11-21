import express from "express";
import { createStore, listStores } from "../controllers/storeController.js";

const router = express.Router();

router.post("/", createStore);
router.get("/", listStores);

export default router;
