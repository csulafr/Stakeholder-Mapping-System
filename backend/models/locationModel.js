import mongoose from "mongoose";

const citySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  }
});

const provinceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    cities: [citySchema]
  },
  { timestamps: true }
);

const Location = mongoose.model("Location", provinceSchema);
export default Location;
