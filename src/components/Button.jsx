import React from 'react'

const Button = ({text, className, id, onClick}) => {
    const handleClick = (e) => {
        // If custom onClick is provided, use it
        if (onClick) {
            e.preventDefault();
            onClick();
            return;
        }

        // Default behavior: smooth scroll
        e.preventDefault();
        const target = document.getElementById('counter');
        if (target && id){
            const offset = window.innerHeight * 0.15;

            const top= offset.getBoundingClientRect().top + window.screenY - offset;
            window.scrollTo({top, behavior: 'smooth'});
        }
    }

    return (
        <a
            onClick={handleClick}
             // cta stands for call to action
            className={`${className ?? ''} cta-wrapper`}>
            <div className="cta-button group">
                <div className="bg-circle"/>
                <p className="text">{text}</p>
                <div className="arrow-wrapper">
                    <img src="/images/arrow-down.svg" alt="Arrow" />
                </div>
            </div>
        </a>
    )
}
export default Button
