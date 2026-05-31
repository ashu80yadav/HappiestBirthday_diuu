import { useEffect, useState } from "react";
import "./TypewriterText.css";

function TypewriterText({ text }) {

  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {

    let index = 0;

    const interval = setInterval(() => {

      setDisplayedText(text.slice(0, index));

      index++;

      if(index > text.length){
        clearInterval(interval);
      }

    }, 70);

    return () => clearInterval(interval);

  }, [text]);

  return (
    <h2 className="typewriter-text">
      {displayedText}
    </h2>
  );
}

export default TypewriterText;