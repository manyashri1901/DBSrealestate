/*import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    location: String,
    image: String,

    // The creator: either a frontend user or admin
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // or Admin if created by admin
      required: false, // <-- now optional for admin-added properties
    },

    // Flag to mark featured properties
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);
*/


import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    image: { type: String },

    // Optional creator: only needed if created by a frontend user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // optional for admin-added properties
    },

    // Flag to mark featured properties
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);





