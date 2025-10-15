// import React, { useEffect } from "react";
// import heroImage from "../assets/profileimage/profile1.jpg";
// import { FaArrowRightLong } from "react-icons/fa6";
// import { Link } from "react-scroll";
// import Typed from "typed.js";

// const Home = () => {
//   useEffect(() => {
//     // Initialize Typed instance
//     const typed = new Typed(".typing-text", {
//       strings: ["Full Stack", "Front-end", "Backend"],
//       loop: true,
//       typeSpeed: 150, // Adjust the speed as needed
//       backSpeed: 75, // Adjust the speed as needed
//       backDelay: 2000, // Delay before backspacing
//     });

//     // Cleanup function
//     return () => {
//       typed.destroy();
//     };
//   }, []);

//   return (
//     <div
//       name="home"
//       className="h-screen w-full bg-gradient-to-b from-black via-black to-gray-800 text-white"
//     >
//       <div className="max-w-screen-lg mx-auto h-full flex items-center justify-center px-4 flex-col md:flex-row">
//         <div className="flex flex-col justify-center h-full md:w-3/4 md:pr-8">
//           <h2 className="text-4xl sm:text-7xl font-bold">
//             I'm a <span className="typing-text text-blue-300"></span>{" "}
//             <p className="py-3">Developer</p>
//           </h2>
//           <div className="text-gray-300 max-w-md">
//             <p>
//             Welcome to Our MERN Stack Shindig! 🎉
//             </p>

//             <div>
//               <Link
//                 to="portfolio"
//                 smooth
//                 duration={500}
//                 className=" cursor-pointer group w-fit px-6 py-3 my-2 rounded-md flex items-center bg-gradient-to-r from-cyan-500 to-blue-500 gap-4 text-white hover:scale-105 duration-300"
//               >
//                 Portfolio
//                 <span className="group-hover:rotate-90 duration-300">
//                   <FaArrowRightLong />
//                 </span>
//               </Link>
//             </div>
//           </div>
//         </div>
//         <div className="md:w-1/4 md:flex md:items-center md:justify-center md:pl-8">
//           <img src={heroImage} alt="" className="rounded-2xl w-48 md:w-full " />
//         </div>
//       </div>  
//     </div>
//   );
// };

// export default Home;

// import React, { useEffect } from "react";
// import heroImage from "../assets/profileimage/profile1.jpg";
// import { FaArrowRightLong } from "react-icons/fa6";
// import { Link } from "react-scroll";
// import Typed from "typed.js";

// const Home = () => {
//   useEffect(() => {
//     // Initialize Typed instance
//     const typed = new Typed(".typing-text", {
//       strings: ["Full Stack", "Front-end", "Backend"],
//       loop: true,
//       typeSpeed: 150,
//       backSpeed: 75,
//       backDelay: 2000,
//     });

//     return () => {
//       typed.destroy();
//     };
//   }, []);

//   return (
//     <div
//       name="home"
//       className="h-screen w-full bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white"
//     >
//       <div className="max-w-screen-lg mx-auto h-full flex flex-col md:flex-row items-center justify-center px-4 gap-8">
//         {/* Text Section */}
//         <div className="flex flex-col justify-center h-full md:w-3/5">
//           <h2 className="text-4xl sm:text-6xl font-bold">
//             I'm a <span className="typing-text text-blue-400"></span>{" "}
//             <p className="py-3">Developer</p>
//           </h2>
//           <p className="text-gray-300 max-w-md mt-4">
//             Welcome to Our MERN Stack Shindig! 🎉
//           </p>

//           <div className="mt-6">
//             <Link
//               to="portfolio"
//               smooth
//               duration={500}
//               className="cursor-pointer group inline-flex items-center px-6 py-3 rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold gap-3 hover:scale-105 hover:shadow-xl transition-all duration-300"
//             >
//               Portfolio
//               <span className="group-hover:rotate-90 transition-transform duration-300">
//                 <FaArrowRightLong />
//               </span>
//             </Link>
//           </div>
//         </div>

//         {/* Image Section */}
//         <div className="md:w-2/5 flex justify-center items-center">
          
//           <div className="relative group">
//             <img
//               src={heroImage}
//               alt="Profile"
//               className="rounded-3xl w-64 md:w-80 lg:w-96 shadow-2xl border-4 border-blue-500 object-cover transform group-hover:scale-105 transition-all duration-500"
//             />
//             {/* Optional glow effect */}
//             <div className="absolute inset-0 rounded-3xl bg-blue-500 opacity-10 blur-2xl pointer-events-none"></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;


import React, { useEffect, useState } from "react";
import heroImage from "../assets/profileimage/profile1.jpg";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-scroll";
import Typed from "typed.js";

const Home = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const typed = new Typed(".typing-text", {
      strings: ["Full Stack", "Front-end", "Backend"],
      loop: true,
      typeSpeed: 150,
      backSpeed: 75,
      backDelay: 2000,
    });

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    return () => {
      typed.destroy();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const translateY = Math.min(scrollY / 5, 50);
  const opacity = Math.max(0.4, 1 - scrollY / 300);

  return (
    
    <section
      name="home"
      className="relative min-h-screen w-full text-white overflow-hidden flex items-center justify-center"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-blue-900 animate-gradient-x"></div>

      <div className="max-w-screen-lg mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6 py-10 z-10">
        {/* Text Section */}
        <div
          className="flex flex-col justify-center text-center md:text-left md:w-3/5 transition-all duration-500"
          style={{ opacity }}
        >
          <h1 className="text-4xl sm:text-6xl font-bold leading-tight">
            I'm a{" "}
            <span className="typing-text text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"></span>{" "}
            <p className="py-3">Developer</p>
          </h1>
          <p className="text-gray-300 max-w-md mt-4 mx-auto md:mx-0 text-base sm:text-lg leading-relaxed">
            Crafting seamless web experiences with creativity and code. 🚀
          </p>

          <div className="mt-6 flex justify-center md:justify-start">
            <Link
              to="portfolio"
              smooth
              duration={500}
              className="cursor-pointer group inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold gap-3 shadow-lg hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300"
            >
              View Portfolio
              <span className="group-hover:rotate-90 transition-transform duration-300">
                <FaArrowRightLong />
              </span>
            </Link>
          </div>
        </div>

        {/* Image Section */}
        <div
          className="w-full md:w-2/5 flex justify-center items-center mt-10 md:mt-0"
          style={{
            transform: `translateY(${translateY}px)`,
            opacity,
            transition: "transform 0.3s ease-out, opacity 0.3s ease-out",
          }}
        >
          <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-3 shadow-2xl border border-white/10 hover:scale-105 transition-transform duration-500">
            <img
              src={heroImage}
              alt="Profile"
              className="rounded-2xl w-52 sm:w-60 md:w-72 lg:w-80 object-cover shadow-lg"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;



