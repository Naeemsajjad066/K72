import React from "react";
import ProjectCard from "../components/projects/ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Projects = () => {
  const projects = [
    {
      image1:
        "https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg",
    },
    {
      image1:
        "https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/Opto_Reseau_Brand/opto_thumbnail2-1280x960.jpg",
    },
    {
      image1:
        "https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg",
      image2:
        "https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg",
    },
  ];
  
gsap.registerPlugin(ScrollTrigger);

  useGSAP(function(){
    gsap.from('.hero',{
      height:'80px',
      stagger:{
        amount:0.3
      },
      scrollTrigger:{
        trigger:'.parent',
        start:'top 100%',
        end: 'top -150%',
        scrub:true,

      }
    })
  })

  return (
    <div className="p-4">
      <div className=" pt-[23vh]">
        <h2 className="font-[font2] lg:text-[8vw] text-[12vw] uppercase ">Projects</h2>
      </div>
      <div className="-lg:mt-4 mt-12 parent">
        {projects.map((image, index) => {
          return (
            <div key={index} className="hero w-full lg:h-[500px] lg:h-[300px] mb-4 flex lg:flex-row flex-col gap-4  ">
              <ProjectCard image={image} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
