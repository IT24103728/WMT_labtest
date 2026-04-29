import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    manufactureDate: {
      type: Date,
      required: true,  // Make sure it's required if you want users to provide it
    },
  },
  { timestamps: true } // This will automatically add createdAt and updatedAt fields
);

const Item = mongoose.model("Item", itemSchema);

export default Item;