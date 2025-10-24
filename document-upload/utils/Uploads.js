const mongoose = require("mongoose");
const { GridFSBucket, ObjectId } = require("mongodb");
const stream = require("stream");
const multer = require("multer");

async function uploadToGridFS(collection, file) {
  const conn = mongoose.connection;
  const bucket = new GridFSBucket(conn.db, {
    bucketName: collection,
  });

  const bufferStream = stream.Readable.from(file.buffer);
  const uploadStream = bucket.openUploadStream(file.originalname, {
    metadata: {
      mimetype: file.mimetype,
    },
  });

  return new Promise((resolve, reject) => {
    bufferStream
      .pipe(uploadStream)
      .on("error", reject)
      .on("finish", () => resolve(uploadStream));
  });
}

const FecthFile = (collection, id) => {
  const conn = mongoose.connection;
  const bucket = new GridFSBucket(conn.db, {
    bucketName: collection,
  });

  const fileId = ObjectId.createFromHexString(id);
  const downloadStream = bucket.openDownloadStream(fileId);

  return downloadStream;
};

const FetchFiles = async (collection) => {
  const conn = mongoose.connection;
  const files = await conn.db
    .collection(`${collection}.files`)
    .find()
    .toArray();

  return files;
};

const FetchStream = async (collection, id, range, res) => {
  if (!range) {
    return res.status(400).send("Range header not found");
  }

  const conn = mongoose.connection;
  const bucket = new GridFSBucket(conn.db, { bucketName: collection });
  const fileId = ObjectId.createFromHexString(id);

  const filesCollection = conn.db.collection(`${collection}.files`);
  const video = await filesCollection.findOne({ _id: fileId });

  if (!video) {
    return res.status(404).send("Video not found");
  }

  const videoSize = video.length;

  const parts = range.replace(/bytes=/, "").split("-");
  const start = parseInt(parts[0], 10);
  const end = parts[1] ? parseInt(parts[1], 10) : videoSize - 1;

  const chunkSize = end - start + 1;

  const headers = {
    "Content-Range": `bytes ${start}-${end}/${videoSize}`,
    "Accept-Ranges": "bytes",
    "Content-Length": chunkSize,
    "Content-Type": video.metadata.mimetype || "video/mp4",
  };
  const downloadStream = bucket.openDownloadStream(fileId, {
    start,
    end: end + 1,
  });
  downloadStream.on("error", (err) => {
    console.error("Stream error:", err);
    res.sendStatus(500);
  });

  return { headers, downloadStream };
};

const storage = multer.memoryStorage();
const upload = multer({ storage });

module.exports = { uploadToGridFS, FetchStream, FecthFile, upload, FetchFiles };
