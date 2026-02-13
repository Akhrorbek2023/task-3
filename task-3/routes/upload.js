import express from "express";

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { upload, uploads } from "../middleware/upload.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const uploadRouter = express.Router();


uploadRouter.post("/single", upload.single("image"), (req, res) => {
  res.json({
    message: "Single file uploaded",
    file: req.file
  });
});


uploadRouter.post("/multiple", uploads.array("images", 5), (req, res) => {
  res.json({
    message: "Multiple files uploaded",
    files: req.files
  });
});

uploadRouter.get("/:fieldname", (req, res) => {
    const uploadsPath = path.join(__dirname, "..", "uploads");
    const { fieldname } = req.params;
  
    const files = fs.readdirSync(uploadsPath);
  
    const found = files.find(file => file.includes(fieldname));
  
    if (!found) {
      return res.status(404).json({ message: "File not found" });
    }
  
    res.sendFile(path.join(uploadsPath, found));
  });

export default uploadRouter;
