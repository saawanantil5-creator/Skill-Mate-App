import React from "react";

const Button = ({ children, onClick, type = "button", variant = "primary", disabled }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={variant === "primary" ? "primary" : "secondary"}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
