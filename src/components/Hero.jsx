import React from 'react';
import { logo, visitingCard } from '../assets';
import styles from '../style';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className={`flex flex-col lg:flex-row ${styles.paddingY}`}>
      <div className={`flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8`}>
        <div className="flex flex-row justify-between items-center w-full mb-4">
          <h1 className="flex-1 font-poppins font-semibold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-textPrimary leading-tight">
            Mayur Sales
            <br className="sm:block hidden" />
            <span className="text-primary"> Corporation</span>
          </h1>
        </div>

        <h2 className="font-poppins font-semibold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-textPrimary leading-tight w-full mb-6">
          Your Trusted Source for FRP Raw Materials
        </h2>
        
        <p className={`${styles.paragraph} max-w-[600px] mb-8 text-textSecondary`}>
          We provide high-quality Fibre Reinforced Plastic (FRP) raw materials including resin, hardener, cobalt, pigments, brushes, mat, accelerator, and other essential materials for your industrial needs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => scrollToSection('contact')}
            className="py-4 px-8 font-poppins font-medium text-lg text-white bg-primary rounded-lg hover:bg-secondary transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Contact Us
          </button>
          <button 
            onClick={() => scrollToSection('products')}
            className="py-4 px-8 font-poppins font-medium text-lg text-primary bg-transparent border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-300"
          >
            View Products
          </button>
        </div>
      </div>

      <div className={`flex-1 flex justify-center items-center lg:my-0 my-8 relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8`}>
        <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl relative z-[5] rounded-lg shadow-2xl bg-white overflow-hidden">
          <img src={visitingCard} alt="Mayur Sales Corporation Visiting Card" className="w-full h-auto object-cover" />
        </div>
        
        {/* Background gradient */}
        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full bottom-40 white__gradient" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
      </div>
    </section>
  );
};

export default Hero;