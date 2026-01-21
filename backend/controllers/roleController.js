import Role from "../models/roleModel.js";

/*
 * GET all roles
 */
export const getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find().sort({ name: 1 });
    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*
 * GET role by ID
 */
export const getRoleById = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);

    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }

    res.status(200).json(role);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*
 * CREATE new role
 */
export const createRole = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Role name is required"
      });
    }

    const existing = await Role.findOne({ name: name.trim() });
    if (existing) {
      return res.status(409).json({
        message: "Role already exists"
      });
    }

    const role = await Role.create({
      name: name.trim()
    });

    res.status(201).json(role);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/*
 * UPDATE role
 */
export const updateRole = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Role name is required"
      });
    }

    // Cegah duplikasi nama
    const existing = await Role.findOne({
      name: name.trim(),
      _id: { $ne: req.params.id }
    });

    if (existing) {
      return res.status(409).json({
        message: "Role name already exists"
      });
    }

    const updated = await Role.findByIdAndUpdate(
      req.params.id,
      { name: name.trim() },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Role not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/*
 * DELETE role
 */
export const deleteRole = async (req, res) => {
  try {
    const deleted = await Role.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Role not found" });
    }

    res.status(200).json({
      message: "Role deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
