require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());

const uri = process.env.MONGO;
const PORT = process.env.PORT;

const start = async (mongo, port) => {
  try {
    app.listen(port, () => console.log(`Server listening on port ${port}`));
    mongoose.connect(mongo).then(() => console.log(`Mongo_DB running`));
  } catch (err) {
    console.error(err);
  }
};
start(uri, PORT);

const Images = require("./routes/v1/images/Images");
const Videos = require("./routes/v1/videos/Videos");
const StreamingVideos = require("./routes/v1/streaming-videos/streaming-videos");

app.use(Images);
app.use(Videos);
app.use(StreamingVideos);
