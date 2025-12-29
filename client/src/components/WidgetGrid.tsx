import { ReactNode } from "react";
import { motion } from "framer-motion";

export function WidgetGrid({ children }: { children: ReactNode }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 20 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6"
    >
      {/* Map children to wrap in motion.div if they are an array, 
          but usually children is opaque. Better to let parent handle animation or just animate the grid appearance.
          For simplicity here we just animate the container. */}
      {children}
    </motion.div>
  );
}
