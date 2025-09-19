import mongoose from "mongoose";

const activityLogSchema = new mongoose.Schema(
  {
    admin: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    action: { type: String, required: true },
    targetType: { type: String, required: true },
    targetId: { type: String },
    details: { type: Object },
  },
  { timestamps: true }
);

export default mongoose.model("ActivityLog", activityLogSchema);
