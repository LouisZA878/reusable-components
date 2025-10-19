const express = require("express");
const mongoose = require("mongoose");
const {
  uploadToGridFS,
  FecthFile,
  upload,
  FetchFiles,
} = require("./utils/Uploads");
const app = express();

const uri = "mongodb://localhost:27017/upload-test";
const collectionName = "uploads";

const start = async (mongo) => {
  try {
    app.listen(3000, () => console.log("Server listening on port 3000"));
    mongoose.connect(mongo).then(() => console.log(`Mongo_DB running`));
  } catch (err) {
    console.error(err);
  }
};
start(uri);

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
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

app.get("/files", async (req, res) => {
  try {
    const files = await FetchFiles(collectionName);
    res.json(files);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching files" });
  }
});

// Downloads file
app.get("/file/download/:id", async (req, res) => {
  try {
    const downloadStream = FecthFile(collectionName, req.params.id);

    downloadStream.on("file", (file) => {
      console.log(file);
      res.setHeader("Content-Type", "application/octet-stream");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${file.filename}"`
      );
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

// Views the file in the browser (if image or video)
app.get("/file/show/:id", async (req, res) => {
  try {
    const downloadStream = FecthFile(collectionName, req.params.id);

    downloadStream.on("file", (file) => {
      console.log(file);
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
