const express = require("express");
const { FetchStream } = require("../../../utils/Uploads");

const router = express.Router();

const collectionName = process.env.VIDEOS_COLLECTION;

router.get("/file/streaming-videos/show/:id", async (req, res) => {
  try {
    const range = req.headers.range;
    const { headers, downloadStream } = await FetchStream(
      collectionName,
      req.params.id,
      range,
      res
    );

    res.writeHead(206, headers);
    downloadStream.pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal server error");
  }
});

module.exports = router;
