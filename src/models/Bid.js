import mongoose from "mongoose";

const bidSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },
    contractor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    price: { type: Number, required: true, min: 0 },
    estimatedDurationDays: { type: Number, required: true, min: 1 },
  },
  { timestamps: true }
);

export default mongoose.model("Bid", bidSchema);
