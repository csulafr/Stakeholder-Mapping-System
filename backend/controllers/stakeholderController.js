// import mongoose from "mongoose";

// import Stakeholder from "../models/stakeholderModel.js";
// import { calculateCompleteEngagementAnalysis } from "../services/engagementCalculationService.js";
// import StakeholderType from "../models/stakeholderTypeModel.js";
// import Role from "../models/roleModel.js";
// import Location from "../models/locationModel.js";
// import EngagementFrequency from "../models/engagementFrequencyModel.js";
// import EngagementStrategy from "../models/engagementStrategyModel.js";
// import { getFocalPointsForStakeholderType } from "../services/focalPointService.js";
// import StakeholderChangeRequest from "../models/StakeholderChangeRequest.js";

// // Get all stakeholders
// export const getAllStakeholders = async (req, res) => {
//   try {
//     const stakeholders = await Stakeholder.find().populate(
//       "role stakeholderType location"
//     );
//     res.status(200).json(stakeholders);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Get single stakeholder by ID with populated refs and calculated fields
// export const getSingleStakeholder = async (req, res) => {
//   try {
//     const stakeholder = await Stakeholder.findById(req.params.id)
//       .populate("role", "name")
//       .populate("stakeholderType", "name")
//       .populate("location.province", "name")
//       .populate("engagementFrequency", "name description")
//       .populate("engagementStrategy", "strategy") // <-- Mem-populate objek engagementStrategy
//       .populate("focalPoints", "recommendedFocalpoint backupSupportFocalpoint");

//     if (!stakeholder) {
//       return res.status(404).json({ message: "Stakeholder not found" });
//     }

//     // Ambil nilai untuk perhitungan
//     const { influence, interest, riskLevel, opportunity, benefit } =
//       stakeholder;

//     // Hitung analisis lengkap engagement
//     const engagementResult = calculateCompleteEngagementAnalysis({
//       influence,
//       interest,
//       riskLevel,
//       opportunity,
//       benefit,
//     });

//     // Bangun respons lengkap dengan data populated dan kalkulasi
//     const response = {
//       _id: stakeholder._id,
//       name: stakeholder.name,
//       role: stakeholder.role || null,
//       location: {
//         city: stakeholder.location?.city || "",
//         province: stakeholder.location?.province?.name || "",
//       },
//       contact: stakeholder.contact || null,
//       stakeholderType: stakeholder.stakeholderType || null,
//       engagementCategory: stakeholder.engagementCategory || null,
//       status: stakeholder.status || null,

//       // Engagement strategy hasil kalkulasi (string)
//       calculatedEngagementStrategy: engagementResult.engagementStrategy.result,
//       // Engagement strategy yang dipilih user (objek)
//       engagementStrategy: stakeholder.engagementStrategy || null, // <-- Kirim objek lengkap untuk dropdown

//       influence,
//       interest,
//       riskLevel,
//       opportunity,
//       benefit,
//       engagementIntensity: engagementResult.engagementIntensity.result,

//       engagementFrequency: stakeholder.engagementFrequency || null, // <-- Kirim objek lengkap

//       finalRecommendations: {
//         engagementPriority: engagementResult.engagementPriority.result,
//         engagementPriorityDescription:
//           engagementResult.engagementPriority.description,
//       },

//       focalPoints: {
//         recommendedFocalpoint:
//           stakeholder.focalPoints?.recommendedFocalpoint || null,
//         backupSupportFocalpoint:
//           stakeholder.focalPoints?.backupSupportFocalpoint || null,
//       },

//       mitigationPlanDescription: stakeholder.mitigationPlanDescription || null,
//       reengagementTriggers: stakeholder.reengagementTriggers,
//     };

//     res.json(response);
//   } catch (err) {
//     console.error(err);
//     if (err.name === "CastError") {
//       return res.status(400).json({ message: "Invalid Stakeholder ID" });
//     }
//     res.status(500).json({ message: err.message });
//   }
// };

