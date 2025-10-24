const express = require("express");
const {
  uploadToGridFS,
  FecthFile,
  upload,
  FetchFiles,
} = require("../../../utils/Uploads");

const router = express.Router();

const collectionName = process.env.VIDEOS_COLLECTION;

router.post("/files/videos/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const image_mimes = ["video/mp4", "video/webm"];
    if (!image_mimes.includes(req.file.mimetype)) {
      return res.status(400).json({ message: "This file is not allowed" });
    }
    await uploadToGridFS(collectionName, req.file);

    res.json({
      message: "File uploaded successfully!",
      file: req.file,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error uploading file" });
  }
});

router.get("/files/videos", async (req, res) => {
  try {
    const files = await FetchFiles(collectionName);
    res.json(
      files.flatMap((info) => {
        return {
          id: info._id,
          mimetype: info.metadata.mimetype,
        };
      })
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching files" });
  }
});

router.get("/files/videos/show/:id", async (req, res) => {
  try {
    const downloadStream = FecthFile(collectionName, req.params.id);

    downloadStream.on("file", (file) => {
      res.setHeader("Content-Type", file.metadata.mimetype);
    });

    downloadStream.on("error", (err) => {
      console.error(err);
      res.status(404).json({ message: "File not found" });
    });

    downloadStream.pipe(res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching file" });
  }
});

module.exports = router;
