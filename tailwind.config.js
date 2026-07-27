import { useEffect, useState } from "react";

const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth <= 480);
  };

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);


