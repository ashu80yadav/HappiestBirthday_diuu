import { useEffect, useState } from "react";

function TypewriterReason({ text, speed = 40 }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, index + 1));
      index++;

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <p className="reason-text">
      {displayedText}
      <span className="cursor">|</span>
    </p>
  );
}

export default TypewriterReason;