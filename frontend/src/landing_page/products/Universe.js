import React from "react";

function Universe() {
    return (
        <div className="container text-muted text-center mb-5">
            <h5 className=" mb-5">Want to know more about our technology stack? Check out the <a href="" style={{ textDecoration: "none", color: "#387ed1" }}> Zerodha.tech</a> blog.</h5>
            <h4 className="mt-5">The Zerodha Universe</h4>
            <h6 className="mt-3 mb-5">Extend your trading and investment experience even further with our partner platforms</h6>
            <div className="row px-5 mx-5 d-flex justify-content-center mb-5 ">
                <div className="col-3  d-flex flex-column justify-content-between align-items-center mx-3 mt-4">
                    <div className="p-2">
                        <img src="media/images/zerodhaFundhouse.png" style={{ width: "80%" }} />
                        <p style={{ fontSize: "12px" }} className="mt-3">Our asset management venture<br /> that is creating simple and transparent index<br />funds to help you save for your goals.</p>
                    </div>
                    <div className="p-2">
                        <img src="media/images/streakLogo.png" style={{ width: "80%" }} />
                        <p style={{ fontSize: "12px" }} className="mt-3">Systematic trading platform <br />that allows you to create and backtest<br /> strategies without coding.</p>
                    </div>
                </div>
                <div className="col-3  d-flex flex-column justify-content-between align-items-center mx-5 mt-4">
                    <div className="p-2">
                        <img src="media/images/sensibullLogo.svg" style={{ width: "80%" }} />
                        <p style={{ fontSize: "12px" }} className="mt-3">Our asset management venture<br /> that is creating simple and transparent index <br />funds to help you save for your goals.</p>
                    </div>
                    <div className="p-2">
                        <img src="media/images/smallcaseLogo.png" style={{ width: "95%" }} />
                        <p style={{ fontSize: "12px" }} className="mt-3">Systematic trading platform <br />that allows you to create and backtest<br /> strategies without coding.</p>
                    </div>
                </div>
                <div className="col-3  d-flex flex-column justify-content-between align-items-center mx-3 mt-3">
                    <div className="p-2">
                        <img src="media/images/tijori.svg" style={{ width: "80%" }} />
                        <p style={{ fontSize: "12px" }} className="mt-1">Our asset management venture<br /> that is creating simple and transparent index <br />funds to help you save for your goals.</p>
                    </div>
                    <div className="p-2">
                        <img src="media/images/dittoLogo.png" style={{ width: "70%" }} />
                        <p style={{ fontSize: "12px" }} className="mt-3">Systematic trading platform <br />that allows you to create and backtest<br /> strategies without coding.</p>
                    </div>
                </div>
            </div>
            <button className="btn mb-5 px-4 fs-5" style={{ backgroundColor: "#387ed1", color: "white" }}>Sign up for free</button>
        </div>
    );
}

export default Universe;