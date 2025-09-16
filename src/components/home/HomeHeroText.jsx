import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] mt-80 lg:mt-0 p-5 text-center">
      <div className="text-[9.5vw] uppercase leading-[9vw] flex items-center justify-center">
        The spark for
      </div>
      <div className="text-[9.5vw] uppercase leading-[9vw] flex items-center justify-center">
        all
        <div className="h-[8vw] w-[16vw] rounded-full overflow-hidden m-2 mt-0">
          <Video rounded='full'/>
        </div>
        things
      </div>
      <div className="text-[9.5vw] uppercase leading-[9vw]"> creative</div>
    </div>
  );
};

export default HomeHeroText;
