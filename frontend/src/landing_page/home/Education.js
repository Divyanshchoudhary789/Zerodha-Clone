import React from "react";


function Education (){
    return(
        <div className="container mt-5 p-3">
            <div className="row">
                <div className="col-6 p-2">
                    <img className="mb-5" src="media/images/education.svg" alt="education-image" />
                </div>
                <div className="col-5">
                    <h2 className="mb-4">Free and open market education</h2>
                    <p className="mb-3">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                
                    <p className="mb-5"><a href="" style={{textDecoration:"none"}}>Varsity <i class="fa-solid fa-arrow-right-long"></i></a></p>

                    <p className="mb-3">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>

                     <p className="mb-5"><a href="" style={{textDecoration:"none"}}>TradingQ&A  <i class="fa-solid fa-arrow-right-long"></i></a></p>
                </div>
            </div>
        </div>
    );
}

export default Education;