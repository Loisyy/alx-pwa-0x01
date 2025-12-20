import React from "react";

export interface ButtonProps {
  title: string;
  action?: () => void;
  type?: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = ({
  title,
  action,
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={action}
      className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
    >
      {title}
    </button>
  );
};

export default Button;
