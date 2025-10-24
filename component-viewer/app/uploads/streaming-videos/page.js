import "./page.css";

import Uploader from "./(components)/Uploader";
import Videos from "./(components)/Videos";
import { Suspense } from "react";

const page = () => {
  return (
    <main>
      <Uploader />
      <Suspense fallback={<div className="skeleton"></div>}>
        <Videos />
      </Suspense>
    </main>
  );
};

export default page;
