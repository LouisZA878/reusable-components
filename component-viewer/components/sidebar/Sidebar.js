"use client";

import { useState } from "react";

const Sidebar = ({ children }) => {
  const [images, setImages] = useState(false);

  return (
    <ul className="aside">
      <li className={images ? "show" : "closed"}>
        <button onClick={() => setImages((prev) => !prev)}>Uploads</button>
        {children}
      </li>
    </ul>
  );
};

export default Sidebar;
