import React from "react"
import { Link } from "react-router-dom"
import homeHeroImg from "../assets/home-hero.png";


export default function Home() {
    return (
        <div className="home-container"
            style={{
                background: `linear-gradient(0deg, rgba(0,0,0,0.46), rgba(0,0,0,0.46)), url(${homeHeroImg}) no-repeat center center`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "580px",
            }}
        >
            <h1>You got the travel plans. We got the travel vans.</h1>
            <p>Add adventure to your life by joining the #VANLIFE movement. Make your perfect road trip.</p>
            <Link to="/vans" className="link-button">Find your van</Link>
        </div>
    )
}
