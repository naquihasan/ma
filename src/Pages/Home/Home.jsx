import React from 'react'
import './Home.scss'
import frame from '../../assets/Frame.png'
import BannerImg from '../../assets/banner-images.png'

const Home = ({BannerHeading}) => {
  return (
    <div className='Home'>
        <div className='banner'>
            <h1>{BannerHeading}</h1>
            <img src={frame} alt=""  className='frame'/>
            <img src={BannerImg} alt=""  className='banner-img'/>  
            <p>A thoughtful way to deepen your understanding — no matter your routine.</p>
        </div>
        <div className="flex flex-col md:flex-row how-it-works">
            <div className='how-it-works-left'>
                <div className='texts'>
                    <h2>How it works</h2>
                    <p>We’ve built a simpler, faster way to match you with the right Ustaad <br /> — all streamlined to save you time and effort.</p>
                </div>

                <div className='CTA'>
                    <p>
                        Struggling to find a perfect tutor.
                    </p>
                    <button>
                        Start With 2 Free Demo
                    </button>
                </div>

            </div>
            <div className='how-it-works-right'>
                <ul>
                    <li>
                        <span></span>
                        <div>
                            <h5>Tap Any Button</h5>
                            <p>Share your number — we’ll do the rest.</p>
                        </div>
                    </li>
                    <li>
                        <span></span>
                        <div>
                            <h5>Tap Any Button</h5>
                            <p>Share your number — we’ll do the rest.</p>
                        </div>
                    </li>
                    <li>
                        <span></span>
                        <div>
                            <h5>Tap Any Button</h5>
                            <p>Share your number — we’ll do the rest.</p>
                        </div>
                    </li>
                    <li>
                        <span></span>
                        <div>
                            <h5>Tap Any Button</h5>
                            <p>Share your number — we’ll do the rest.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Home