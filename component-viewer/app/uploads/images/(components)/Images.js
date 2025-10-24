import Image from "next/image";

const Images = async () => {
  const result = await fetch("http://localhost:3001/files/images")
    .then((res) => res.json())
    .catch((err) => console.error(err.message));

  return (
    <div className="uploaded-images">
      {result.map((id) => (
        <Image
          key={id}
          src={"http://192.168.1.17:3001/files/images/show/" + id}
          width={350}
          height={450}
          alt="images"
        />
      ))}
    </div>
  );
};

export default Images;
