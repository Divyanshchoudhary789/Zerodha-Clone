import React from "react";

function Hero (){
    return(
        <div className="container">
            <div className="row p-5 m-5 text-center border-bottom">
                <h1 className="fs-3 text-muted mb-3">Zerodha Products</h1>
                <p className="fs-5">Sleek, modern, and intuitive trading platforms</p>
                <p className="mb-5">Check out our <a href="" style={{textDecoration:"none"}}>investment offerings <i class="fa-solid fa-arrow-right-long"></i></a></p>
            </div>
        </div>
    );
}

export default Hero;