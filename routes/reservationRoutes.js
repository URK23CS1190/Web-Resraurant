import express from "express";
import Reservation from "../models/Reservation.js";

const router = express.Router();

// POST: Add reservation
router.post("/add", async(req, res) => {
    try {
        const booking = new Reservation(req.body);
        await booking.save();
        res.send({ message: "Reservation Saved ✅", data: booking });
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: "Error saving reservation ❌" });
    }
});

// GET: Fetch All Reservations
router.get("/", async(req, res) => {
    try {
        const data = await Reservation.find();
        res.send(data);
    } catch (err) {
        res.status(500).send(err);
    }
});

export default router;