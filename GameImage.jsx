import { useState } from "react";

// Shows the game picture, or nothing if there is no URL or it fails to load
function GameImage({ src, alt, className }) {
  const [failedSrc, setFailedSrc] = useState("");

  if (!src || failedSrc === src) return null;

  return (
    <img className={className} src={src} alt={alt} onError={() => setFailedSrc(src)} />
  );
}

export default GameImage;
