"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

const Uploader = () => {
  const [image, setImage] = useState(false);
  const [imageName, setImageName] = useState("");
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (image) {
      const formData = new FormData();
      formData.append("file", image);

      try {
        await fetch("http://localhost:3001/files/images/upload/", {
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
      setImage(e.target.files[0]);
      setImageName(e.target.files[0].name);
    }
  };

  return (
    <div className="uploader">
      {image ? (
        <Image
          src={URL.createObjectURL(image)}
          width={550}
          height={375}
          alt="image"
        />
      ) : (
        <div className="image"></div>
      )}
      <br />
      <h2>{!!imageName ? imageName : "Upload File"}</h2>
      <br />
      <form onSubmit={handleSubmit}>
        <label htmlFor="file">Upload File</label>
        <input
          type="file"
          id="file"
          accept="image/jpeg image/png image/webp image/jpg"
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Uploader;
