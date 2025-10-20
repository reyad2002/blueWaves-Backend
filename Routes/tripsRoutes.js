import express from "express";
const router = express.Router();
import {
  getAllTrips,
  getTripById,
  createTrip,
  deleteTrip,
  updateTrip,
} from "../controllers/tripsControler.js";
import verifyToken from '../middlewares/verifyToken.js';
import allowedTo from "../middlewares/allowedTo.js";


// Example route for trips
router.get("/", getAllTrips);
router.get("/:id", getTripById);
router.post("/admin", verifyToken, allowedTo("ADMIN"), createTrip);
router.delete("/admin/:id", verifyToken, allowedTo("ADMIN"), deleteTrip);
router.put("/admin/:id", verifyToken, allowedTo("ADMIN"), updateTrip);

export default router;
