import mongoose from "mongoose";
import UserModel from "./UserModel";
import ProductModel from "./ProductModel";
const schema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: "User",
    },
    products: [
      {
        _id: {
          type: mongoose.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        count: {
          type: Number,
          default: 1,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);
const OrderModel = mongoose.models.Order || mongoose.model("Order", schema);
export default OrderModel;
