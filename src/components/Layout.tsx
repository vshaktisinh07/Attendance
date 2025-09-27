import { motion } from "framer-motion";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  showBackground?: boolean;
}

export default function Layout({ children, title, showBackground = true }: LayoutProps) {
  return (
    <div className={`min-h-screen ${showBackground ? 'gradient-card' : 'bg-background'}`}>
      {title && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="pt-8 pb-4 text-center"
        >
          <h1 className="text-4xl font-bold text-gradient">{title}</h1>
        </motion.div>
      )}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}