// // Create a new stakeholder
// export const createStakeholder = async (req, res) => {
//   try {
//     const {
//       name,
//       role,
//       stakeholderType,
//       engagementCategory,
//       location,
//       contact,
//       influenceLevel,
//       interestLevel,
//       riskLevel,
//       opportunityLevel,
//       benefitLevel = "high",
//       engagementRelevance,
//       engagementFrequency,
//       reengagementTriggers,
//       status,
//       createdBy,
//       updatedBy,
//     } = req.body;

//     // Validasi ObjectId untuk role, stakeholderType, engagementFrequency jika perlu
//     if (role && !mongoose.Types.ObjectId.isValid(role)) {
//       return res.status(400).json({ message: "Invalid role ObjectId" });
//     }
//     if (stakeholderType && !mongoose.Types.ObjectId.isValid(stakeholderType)) {
//       return res
//         .status(400)
//         .json({ message: "Invalid stakeholderType ObjectId" });
//     }
//     if (
//       engagementFrequency &&
//       !mongoose.Types.ObjectId.isValid(engagementFrequency)
//     ) {
//       return res
//         .status(400)
//         .json({ message: "Invalid engagementFrequency ObjectId" });
//     }

//     // Validasi dan mapping status sesuai enum schema
//     let validStatus = "Approved"; // default sesuai schema Anda
//     if (status) {
//       const allowedStatus = ["Pending", "Approved", "Rejected"];
//       if (allowedStatus.includes(status)) {
//         validStatus = status;
//       } else {
//         // Mapping nilai lama ke nilai schema baru
//         const statusLower = status.toLowerCase();
//         if (statusLower === "valid") validStatus = "Approved";
//         else if (statusLower === "pending") validStatus = "Pending";
//         else if (statusLower === "rejected") validStatus = "Rejected";
//         else {
//           return res.status(400).json({
//             message: `Invalid status value: ${status}`,
//           });
//         }
//       }
//     }

//     // Kalkulasi strategi dan hasil engagement
//     const { engagementStrategy } = calculateCompleteEngagementAnalysis({
//       influence: influenceLevel,
//       interest: interestLevel,
//       riskLevel,
//       opportunity: opportunityLevel,
//       benefit: benefitLevel,
//     });

//     // Dapatkan Focal Point ID dari service
//     let focalPointId = null;
//     if (stakeholderType) {
//       const stakeholderTypeDoc = await StakeholderType.findById(
//         stakeholderType
//       );
//       if (stakeholderTypeDoc) {
//         const focalPointMapping = await getFocalPointsForStakeholderType(
//           stakeholderTypeDoc.name
//         );
//         if (focalPointMapping) {
//           focalPointId = focalPointMapping._id;
//         }
//       }
//     }

//     // Buat instance baru Stakeholder
//     const stakeholder = new Stakeholder({
//       name,
//       role,
//       stakeholderType,
//       engagementCategory,
//       location,
//       contact,
//       influence: influenceLevel,
//       interest: interestLevel,
//       riskLevel,
//       opportunity: opportunityLevel,
//       benefit: benefitLevel,
//       engagementRelevance,
//       engagementFrequency,
//       engagementStrategy,
//       focalPoints: focalPointId,
//       reengagementTriggers,
//       status: validStatus,
//       createdBy,
//       updatedBy,
//     });

//     const savedStakeholder = await stakeholder.save();

//     res.status(201).json(savedStakeholder);
//   } catch (error) {
//     console.error("Error creating stakeholder:", error);
//     res.status(500).json({ message: error.message });
//   }
// };

// // Update stakeholder
// export const updateStakeholder = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updateData = req.body;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid Stakeholder ID" });
//     }

//     // Validasi dan mapping status sesuai enum schema jika ada di updateData
//     if (updateData.status) {
//       const allowedStatus = ["Pending", "Approved", "Rejected"];
//       if (!allowedStatus.includes(updateData.status)) {
//         const statusLower = updateData.status.toLowerCase();
//         if (statusLower === "valid") updateData.status = "Approved";
//         else if (statusLower === "pending") updateData.status = "Pending";
//         else if (statusLower === "rejected") updateData.status = "Rejected";
//         else {
//           return res.status(400).json({
//             message: `Invalid status value: ${updateData.status}`,
//           });
//         }
//       }
//     }

