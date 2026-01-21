import Location from "../models/locationModel.js";

/*
 * GET all locations
 */
export const getAllLocations = async (req, res) => {
  try {
    const locations = await Location.find().sort({ name: 1 });
    res.status(200).json(locations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*
 * GET location by ID
 */
export const getLocationById = async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    res.status(200).json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*
 * CREATE location (provinsi)
 */
export const createLocation = async (req, res) => {
  try {
    const { name, cities } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Province name is required"
      });
    }

    const exists = await Location.findOne({ name: name.trim() });
    if (exists) {
      return res.status(409).json({
        message: "Province already exists"
      });
    }

    const location = await Location.create({
      name: name.trim(),
      cities: cities || []
    });

    res.status(201).json(location);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/*
 * UPDATE location (nama / kota)
 */
export const updateLocation = async (req, res) => {
  try {
    const updated = await Location.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Location not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/*
 * DELETE location
 */
export const deleteLocation = async (req, res) => {
  try {
    const deleted = await Location.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Location not found" });
    }

    res.status(200).json({
      message: "Location deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
