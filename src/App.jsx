import React, { useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Agents from "./pages/Agents";
import Projects from "./pages/Projects";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Navbar from "./components/navigation/Navbar";
import FullScreenNav from "./components/navigation/FullScreenNav";
import NavContext from "./context/NavContext";
const App = () => {

  const pathloc=useLocation().pathname;
  useGSAP(function () {
    const tl = gsap.timeline();
    tl.from(appRef.current,{
      opacity:0,
      delay:1.2,
    })
  },[pathloc])
const appRef=useRef(null)

  return (
    <NavContext>
      <div ref={appRef} className="text-white">
        <Navbar/>
        <FullScreenNav/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
    </NavContext>
  );
};

export default App;
