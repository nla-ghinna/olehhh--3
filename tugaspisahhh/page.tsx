import React from "react";
import Heather from "./header/heather";
import Banner from "./banner/banner";
import Footer from "./footer/footer";
import Left from "./left/left";
import Lowcontent from "./low/lowcontent";
import Maincontent from "./maincontent/maincontent";
import Right from "./right/right";

function Page() {
  return (
    <div>
      <div className="bg-gray-100">

      <Heather />
      <div className="flex">
        <Left />

        <div>
          <Banner />
          <Maincontent />
          <Lowcontent />
        </div>

        <Right />
      </div>
      <Footer />

      </div>
    </div>
  );
}

export default Page;
