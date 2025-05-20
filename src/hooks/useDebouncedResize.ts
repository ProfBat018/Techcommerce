// hooks/useDebouncedResize.ts
import { useEffect } from "react";

export const useDebouncedResize = (callback: () => void, delay = 150) => {
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(callback, delay);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [callback, delay]);
};
