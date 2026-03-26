import React from "react";

function Hero (){
    return(
        <div className="container">
            <div className="row text-center mt-5 mb-5">
                <h1 className="fs-3 mt-5">Charges</h1>
                <p className="fs-5 text-muted mb-5">List of all charges and taxes</p>
            </div>
            <div className="row mt-5 mb-4 p-5 mx-3">
                <div className="col-4 d-flex flex-column align-items-center ">
                    <div>
                        <img src="media/images/pricing0.svg" style={{width:"90%"}}/>
                    </div>
                    <div>
                        <h2 className="text-center">Free equity delivery</h2>
                        <p className="mt-4 text-center text-muted">All equity delivery investments (NSE, BSE),<br/> are absolutely free — ₹ 0 brokerage.</p>
                    </div>
                </div>
                <div className="col-4 d-flex flex-column align-items-center ps-3">
                    <div>
                        <img src="media/images/intradayTrades.svg" style={{width:"90%"}}/>
                    </div>
                    <div>
                        <h2 className="text-center">Intraday and F&O trades</h2>
                        <p className="mt-4 text-center text-muted">Flat ₹ 20 or 0.03% (whichever is lower) per<br/> executed order on intraday trades across<br/> equity, currency, and commodity trades. Flat<br/> ₹20 on all option trades.</p>
                    </div>
                </div>
                <div className="col-4 d-flex flex-column align-items-center ">
                    <div>
                        <img src="media/images/pricing0.svg" style={{width:"90%"}}/>
                    </div>
                    <div>
                        <h2 className="text-center">Free direct MF</h2>
                        <p className="mt-4 text-center text-muted">All direct mutual fund investments are<br/> absolutely free — ₹ 0 commissions & DP<br/> charges.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;