
import React,{ useEffect, useRef } from "react";
import "./CustomCursor.css";

const CustomCursor = () => {
  const innerCursor = useRef(null);
  const outerCursor = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      let x = e.clientX;
      let y = e.clientY;

      if (outerCursor.current) {
        outerCursor.current.style.left = `${x}px`;
        outerCursor.current.style.top = `${y}px`;
      }

      if (innerCursor.current) {
        innerCursor.current.style.left = `${x}px`;
        innerCursor.current.style.top = `${y}px`;
      }
    };

    const expandCursor = () => {
      if (outerCursor.current) {
        outerCursor.current.style.width = "50px";
        outerCursor.current.style.height = "50px";
      }
    };

    const shrinkCursor = () => {
      if (outerCursor.current) {
        outerCursor.current.style.width = "25px";
        outerCursor.current.style.height = "25px";
      }
    };

    document.addEventListener("mousemove", moveCursor);

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach((btn) => {
      btn.addEventListener("mouseenter", expandCursor);
      btn.addEventListener("mouseleave", shrinkCursor);
    });

    return () => {
      document.removeEventListener("mousemove", moveCursor);

      buttons.forEach((btn) => {
        btn.removeEventListener("mouseenter", expandCursor);
        btn.removeEventListener("mouseleave", shrinkCursor);
      });
    };
  }, []);

  return (
    <>
      <div ref={innerCursor} className="inner-cursor"></div>
      <div ref={outerCursor} className="outer-cursor"></div>
    </>
  );
};

export default CustomCursor;