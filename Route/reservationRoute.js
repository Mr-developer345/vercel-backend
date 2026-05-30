import express from "express";
import send_reservation from "../controller/reservation.js";

console.log("IMPORT SUCCESS");

const router = express.Router();

router.post("/send", send_reservation);

export default router;