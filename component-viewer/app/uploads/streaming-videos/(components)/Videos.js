const Videos = async () => {
  const result = await fetch("http://localhost:3001/files/videos")
    .then((res) => res.json())
    .catch((err) => console.error(err.message));

  return result.map((item) => (
    <video controls key={item.id}>
      <source
        src={`http://localhost:3001/file/streaming-videos/show/${item.id}`}
        type={item.mimetype}
      ></source>
      Your browser does not support the video tag.
    </video>
  ));
};

export default Videos;
