import React, { useRef } from 'react';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);

const ajc_colors = ["bg-[#1A222C]", "bg-[#24303E]", "bg-[#38BDF8]", "bg-[#1A222C]", "bg-[#94A3B8]", "bg-[#1A222C]", "bg-[#24303E]", "bg-[#38BDF8]", "bg-[#1A222C]", "bg-[#94A3B8]", "bg-[#1A222C]"];

// const cards = [ { bg: "bg-[#1A222C]", img: "/images/card1.png" }, { bg: "bg-[#24303E]", img: "/images/card2.png" }, { bg: "bg-[#38BDF8]", img: "/images/card3.png" }];

const gallerySection = () => {

    const scrollRef = useRef(null);
    const triggerRef = useRef(null);
    const revealTextRef = useRef(null);
    const finalTextRef = useRef(null);

    //For the whole field horizontal
    useGSAP(() => {
        const trackmain = gsap.to(triggerRef.current, {
            x: "-350vw",
            ease: "none",
            scrollTrigger: {
                trigger: scrollRef.current,
                pin: true,
                ease: 1,
                scrub: true,
                markers: "true",
                start: "top top",
                end: "+=5000",
                anticipatePin: 1,
                fastScrollEnd: true,
                invalidateOnRefresh: true,
            }

        });

        const elements = gsap.utils.toArray(".cont-box");

        //boxes
        elements.forEach((box) => {
            // Define the scattered state for both entry and exit
            const scatterRot = gsap.utils.random(-35, 35);
            const scatterY = gsap.utils.random(-50, 50);
            const scatterX = gsap.utils.random(-50, 50);

            // Set the initial scattered state before it enters the viewport
            gsap.set(box, {
                rotation: scatterRot,
                y: scatterY,
                x: scatterX,
                scale: 0.8,
                opacity: 0.4
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: box,
                    containerAnimation: trackmain,
                    // markers: true, // You can uncomment this if you need to debug the trigger zones again
                    start: "left right", // Starts when left edge of box hits right edge of screen
                    end: "right left",   // Ends when right edge of box hits left edge of screen
                    scrub: 1,
                }
            });

            // First half of scroll: Animate from scattered -> perfect center focus
            tl.to(box, {
                rotation: 0,
                y: 0,
                x: 0,
                scale: 1.05,
                opacity: 1,
                ease: "power2.out",
                duration: 0.45
            })
                // Hold it perfectly still in the center for a bit so it's readable
                .to(box, {
                    rotation: 0,
                    y: 0,
                    x: 0,
                    scale: 1.05,
                    opacity: 1,
                    duration: 0.1
                })
                // Second half of scroll: Animate from perfect center focus -> scattered away
                .to(box, {
                    rotation: scatterRot,
                    y: scatterY,
                    x: scatterX,
                    scale: 0.8,
                    opacity: 0.4,
                    ease: "power2.in",
                    duration: 0.45
                });
        });

        //text
        // gsap.fromTo(
        //     revealTextRef.current, {
        //         opacity: 0,

        //     },
        //     {
        //         opacity: 1,
        //         ease: "power2.out",
        //         scrollTrigger: {
        //             trigger: scrollRef.current,
        //             // containerAnimation: trackmain,
        //             markers: "true",
        //             start: "60% center",
        //             end: "90% center",
        //             // start: "top -3000px", 
        //             // end: "top -4500px",
        //             scrub: true,
        //         }
        //     }
        // );
        // --- FINAL AERO JC REVEAL (FADE IN) & BACKGROUND TEXT FADE OUT ---
        ScrollTrigger.create({
            trigger: scrollRef.current,
            start: "top top",
            end: "+=5000",
            scrub: true,
            onUpdate: (self) => {
                // progress goes 0 → 1 over the full 5000px
                // remap the last 20% (progress 0.8 → 1.0) to opacity 0 → 1
                const progress = gsap.utils.clamp(0, 1, (self.progress - 0.8) / 0.2);

                // Fade in the "Aero JC" text from below
                gsap.set(finalTextRef.current, {
                    opacity: progress,
                    y: 150 * (1 - progress) // Starts 150px below, smoothly moves up to 0
                });

                // Fade out the giant background text (starts at 0.15 opacity)
                gsap.set(revealTextRef.current, {
                    opacity: 0.15 * (1 - progress)
                });
            }
        });

        // --- NEW GIANT PARALLAX BACKGROUND TEXT ---
        gsap.to(revealTextRef.current, {
            x: "-150vw", // Moves slower than the cards (-350vw) to create deep parallax
            ease: "none",
            scrollTrigger: {
                trigger: scrollRef.current,
                start: "top top",
                end: "+=5000",
                scrub: true,
            }
        });


    }, { scope: scrollRef })




    return (
        //Hori scroll wrapper
        <div ref={scrollRef} className='relative h-screen w-full overflow-visible bg-grey-100'>



            <div ref={triggerRef} className='relative h-full flex z-10 items-center pointer-events-none' style={{ width: "450vw", paddingLeft: "100vw" }}>
                {ajc_colors.map(
                    (color, index) => (
                        <div key={index} className={`cont-box w-80 h-[28rem] mx-10 shrink-0 rounded-sm shadow-[-20px_30px_40px_rgba(0,0,0,0.4)] bg-[#F5F5F3] p-4 pb-16 flex flex-col relative`}>

                            {/* Inner Image Container */}
                            <div className="w-full h-full relative overflow-hidden bg-gray-300">
                                <img src={`gal${(index % 6) + 1}.avif`} alt="Aero JC Archive" className="absolute inset-0 w-full h-full object-cover sepia-[.30] contrast-125" />
                                {/* Vintage vignette shadow overlay */}
                                <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] pointer-events-none" />
                            </div>

                            {/* Polaroid Bottom Text */}
                            <div className="absolute bottom-4 left-6 right-6 flex justify-between items-center opacity-90 border-t-2 border-gray-300/50 pt-2 mt-2">
                                <span className="font-handwriting text-2xl text-gray-800 font-semibold tracking-wide">Img {index + 1}</span>
                            </div>

                        </div>
                    )
                )}
            </div>

            {/* FINAL AERO JC REVEAL TEXT */}
            <div ref={finalTextRef} className='absolute inset-0 flex flex-col items-center justify-center z-0' style={{ opacity: 0, transform: 'translateY(150px)' }}>
                <h2 className='text-[12vw] font-black text-black leading-none text-center uppercase italic' >Aero <br /> JC</h2>
            </div>

            {/* NEW PARALLAX TEXT BACKGROUND */}
            <div ref={revealTextRef} className='absolute top-0 bottom-0 left-0 flex items-center z-0 pointer-events-none whitespace-nowrap pl-[10vw]' style={{ opacity: 0.15 }}>
                {/* We use stroke text for that blueprint / tech outline look */}
                <h2
                    className='text-[20vw] font-display text-transparent uppercase leading-none'
                    style={{ WebkitTextStroke: "2px black" }}
                >
                    DESIGN•BUILD•FLY
                </h2>
            </div>

        </div>
    )
}

export default gallerySection
