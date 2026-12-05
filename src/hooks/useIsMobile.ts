import { useEffect, useState } from "react";

const QUERY = "(max-width: 768px)";

// Read the media query synchronously so the first render already uses the
// right layout (avoids mounting heavy desktop-only 3D on phones).
const getMatch = () =>
  typeof window !== "undefined" && window.matchMedia(QUERY).matches;

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(getMatch);

  useEffect(() => {
    const mediaQuery = window.matchMedia(QUERY);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  return isMobile;
};

export default useIsMobile;
