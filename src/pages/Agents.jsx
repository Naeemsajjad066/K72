import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/all";

const Agents = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imagedDivRef = useRef(null);
  const imageRef = useRef(null);

  const imageArray = [
    "https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg",
  ];

  useGSAP(function () {

    gsap.to(imagedDivRef.current, {
      scrollTrigger: {
        trigger: imagedDivRef.current,
        start: "top 20%",
        end: "top -100%",
        scrub: true,
        pin: true,
        onUpdate:function (elem){
          let imageIndex;
          if(elem.progress<1){
            imageIndex=Math.floor(elem.progress*imageArray.length)

          }else{
            imageIndex=imageArray.length-1
          }
          imageRef.current.src=imageArray[imageIndex]
        }
      },
    });
  });
  return (
    <div >
      <div className="section1 text-white relative py-1">
        <div
          ref={imagedDivRef}
          className="lg:h-[20vw] h-[30vw] lg:w-[15vw] w-[20vw] absolute top-[11vw] rounded-4xl overflow-hidden  left-[29vw]"
        >
          <img
            ref={imageRef}
            className="object-cover h-full w-full"
            src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
            alt=""
          />
        </div>
        <div className=" h-screen font-[font1] text-white relative">
          <div className="lg:mt-[55vh] mt-[35vh] px-6">
            <h1 className="text-[21vw] text-center uppercase leading-[18vw]">
              SEVEN7Y <br />
              TWO
            </h1>
          </div>
          <div className="lg:pl-[40%] md:pl-[30%] pl-[20%] lg:mt-20 mt-20 px-6">
            <p className="lg:text-6xl  text-3xl">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              We’re inquisitive and open-minded, and we make sure creativity
              crowds out ego from every corner. A brand is a living thing, with
              values, a personality and a story.
            </p>
          </div>
        </div>
      </div>
      <div className="h-screen"></div>
    </div>
  );
};

export default Agents;
