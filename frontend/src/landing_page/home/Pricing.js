import React from "react";

function Pricing (){
    return(
        <div className="container p-5">
            <h2 className="mb-5 ps-5">Unbeatable pricing</h2>
            <div className="row ps-5">
                <div className="col-5 ">
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <p className="mb-5" ><a href="" style={{textDecoration: "none", fontSize:"16px"}}>See Pricing <i class="fa-solid fa-arrow-right-long"></i></a></p>
                </div>
                <div className="col-6 mx-5">
                    <div className="row">
                        <div className="col-4 d-flex" style={{alignItems:"flex-end"}}>
                            <img src="media/images/pricing0.svg" alt="zero-pricing-image" style={{width:"60%"}}/>
                            <p  style={{fontSize:"10px"}}>Free account opening</p>
                        </div>
                        <div className="col-4 d-flex" style={{alignItems:"flex-end"}}>
                            <img src="media/images/pricing0.svg" alt="zero-pricing-image" style={{width:"60%"}}/>
                            <p className="" style={{fontSize:"10px"}}>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className="col-4 d-flex" style={{alignItems:"flex-end"}}>
                            <img src="media/images/other-trades.svg" alt="twenty-pricing-image" style={{width:"60%"}}/>
                            <p  style={{fontSize:"10px"}}> Intraday and <br/>F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;