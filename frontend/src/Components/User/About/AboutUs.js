import React from 'react'
import './AboutUs.css';

const AboutUs = () => {
    return (
        <div>
            <h1 className='about-head'>About US</h1>
            <div className='about-page'>
                <div className='about-image'>
                <img src='https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRxuJhSFhkIVyQLpAdYy43OJIgerCpmGI48QfDIcR-LygeAdfrnF2zS1-aCtAPtxrWP1G_3RqeF2rte2Qs_6B8vKXC8WKTuyLUoy0GzNc-n' alt='about'className='aboutImage' />
            </div>
            <div className='about-description'>
                <h2>From Heart</h2>
                <p>Wardrobe by Meenu began as a dream four years ago, fueled by my passion for fashion and a love for styling that started
                    six years ago as a social media influencer. My followers always appreciated my unique dressing sense, and after receiving
                    great feedback from my collaborations with various brands, I decided to create my own. I'll never forget the day I decided
                    to start my own brand. I was afraid, wondering if I had enough to make it happen. But my mom, with her unwavering belief in me,
                    said, "We don't know where we can go without trying." Those words have stayed with me and continue pushing me forward daily.
                    And that's how Wardrobe by Meenu was born—a brand built on passion and a belief in chasing dreams.</p>
                <button> Shop </button>
            </div>
            </div>
        </div>
    )
}

export default AboutUs