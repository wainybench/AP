import { useState, useEffect, useRef } from 'react';

const ScrambleText = ({ text }) => {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);
  const characters = 'MSKJFJMCHDFJABCDEFGHIJLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

  const triggerScramble = () => {
    let iteration = -3;

    // stop the last scramble in case you hover again
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(() =>
        text
          .split('')
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );

      // all the letters are back, we're done
      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
        // make sure we end on the actual word
        setDisplayText(text); 
      }

      iteration += 0.7 ; // lower this if the letters come back too fast
    }, 40); // how many ms to wait between shuffles
  };

  // stop shuffling if we leave halfway through
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <span 
      onMouseEnter={triggerScramble}
      className="font-sans font-extrabold text-black tracking-widest cursor-default inline-block" // just hover, nothing to click here
    >
      {displayText}
    </span>
  );
};

export default ScrambleText;
