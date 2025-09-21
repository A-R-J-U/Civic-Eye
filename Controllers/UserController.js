import { v2 as cloudinary } from "cloudinary";
import {db} from "../db.js"; 

const RegisterComplaint = async (req, res) => {
  const { user_id, title, description, latitude, longitude, metadata } = req.body;

  if (!user_id || !title || !description) {
    return res
      .status(400)
      .json({ error: "User ID, title, and description are required." });
  }

  try {
    // --- 1) Upload image if present ---
    let image_url = null;
    if (req.file) {
      // convert buffer -> base64 data URI
      const b64 = Buffer.from(req.file.buffer).toString("base64");
      const dataURI = `data:${req.file.mimetype};base64,${b64}`;

      const uploadRes = await cloudinary.uploader.upload(dataURI, {
        folder: "complaints",
      });
      image_url = uploadRes.secure_url;
    }

    // --- 2) Insert complaint into DB ---
    const query = `
      INSERT INTO Complaints (
        user_id,
        title,
        description,
        image_url,
        latitude,
        longitude,
        metadata
      ) VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING complaint_id, created_at;
    `;

    const values = [
      user_id,
      title,
      description,
      image_url,
      latitude,
      longitude,
      metadata ? JSON.parse(metadata) : null,
    ];

    const result = await db.query(query, values);

    res.status(201).json({
      message: "Complaint submitted successfully!",
      complaint: result.rows[0],
      image_url,
    });
  } catch (err) {
    console.error("Error submitting complaint:", err);
    res
      .status(500)
      .json({ error: "Failed to submit complaint. Please try again later." });
  }
};

export { RegisterComplaint };
