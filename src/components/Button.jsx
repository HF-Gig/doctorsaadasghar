import React from 'react';

const Button = ({ children, href, className = "", style = {}, onClick, variant = "primary" }) => {
  const baseClasses = "btn rounded-full px-6 transition-all duration-300";
  
  const variants = {
    primary: "bg-[#80ced7] hover:bg-white hover:text-[#80ced7] text-white border-[#80ced7] hover:border-[#80ced7]",
    outline: "btn-outline text-gray-700 border-gray-300 hover:bg-white hover:border-[#80ced7] hover:text-[#80ced7]"
  };

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses} style={style} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} style={style} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