//     // Handle focalPoints mapping jika perlu
//     if (updateData.focalPoints && typeof updateData.focalPoints === "object") {
//       if (
//         updateData.focalPoints._id &&
//         mongoose.Types.ObjectId.isValid(updateData.focalPoints._id)
//       ) {
//         updateData.focalPoints = updateData.focalPoints._id;
//       } else if (updateData.stakeholderType) {
//         const stakeholderTypeDoc = await StakeholderType.findById(
//           updateData.stakeholderType
//         );
//         if (stakeholderTypeDoc) {
//           const fpMapping = await getFocalPointsForStakeholderType(
//             stakeholderTypeDoc.name
//           );
//           updateData.focalPoints = fpMapping ? fpMapping._id : null;
//         } else {
//           updateData.focalPoints = null;
//         }
//       } else {
//         updateData.focalPoints = null;
//       }
//     }

//     // Jika stakeholderType diubah tapi focalPoints belum diatur, update focalPoints
//     if (updateData.stakeholderType && !updateData.focalPoints) {
//       const stakeholderTypeDoc = await StakeholderType.findById(
//         updateData.stakeholderType
//       );
//       if (stakeholderTypeDoc) {
//         const fpMapping = await getFocalPointsForStakeholderType(
//           stakeholderTypeDoc.name
//         );
//         updateData.focalPoints = fpMapping ? fpMapping._id : null;
//       } else {
//         updateData.focalPoints = null;
//       }
//     }

//     const updatedStakeholder = await Stakeholder.findByIdAndUpdate(
//       id,
//       { $set: updateData },
//       { new: true, runValidators: true, context: "query" }
//     );

//     if (!updatedStakeholder) {
//       return res.status(404).json({ message: "Stakeholder not found" });
//     }

//     const finalStakeholder = await Stakeholder.findById(id)
//       .populate("role", "name")
//       .populate("stakeholderType", "name")
//       .populate("location.province", "name")
//       .populate("engagementFrequency", "name description")
//       .populate("engagementStrategy", "strategy")
//       .populate("focalPoints", "recommendedFocalpoint backupSupportFocalpoint");

//     res.status(200).json(finalStakeholder);
//   } catch (error) {
//     console.error("Error updating stakeholder:", error);
//     if (error.name === "ValidationError") {
//       return res.status(400).json({ message: error.message });
//     }
//     if (error.name === "CastError") {
//       return res.status(400).json({ message: "Invalid data type provided" });
//     }
//     res.status(500).json({
//       message: "Gagal memperbarui data stakeholder. Silakan coba lagi.",
//     });
//   }
// };

// // ========== KKKS Submit Delete Request ==========
// export const submitDeleteRequest = async (req, res) => {
//   try {
//     const { id } = req.params; // id stakeholder
//     const userId = req.user.id;
//     const role = req.user.role;

//     if (role !== "kkks") {
//       return res.status(403).json({ message: "Hanya KKKS yang dapat mengajukan hapus" });
//     }

//     // cek apakah stakeholder ada
//     const stakeholder = await Stakeholder.findById(id);
//     if (!stakeholder) {
//       return res.status(404).json({ message: "Stakeholder tidak ditemukan" });
//     }

//     // buat change request delete
//     const changeRequest = await StakeholderChangeRequest.create({
//       stakeholderId: stakeholder._id,
//       action: "delete",
//       status: "pending",
//       requestedBy: userId,
//       oldData: stakeholder.toObject(), // simpan snapshot data lama
//     });

//     res.status(201).json({
//       message: "Pengajuan hapus stakeholder berhasil dibuat",
//       request: changeRequest
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Gagal membuat pengajuan hapus", error: error.message });
//   }
// };

// // ========== BPMA / Admin Delete Stakeholder ==========
// export const deleteStakeholder = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const role = req.user.role;

//     if (role === "kkks") {
//       return res.status(403).json({ message: "Gunakan submitDeleteRequest untuk KKKS" });
//     }

//     const stakeholder = await Stakeholder.findById(id);
//     if (!stakeholder) {
//       return res.status(404).json({ message: "Stakeholder tidak ditemukan" });
//     }

//     // hapus stakeholder
//     await Stakeholder.findByIdAndDelete(id);

