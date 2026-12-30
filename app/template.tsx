"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

let navigated = false;

/** A short fade between pages. The first load is served fully visible. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [fade] = useState(() => navigated);
  useEffect(() => { navigated = true; }, []);
  return (
    <motion.div initial={fade && !reduce ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  );
}
