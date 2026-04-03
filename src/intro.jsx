import React, { useEffect, useRef } from "react";
import Socials from "./socials.jsx"
import Professional from "./assets/imgsrc/professional.png"

const Intro = () => {
    const textRef = useRef(null);

    useEffect(() => {
        const words = [" Professinal Coder", "Developer"];
        let i = 0;
        let j = 0;
        let isDeleting = false;
        const speed = 50;

        function type() {
            const currentWord = words[i];

            if (isDeleting) {
                textRef.current.textContent =
                    currentWord.substring(0, j--);
            } else {
                textRef.current.textContent =
                    currentWord.substring(0, j++);
            }

            if (!isDeleting && j === currentWord.length) {
                isDeleting = true;
                setTimeout(type, 1000);
                return;
            }

            if (isDeleting && j === 0) {
                isDeleting = false;
                i = (i + 1) % words.length;
            }

            setTimeout(type, isDeleting ? 80 : speed);
        }

        type();
    }, []);

    return (
        <>
            <div className="main">

                <div className="intro">
                    <h3>Welcome to my world</h3>

                    <h1>
                        Hi, I'M Vedika Thapar <br />
                        <span>a </span>
                        <span className="typing" ref={textRef}></span>
                    </h1>
                    <p>I am a passionate developer and coder who enjoys building modern, responsive, and user-friendly web applications.


                        <br /> I love transforming ideas into functional digital experiences through clean code and
                        creative problem-solving.

                        <br />Constantly learning and exploring new technologies.</p>
                    <Socials />
                    
                    



                </div>
                <div className="cat">
                  
                </div>
            </div>
        </>
    );
};

export default Intro;