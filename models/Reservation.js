import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
    name: String,
    email: String,
    date: String,
    time: String,
    guests: Number,
    specialDish: String
});

export default mongoose.model("Reservation", reservationSchema);