import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  email: String,
  address: String,
  company: String,

  groupId: { type: mongoose.Schema.Types.ObjectId, ref: "Group" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  isFavorite: Boolean,

  isDeleted: {
    type: Boolean,
    default: false
  },

  interactions: [
    {
      type: { type: String },
      date: Date
    }
  ]
}, { timestamps: true });

export default mongoose.model("Contact", contactSchema);