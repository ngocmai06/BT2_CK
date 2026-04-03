import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  contactId: { type: mongoose.Schema.Types.ObjectId, ref: "Contact" }
}, { timestamps: true });

export default mongoose.model("Favorite", favoriteSchema);