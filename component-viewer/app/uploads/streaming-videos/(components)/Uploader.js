"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const Uploader = () => {
  const [video, setVideo] = useState(false);
  const [videoName, setVideoName] = useState("");
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (video) {
      const formData = new FormData();
      formData.append("file", video);

      try {
        await fetch("http://localhost:3001/files/videos/upload", {
          method: "POST",
          body: formData,
        }).then((res) => {
          if (res.ok) router.refresh();
        });
      } catch (error) {
        console.error(error);
      }
    }
  };
  const handleChange = async (e) => {
    if (e.target.files) {
      setVideo(e.target.files[0]);
      setVideoName(e.target.files[0].name);
    }
  };

  return (
    <div className="uploader">
      {video ? (
        <video width="550" height="375" controls>
          <source src={URL.createObjectURL(video)} type="video/mp4"></source>
          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="video"></div>
      )}
      <br />
      <h2>{!!videoName ? videoName : "Upload File"}</h2>
      <br />
      <form onSubmit={handleSubmit}>
        <label htmlFor="file">Upload File</label>
        <input
          type="file"
          id="file"
          accept="video/mp4 video/webm"
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Uploader;
