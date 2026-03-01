import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  orderId: String,
  items: Array,
  location: Object,
  total: Number,
  status: {
    type: String,
    default: "Processing"
  }
},
{ timestamps: true }
);

export default mongoose.models.Order ||
mongoose.model("Order", orderSchema);