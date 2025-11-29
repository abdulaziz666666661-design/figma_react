import React from 'react'
import "./Plan.scss"
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'

const Plan = () => {
    return (
        <div className="home_blok4">
            <div className="blok4_text">
                <div className="text">
                    <h1>Choose the plan that's right for you</h1>
                    <p>Join StreamVibe and select from our flexible subscription options tailored to suit your viewing preferences. Get ready for non-stop entertainment!</p>
                </div>
                <ul>
                    <li><NavLink to={"/"}>Monthly</NavLink></li>
                    <li><NavLink to={"/yearly"}>Yearly</NavLink></li>
                    
                </ul>
            </div>
            
            <div className="blok4_boxs">
            <div className="boxs_box">
                <h2>Basic Plan</h2>
                <p>Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.</p>
                <h1>9.99/month</h1>
                <div className="btn">
                    <div className="btn1">
                        <button>Start Free Trial</button>
                    </div>
                    <div className="btn2">
                        <button>Choose Plan</button>

                    </div>
                </div>
            </div>
            <div className="boxs_box">
                <h2>Basic Plan</h2>
                <p>Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.</p>
                <h1>12.99/month</h1>
                <div className="btn">
                    <div className="btn1">
                        <button>Start Free Trial</button>
                    </div>
                    <div className="btn2">
                        <button>Choose Plan</button>

                    </div>
                </div>
            </div>
            <div className="boxs_box">
                <h2>Basic Plan</h2>
                <p>Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.</p>
                <h1>14.99/month</h1>
                <div className="btn">
                    <div className="btn1">
                        <button>Start Free Trial</button>
                    </div>
                    <div className="btn2">
                        <button>Choose Plan</button>

                    </div>
                </div>
            </div>

        </div>
            
        </div>
        
    )
}

export default Plan