import React from 'react';
import styles from '../style';

const Products = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const products = [
    {
      name: "Resin",
      description: "High-quality polyester and epoxy resins for various FRP applications",
      features: ["Polyester Resin", "Epoxy Resin", "Vinyl Ester Resin"]
    },
    {
      name: "Hardener",
      description: "Professional-grade hardeners for optimal curing and strength",
      features: ["MEKP Hardener", "Cobalt Accelerator", "Fast Cure Options"]
    },
    {
      name: "Pigments",
      description: "Vibrant color pigments for custom FRP coloring needs",
      features: ["Color Matching", "UV Resistant", "Fade Resistant"]
    },
    {
      name: "Brushes & Tools",
      description: "Professional FRP application brushes and specialized tools",
      features: ["Application Brushes", "Rollers", "Mixing Tools"]
    },
    {
      name: "Mat & Fabric",
      description: "High-strength fiberglass mats and fabrics for reinforcement",
      features: ["Chopped Strand Mat", "Woven Roving", "Surface Tissue"]
    },
    {
      name: "Accelerator",
      description: "Cobalt accelerators for faster curing in cold conditions",
      features: ["Cold Weather Use", "Fast Curing", "Consistent Results"]
    }
  ];

  return (
    <section id="products" className={`${styles.paddingY} bg-white`}>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`${styles.heading2} text-textPrimary`}>
            Our Product Range
          </h2>
          <p className={`${styles.paragraph} max-w-[600px] mx-auto mt-5 text-textSecondary`}>
            We offer a comprehensive range of FRP raw materials to meet all your manufacturing needs. 
            Each product is carefully selected for quality and reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-accent p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 className="font-poppins font-semibold text-[20px] text-textPrimary mb-3">
                {product.name}
              </h3>
              <p className="font-poppins font-normal text-[14px] text-textSecondary mb-4">
                {product.description}
              </p>
              
              <div className="mb-6">
                <h4 className="font-poppins font-medium text-[16px] text-textPrimary mb-2">Available Types:</h4>
                <ul className="space-y-1">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-textSecondary text-[14px]">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={scrollToContact}
                  className="flex-1 py-2 px-4 font-poppins font-medium text-[14px] text-white bg-primary rounded-[8px] outline-none hover:bg-secondary transition-all duration-300"
                >
                  Contact Us
                </button>
                <button 
                  onClick={scrollToContact}
                  className="flex-1 py-2 px-4 font-poppins font-medium text-[14px] text-primary bg-transparent border border-primary rounded-[8px] outline-none hover:bg-primary hover:text-white transition-all duration-300"
                >
                  Get Price
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="font-poppins font-normal text-[16px] text-textSecondary mb-4">
            Need something specific? We can source custom materials for your unique requirements.
          </p>
          <button 
            onClick={scrollToContact}
            className="py-3 px-8 font-poppins font-medium text-[16px] text-white bg-primary rounded-[10px] outline-none hover:bg-secondary transition-all duration-300"
          >
            Contact Us for Custom Solutions
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;