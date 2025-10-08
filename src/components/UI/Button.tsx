import type { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "gok" | "kyzyl";
}

type ButtonCommonProps = ButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;

// const buttonStyles = {
//   gok: "bg-[blue]",
//   kyzyl: "bg-[red]",
// };

function Button(props: ButtonCommonProps) {
  const { children, variant = "gok", ...rest } = props;

  let buttonStyles = null;

  if (variant === "gok") {
    buttonStyles =
      "bg-[blue] hover:bg-blue-300 disabled:bg-blue-100 disabled:cursor-not-allowed";
  }
  if (variant === "kyzyl") {
    buttonStyles =
      "bg-[red] hover:bg-red-300 disabled:bg-red-100 disabled:cursor-not-allowed";
  }

  return (
    <button
      className={twMerge(
        "border rounded-2xl p-3 cursor-pointer mr-2 ml-2 text-teal-50",
        buttonStyles
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
