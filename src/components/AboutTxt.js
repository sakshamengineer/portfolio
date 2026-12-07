import React from 'react'
import {Link} from "react-router-dom";

export default function AboutTxt() {
    return (
        <div className='about-body'>
            <h1>About Me</h1>
            <div className='About-container'>
                <div className='about-para'>
                    <p className='AboutAnimate'>
I'm Saksham Gupta, a B.Tech student specializing in Artificial Intelligence and Machine Learning at Dr. Akhilesh Das Gupta Institute of Professional Studies.

My journey in AI/ML revolves around understanding how intelligent systems work and turning that knowledge into practical applications. I've worked on projects involving Machine Learning, Deep Learning, Computer Vision, and IoT, using Python, PyTorch, TensorFlow, OpenCV, and other tools to bring ideas to life.

I'm currently strengthening my expertise in neural networks and deep learning while exploring Vision-Language Models (VLMs), Generative AI, and AI application development. I enjoy experimenting with models, solving technical challenges, and building projects that combine research with real-world applications.

**My goal:** To grow into an AI/ML Engineer who builds efficient, reliable, and impactful intelligent systems.
                    </p>
                    <div style={{display:'flex',gap:'10%'}}>
                    <Link className='Aboutbtn' to="/skills"><button> Skills</button></Link>
                    <Link className='Aboutbtn' to="/Projects"><button> Projects</button></Link>
                    </div>
                </div>
                <div className='clg-img'>
                    <img className='about-img' src="https://image-static.collegedunia.com/public/college_data/images/appImage/1557467406a3.jpg?h=260&w=360&mode=crop" alt="img1" />
                    <img className='about-img' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTAE5HnisbVhrEGl5qhVRnQa3gAH4fDf27xg&s" alt="img2" />
                </div>
            </div>
        </div>
    )
}
