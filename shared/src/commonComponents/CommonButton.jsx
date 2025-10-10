import React from 'react';

const CommonButton = ({
  label,
  onClick,
  type = 'button',
  bgColor = '',
  textColor = '',
  fontSize = '14px',
  border = 'none',
  width,
  height,
  px,
  py,
  className = '',
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        fontSize,
        border,
        width,
        height,
        paddingLeft: px,
        paddingRight: px,
        paddingTop: py,
        paddingBottom: py,
      }}
      className={`
        ${bgColor} ${textColor}
        rounded font-figtree font-semibold 
        transform transition-transform duration-300 cursor-pointer
        ${className}
      `}


      
    >
      {label}
    </button>
  );
};

export default CommonButton;