//     // kalau ada change request pending terkait stakeholder ini → ubah jadi approved
//     await StakeholderChangeRequest.updateMany(
//       { stakeholderId: id, status: "pending", action: "delete" },
//       { status: "approved", approvedAt: new Date(), approvedBy: req.user.id }
//     );

//     res.json({ message: "Stakeholder berhasil dihapus" });

//   } catch (error) {
//     res.status(500).json({ message: "Gagal menghapus stakeholder", error: error.message });
//   }
// };

// // Search stakeholder by name and role
// export const searchStakeholders = async (req, res) => {
//   try {
//     const query = req.query.q;

//     // 1. Validasi input: Jika query kosong, kembalikan array kosong.
//     if (!query || query.trim() === "") {
//       return res.json([]);
//     }

//     // 2. Buat Regular Expression untuk pencarian (case-insensitive) dan escape karakter khusus.
//     const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
//     const regex = new RegExp(escapedQuery, "i");

//     // 3. Cari role yang cocok dengan query untuk mendapatkan ID-nya.
//     const roles = await Role.find({ name: regex }).select("_id");
//     const roleIds = roles.map((r) => r._id);

//     // 4. Lakukan pencarian stakeholder berdasarkan nama atau ID role.
//     const searchResults = await Stakeholder.find({
//       $or: [
//         { name: regex }, // Mencari di field 'name'
//         { role: { $in: roleIds } }, // Mencari di field 'role' menggunakan ID yang sudah ditemukan
//       ],
//     })
//       .populate("role", "name")
//       .populate("stakeholderType", "name")
//       .populate("location.province", "name")
//       .select("name role stakeholderType engagementCategory");

//     res.json(searchResults);
//   } catch (error) {
//     console.error("Error saat pencarian:", error);
//     res.status(500).json({ message: "Server error.", error: error.message });
//   }
// };

import mongoose from "mongoose";
import Stakeholder from "../models/stakeholderModel.js";
import StakeholderType from "../models/stakeholderTypeModel.js";
import Role from "../models/roleModel.js";
import { getFocalPointsByStakeholderTypeName } from "../services/focalPointService.js";
import StakeholderChangeRequest from "../models/StakeholderChangeRequest.js";

