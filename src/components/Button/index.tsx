import { cn } from "@/lib/utils";
import Link from "next/link";
import { PropsWithChildren } from "react";

interface ButtonProps extends PropsWithChildren {
  href?: string;
  className?: string;
}

const Button = ({
  href = "/",
  children = "Sign Up",
  className,
}: ButtonProps) => {
  return (
    <Link
      href={href}
      className={cn(
        "relative font-cinzel uppercase shrink-0 font-bold text-lg leading-[122%] text-white text-shadow-green-sm py-3.25 px-8 grid place-items-center w-max",
        className,
      )}
    >
      {children}
      <span
        aria-label="primary"
        className={cn(
          "pointer-events-none absolute top-0 left-0 h-full w-full border-solid border-transparent border-24 -z-1",
        )}
        style={{
          borderImageSource: "url(/images/button-green.png)",
          borderImageSlice: "105",
          borderImageWidth: "1",
          borderImageOutset: "0",
          borderImageRepeat: "stretch",
        }}
      />
    </Link>
  );
};

export default Button;
