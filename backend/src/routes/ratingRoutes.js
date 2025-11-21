import express from "express";
import { submitRating, getStoreRatings } from "../controllers/ratingController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, submitRating);
router.get("/:storeId", getStoreRatings);

export default router;
