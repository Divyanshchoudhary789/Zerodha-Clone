import React from "react";

function Hero() {
    return(
        <div className="container p-3 mb-5">
            <div className="row text-center p-5">
                <img src="media/images/homeHero.png" alt="hero-image" className="mb-5" style={{width:"75%", margin:"0 auto"}}/>
                <h2 className="mb-4">Invest in everything</h2>
                <p className="mb-5" style={{opacity:"0.8", fontSize:"20px"}}>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className="btn fs-5 mb-5" style={{ width:"16%",fontWeight:"500" ,margin:"0 auto", backgroundColor:"#387ED1", color:"white"}}>Sign up for free</button>
            </div>
        </div>
    );
}


export default Hero;