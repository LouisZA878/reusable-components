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

const storage = multer.memoryStorage();
const upload = multer({ storage });

module.exports = { uploadToGridFS, FecthFile, upload, FetchFiles };
