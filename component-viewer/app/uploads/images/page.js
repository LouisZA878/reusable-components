import "./page.css";

import Uploader from "./(components)/Uploader";
import Images from "./(components)/Images";
import { Suspense } from "react";

const page = () => {
  return (
    <main>
      <Uploader />
      <Suspense fallback={<div>Loading...</div>}>
        <Images />
      </Suspense>
    </main>
  );
};

export default page;
