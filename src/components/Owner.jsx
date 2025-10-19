import React from 'react';
import { visitingCard } from '../assets';
import styles from '../style';
import ownerImage from '../assets/owner.jpeg';

const Owner = () => {
  return (
    <section id="owner" className={`${styles.paddingY} bg-white`}>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`${styles.heading2} text-textPrimary`}>
            Meet Our Owner
          </h2>
          <p className={`${styles.paragraph} max-w-[600px] mx-auto mt-5 text-textSecondary`}>
            Leading Mayur Sales Corporation with years of expertise in the FRP industry.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1">
            <div className="bg-accent p-8 rounded-lg shadow-lg">
              <h3 className="font-poppins font-semibold text-3xl text-textPrimary mb-4">
                Gulab Kotwal
              </h3>
              <h4 className="font-poppins font-medium text-xl text-primary mb-6">
                Owner & Managing Director
              </h4>
              
              <div className="space-y-4 mb-8">
                <p className="font-poppins font-normal text-[16px] text-textSecondary">
                  With extensive experience in the FRP industry, Gulab Kotwal has built Mayur Sales Corporation 
                  into a trusted name for quality raw materials and exceptional service.
                </p>
                <p className="font-poppins font-normal text-[16px] text-textSecondary">
                  His commitment to customer satisfaction and quality assurance has made the company a preferred 
                  supplier for businesses across Maharashtra and beyond.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <h5 className="font-poppins font-semibold text-[16px] text-textPrimary mb-2">Experience</h5>
                  <p className="font-poppins font-normal text-[14px] text-textSecondary">10+ Years in FRP Industry</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h5 className="font-poppins font-semibold text-[16px] text-textPrimary mb-2">Specialization</h5>
                  <p className="font-poppins font-normal text-[14px] text-textSecondary">Raw Material Supply</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h5 className="font-poppins font-semibold text-[16px] text-textPrimary mb-2">Location</h5>
                  <p className="font-poppins font-normal text-[14px] text-textSecondary">Pune, Maharashtra</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h5 className="font-poppins font-semibold text-[16px] text-textPrimary mb-2">Focus</h5>
                  <p className="font-poppins font-normal text-[14px] text-textSecondary">Customer Satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="w-80 h-96 bg-accent rounded-lg shadow-lg p-4">
                <img 
                  src={ownerImage} 
                  alt="Gulab Kotwal - Owner Mayur Sales Corporation" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-poppins font-bold text-2xl">GK</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-primary bg-opacity-5 p-8 rounded-lg">
            <h4 className="font-poppins font-semibold text-2xl text-textPrimary mb-4">
              Vision Statement
            </h4>
            <p className="font-poppins font-normal text-[16px] text-textSecondary max-w-4xl mx-auto">
              "To be the most trusted and reliable supplier of FRP raw materials, providing exceptional quality 
              products and service that help our customers achieve their manufacturing goals while maintaining 
              the highest standards of integrity and customer satisfaction."
            </p>
            <p className="font-poppins font-medium text-[16px] text-primary mt-4">
              - Gulab Kotwal, Owner
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Owner;
