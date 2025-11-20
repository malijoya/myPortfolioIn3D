import React, {useRef} from 'react'
import {useGSAP} from "@gsap/react";
import { gsap } from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger'


gsap.registerPlugin(ScrollTrigger)

const ShowcaseSection = () => {
    const sectionRef = useRef(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);

    useGSAP(() => {
        const projects = [project1Ref.current, project2Ref.current, project3Ref.current];

        projects.forEach((card, index) => {
            gsap.fromTo(
                card,
                {
                    y:50, opacity: 0,},
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom-=100',
                    }
                }
            )
        })

        gsap.fromTo(sectionRef.current,
            { opacity: 0},
            {opacity: 1, duration: 1.5});
    }, []);

    return (
        <section id="work" ref={sectionRef} className="app-showcase">
            <div className="w-full">
                <div className="showcaselayout">
                    {/*LEFT*/}
                    <div className="first-project-wrapper" ref={project1Ref}>
                        <div className="image-wrapper">
                            <a
                                href="https://puter.com/app/aj-ai-resume-analyzer-1"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Open AI-driven Resume Analyzer project"
                                className="block h-full"
                            >
                                <img className="rounded-2xl" src="/images/project1.png" alt="Ride" />
                            </a>
                        </div>
                        <div className="text-content">
                            <h2>Effortless Recruiting with an AI-Driven Resume Analyzer Built Using React and Puter.js</h2>
                            <p className="text-white-50 md:text-xl">
                                AI-powered Resume Analyzer with React, React Router, and Puter.js! </p>
                        </div>
                    </div>
                    {/*RIGHT*/}
                    <div className="project-list-wrapper overflow-hidden">
                        <div className="project flex flex-col items-center text-center" ref={project2Ref}>
                            <div className="image-wrapper bg-[#FFEFDB">
                                <img src="/images/project2.png" alt="Library Management Platform" />
                            </div>
                            <h2 className="padding-x w-full">Library Management Platform</h2>
                        </div>

                        <div className="project flex flex-col items-center text-center" ref={project3Ref}>
                            <div className="image-wrapper bg-[#FFE7EB">
                                <img src="/images/project3.png" alt="YC Directory" />
                            </div>
                            <h2 className="padding-x w-full">YC Directory - A Startup Showcase App</h2>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
export default ShowcaseSection
