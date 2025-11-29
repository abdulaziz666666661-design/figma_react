import React from 'react'
import "./Footer.scss"

const Footer = () => {
    return (
        <footer>
            <div className="footer">
                <ul>
                    <h3>Home</h3>
                    <li>Categories</li>
                    <li>Devices</li>
                    <li>Pricing</li>
                    <li>FAQ</li>
                </ul>
                <ul>
                    <h3>Movies</h3>
                    <li>Gernes</li>
                    <li>Trending</li>
                    <li>New Release</li>
                    <li>Popular</li>
                </ul>
                <ul>
                    <h3>Shows</h3>
                    <li>Gernes</li>
                    <li>Trending</li>
                    <li>New Release</li>
                    <li>Popular</li>
                </ul>
                <ul>
                    <h3>Support</h3>
                    <li>Contact Us</li>
                </ul>
                <ul>
                    <h3>Subscription</h3>
                    <li>Plans</li>
                    <li>Features</li>
                </ul>
                <ul>
                    <h3>Connect With Us</h3>
                </ul>
            </div>
            <div className="footer1">
                <h5>@2023 streamvib, All Rights Reserved</h5>
                <div className="h5">
                    <h5>Terms of Use</h5>
                    <h5>Privacy Policy</h5>
                    <h5>Cookie Policy</h5>
                </div>
            </div>
        </footer>
    )
}

export default Footer