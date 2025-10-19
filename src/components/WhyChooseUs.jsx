import React from 'react';
import { shield, star, send } from '../assets';
import styles from '../style';

const WhyChooseUs = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    {
      icon: shield,
      title: "Quality Assurance",
      description: "Every product undergoes strict quality control to ensure it meets industry standards and your specifications."
    },
    {
      icon: star,
      title: "Reliable Sourcing",
      description: "We partner with trusted manufacturers to provide consistent, high-quality materials for your projects."
    },
    {
      icon: send,
      title: "Fast Delivery",
      description: "Quick turnaround times with efficient logistics to keep your projects on schedule."
    }
  ];

  return (
    <section id="why-choose-us" className={`${styles.paddingY} bg-accent`}>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`${styles.heading2} text-textPrimary`}>
            Why Choose Mayur Sales Corporation?
          </h2>
          <p className={`${styles.paragraph} max-w-[600px] mx-auto mt-5 text-textSecondary`}>
            We are committed to providing exceptional service and quality products that help your business succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
                <div className="flex justify-center mb-4">
                  <div className="w-[80px] h-[80px] bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                    <img src={feature.icon} alt={feature.title} className="w-[40px] h-[40px]" />
                  </div>
                </div>
                <h3 className="font-poppins font-semibold text-[20px] text-textPrimary mb-3">
                  {feature.title}
                </h3>
                <p className="font-poppins font-normal text-[14px] text-textSecondary">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white p-8 rounded-lg shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-poppins font-semibold text-[24px] text-textPrimary mb-4">
                Our Commitment to Excellence
              </h3>
              <p className="font-poppins font-normal text-[16px] text-textSecondary mb-4">
                At Mayur Sales Corporation, we understand that your success depends on the quality of materials you use. 
                That's why we go the extra mile to ensure every product meets our high standards.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-textSecondary">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Industry-certified suppliers
                </li>
                <li className="flex items-center text-textSecondary">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Technical support and guidance
                </li>
                <li className="flex items-center text-textSecondary">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Competitive pricing
                </li>
                <li className="flex items-center text-textSecondary">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Flexible payment terms
                </li>
              </ul>
            </div>
            <div className="bg-primary bg-opacity-5 p-6 rounded-lg">
              <h4 className="font-poppins font-semibold text-[20px] text-textPrimary mb-4">
                Ready to Get Started?
              </h4>
              <p className="font-poppins font-normal text-[14px] text-textSecondary mb-4">
                Contact us today for a quote or to discuss your specific requirements. 
                Our team is ready to help you find the right materials for your project.
              </p>
              <button 
                onClick={scrollToContact}
                className="w-full py-3 px-6 font-poppins font-medium text-[16px] text-white bg-primary rounded-[8px] outline-none hover:bg-secondary transition-all duration-300"
              >
                Contact Us Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;