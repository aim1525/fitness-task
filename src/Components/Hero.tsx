import React from "react";
import fitnessImg from "../Images/fitness.jpg";

const Hero: React.FC = () => {
  return (
    <section
      className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white relative"
      style={{
        backgroundImage: `url(${fitnessImg})`,
      }}
    >
      
      <div className="absolute inset-0 bg-black/70"></div>
      
      <div className="relative z-10 text-center px-4">
        <p className="text-orange-400 text-xl mb-2 font-semibold">
          Start Your Fitness
        </p>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Your Fitness Journey Begins
        </h1>
        <p className="text-lg mb-8">
          The body achieves that mind believes
        </p>
        <button className="bg-orange-300 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-md transition duration-300">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;
