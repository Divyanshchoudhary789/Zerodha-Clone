import React from "react";

function Stats (){
    return(
        <div className="container mt-5 p-5">
            <div className="row">
                <div className="col-5 px-5 ms-3 me-5">
                    <h2 className="mb-5 ">Trust with confidence</h2>
                    <h3>Customer-first always</h3>
                    <p className="mb-3 text-muted">That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>

                    <h3>No spam or gimmicks</h3>
                    <p className="mb-3 text-muted">No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a href="" style={{textDecorationLine:"none"}}>Our philosophies.</a></p>
                
                    <h3>The Zerodha universe</h3>
                    <p className="mb-3 text-muted">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                
                    <h3>Do better with money</h3>
                    <p className="mb-3 text-muted">With initiatives like <a href="" style={{textDecorationLine: "none"}} >Nudge </a> and <a href="" style={{textDecorationLine: "none"}} >Kill Switch </a>, we don't just facilitate transactions, but actively help you do better with your money.</p>
                
                </div>
                <div className="col-6 ms-4">
                    <img src="media/images/ecosystem.png" alt="" style={{width:"98%"}}/>
                    <div className="row p-4 mx-5 mb-5">
                        <a className="col-6" style={{textDecorationLine:"none"}} href="">Explore our products <i class="fa-solid fa-arrow-right-long"></i></a>
                        <a className="col-6" style={{textDecorationLine:"none"}}  href="">Try Kite demo <i class="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Stats;