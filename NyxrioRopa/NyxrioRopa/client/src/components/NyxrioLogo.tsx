import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logoImage from "@assets/NyxrioLogo_1756547856558.png";

interface NyxrioLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  animate?: boolean;
  className?: string;
}

export default function NyxrioLogo({ size = "md", animate = false, className = "" }: NyxrioLogoProps) {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-16 h-16",
    xl: "w-32 h-32"
  };

  useEffect(() => {
    if (animate) {
      setShouldAnimate(true);
      const timer = setTimeout(() => {
        setShouldAnimate(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [animate]);

  const logoVariants = {
    initial: {
      rotate: 0,
      scale: 0.8,
      opacity: 0,
      filter: "drop-shadow(0 0 20px hsl(262 83% 58%))",
    },
    animate: {
      rotate: 360,
      scale: [0.8, 1.1, 1],
      opacity: [0, 0.8, 1],
      filter: [
        "drop-shadow(0 0 20px hsl(262 83% 58%))",
        "drop-shadow(0 0 30px hsl(262 83% 58%)) drop-shadow(0 0 50px hsl(262 83% 65%))",
        "drop-shadow(0 0 15px hsl(262 83% 58%))"
      ],
      transition: {
        duration: 2,
        ease: "easeInOut",
      },
    },
    glow: {
      filter: [
        "drop-shadow(0 0 15px hsl(262 83% 58%))",
        "drop-shadow(0 0 25px hsl(262 83% 58%)) drop-shadow(0 0 35px hsl(262 83% 65%))",
        "drop-shadow(0 0 15px hsl(262 83% 58%))"
      ],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.img
      src={logoImage}
      alt="Nyxrio Logo"
      className={`${sizeClasses[size]} ${className} object-contain`}
      variants={logoVariants}
      initial="initial"
      animate={shouldAnimate ? "animate" : "glow"}
      data-testid="logo-nyxrio"
    />
  );
}
