import React from 'react';
import { shield, star } from '../assets';
import styles from '../style';

const About = () => {
  return (
    <section id="about" className={`${styles.paddingY} bg-accent`}>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1">
            <h2 className={`${styles.heading2} text-textPrimary`}>
              About Mayur Sales Corporation
            </h2>
            <p className={`${styles.paragraph} max-w-[600px] mt-5 text-textSecondary`}>
              With years of experience in the FRP industry, Mayur Sales Corporation has established itself as a reliable partner for businesses requiring high-quality fibre reinforced plastic raw materials. We understand the critical importance of quality materials in manufacturing processes.
            </p>
            <p className={`${styles.paragraph} max-w-[600px] mt-5 text-textSecondary`}>
              Our mission is to provide our customers with the finest FRP materials, ensuring their projects meet the highest standards of quality and durability. We source our products from trusted manufacturers and maintain strict quality control measures.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start gap-6 mt-8">
              <div className="flex items-center">
                <img src={shield} alt="Quality Assurance" className="w-[42px] h-[42px] mr-4" />
                <div>
                  <h4 className="font-poppins font-semibold text-[18px] text-textPrimary">Quality Assured</h4>
                  <p className="font-poppins font-normal text-[14px] text-textSecondary">Every product meets industry standards</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <img src={star} alt="Customer Satisfaction" className="w-[42px] h-[42px] mr-4" />
                <div>
                  <h4 className="font-poppins font-semibold text-[18px] text-textPrimary">Customer Satisfaction</h4>
                  <p className="font-poppins font-normal text-[14px] text-textSecondary">Dedicated to exceeding expectations</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex justify-center items-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
              <h3 className="font-poppins font-semibold text-[24px] text-textPrimary mb-4">Our Expertise</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span className="text-textSecondary">Resin & Hardener Solutions</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span className="text-textSecondary">Pigments & Colorants</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span className="text-textSecondary">FRP Tools & Accessories</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span className="text-textSecondary">Technical Support</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span className="text-textSecondary">Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;