/* ======================================================
   GET ALL STAKEHOLDERS
====================================================== */
export const getAllStakeholders = async (req, res) => {
  try {
    const stakeholders = await Stakeholder.find()
      .populate("stakeholderRole", "name")
      .populate("stakeholderType", "name")
      .populate("location.province", "name")
      .populate("engagementFrequency", "name description")
      .populate("engagementStrategy", "name")
      .populate("focalPoints", "recommendedFocalpoint backupSupportFocalpoint");

    res.status(200).json(stakeholders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ======================================================
   GET SINGLE STAKEHOLDER
====================================================== */
export const getSingleStakeholder = async (req, res) => {
  try {
    const stakeholder = await Stakeholder.findById(req.params.id)
      .populate("stakeholderRole", "name")
      .populate("stakeholderType", "name")
      .populate("location.province", "name")
      .populate("engagementFrequency", "name description")
      .populate("engagementStrategy", "name")
      .populate("focalPoints", "recommendedFocalpoint backupSupportFocalpoint");

    if (!stakeholder) {
      return res.status(404).json({ message: "Stakeholder not found" });
    }

    res.json(stakeholder);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid Stakeholder ID" });
    }
    res.status(500).json({ message: error.message });
  }
};

/* ======================================================
   CREATE STAKEHOLDER
====================================================== */
export const createStakeholder = async (req, res) => {
  try {
    const {
      name,
      stakeholderRole,
      stakeholderType,
      engagementCategory,
      location,
      contact,
      influence,
      interest,
      riskLevel,
      opportunity,
      benefit,
      engagementFrequency,
      engagementStrategy,
      reengagementTriggers,
      status,
      createdBy,
      updatedBy,
    } = req.body;

    // Validasi ObjectId
    if (!mongoose.Types.ObjectId.isValid(stakeholderRole)) {
      return res
        .status(400)
        .json({ message: "Invalid stakeholderRole ObjectId" });
    }
    if (!mongoose.Types.ObjectId.isValid(stakeholderType)) {
      return res
        .status(400)
        .json({ message: "Invalid stakeholderType ObjectId" });
    }

    // Ambil focal point otomatis dari stakeholderType
    let focalPoints = null;
    const stakeholderTypeDoc = await StakeholderType.findById(stakeholderType);
    if (stakeholderTypeDoc) {
      const fp = await getFocalPointsByStakeholderTypeName(
        stakeholderTypeDoc.name
      );
      focalPoints = fp ? fp._id : null;
    }

    const stakeholder = new Stakeholder({
      name,
      stakeholderRole,
      stakeholderType,
      engagementCategory,
      location,
      contact,
      influence,
      interest,
      riskLevel,
      opportunity,
      benefit,
      engagementFrequency,
      engagementStrategy,
      focalPoints,
      reengagementTriggers,
      status,
      createdBy,
      updatedBy,
    });

    const saved = await stakeholder.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error("Create stakeholder error:", error);
    res.status(500).json({ message: error.message });
  }
};

/* ======================================================
   UPDATE STAKEHOLDER
====================================================== */
export const updateStakeholder = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Stakeholder ID" });
    }

    // Jika stakeholderType berubah → update focal point
    if (updateData.stakeholderType) {
      const stakeholderTypeDoc = await StakeholderType.findById(
        updateData.stakeholderType
      );
      if (stakeholderTypeDoc) {
        const fp = await getFocalPointsByStakeholderTypeName(
          stakeholderTypeDoc.name
        );
        updateData.focalPoints = fp ? fp._id : null;
      }
    }

    const updated = await Stakeholder.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    )
      .populate("stakeholderRole", "name")
      .populate("stakeholderType", "name")
      .populate("location.province", "name")
      .populate("engagementFrequency", "name description")
      .populate("engagementStrategy", "name")
      .populate("focalPoints", "recommendedFocalpoint backupSupportFocalpoint");

    if (!updated) {
      return res.status(404).json({ message: "Stakeholder not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ======================================================
   KKKS SUBMIT DELETE REQUEST
====================================================== */
export const submitDeleteRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "kkks") {
      return res
        .status(403)
        .json({ message: "Hanya KKKS yang dapat mengajukan hapus" });
    }

    const stakeholder = await Stakeholder.findById(id);
    if (!stakeholder) {
      return res.status(404).json({ message: "Stakeholder tidak ditemukan" });
    }

    const request = await StakeholderChangeRequest.create({
      stakeholderId: stakeholder._id,
      action: "delete",
      status: "pending",
      requestedBy: req.user.id,
      oldData: stakeholder.toObject(),
    });

    res.status(201).json({
      message: "Pengajuan hapus stakeholder berhasil",
      request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ======================================================
   BPMA / ADMIN DELETE
====================================================== */
export const deleteStakeholder = async (req, res) => {
  try {
    if (req.user.role === "kkks") {
      return res.status(403).json({ message: "Gunakan submitDeleteRequest" });
    }

    const { id } = req.params;
    const stakeholder = await Stakeholder.findById(id);

    if (!stakeholder) {
      return res.status(404).json({ message: "Stakeholder tidak ditemukan" });
    }

    await Stakeholder.findByIdAndDelete(id);

    await StakeholderChangeRequest.updateMany(
      { stakeholderId: id, action: "delete", status: "pending" },
      { status: "approved", approvedBy: req.user.id, approvedAt: new Date() }
    );

    res.json({ message: "Stakeholder berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ======================================================
   SEARCH STAKEHOLDERS
====================================================== */
export const searchStakeholders = async (req, res) => {
  try {
    const q = req.query.q;
    if (!q) return res.json([]);

    const regex = new RegExp(q, "i");

    const roles = await Role.find({ name: regex }).select("_id");
    const roleIds = roles.map((r) => r._id);

    const results = await Stakeholder.find({
      $or: [{ name: regex }, { stakeholderRole: { $in: roleIds } }],
    })
      .populate("stakeholderRole", "name")
      .populate("stakeholderType", "name")
      .select("name stakeholderRole stakeholderType engagementCategory");

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
