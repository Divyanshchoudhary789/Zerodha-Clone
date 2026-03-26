import React from "react";

function Brokerage() {
    return (
        <div className="container">
            <div className="row px-5 mx-5">
                <nav className="border-bottom p-3 charge-nav-top">
                    <a style={{ textDecoration: "none", color: "#387ED1" }} className="fs-4 mx-3 p-3">Equity</a>
                    <a style={{ textDecoration: "none", color: "#387ED1" }} className="fs-4 mx-3 p-3">Currency</a>
                    <a style={{ textDecoration: "none", color: "#387ED1" }} className="fs-4 mx-3 p-3">Commodity</a>
                </nav>
            </div>
            <div className="mt-4 mb-5 mx-5 ps-5 row">
                <table className="table  border align-middle charges-table ">
                    <thead className="border">
                        <tr className="">
                            <th></th>
                            <th>Equity delivery</th>
                            <th>Equity intraday</th>
                            <th>F&O - Futures</th>
                            <th>F&O - Options</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="main-point">Brokerage</td>
                            <td>Zero Brokerage</td>
                            <td>0.03% or Rs. 20/executed order whichever is lower</td>
                            <td>0.03% or Rs. 20/executed order whichever is lower</td>
                            <td>Flat Rs. 20 per executed order</td>
                        </tr>
                        <tr className="table-light">
                            <td className="main-point">STT/CTT</td>
                            <td>0.1% on buy & sell</td>
                            <td>0.025% on the sell side</td>
                            <td>0.02% on the sell side</td>
                            <td>
                                <ul>
                                    <li>0.125% of the intrinsic value on options that are bought and exercised</li>
                                    <li>0.1% on sell side (on premium)</li>
                                </ul>
                            </td>
                        </tr>

                        <tr>
                            <td className="main-point">Transaction charges</td>
                            <td>NSE: 0.00297% <br />BSE: 0.00375%</td>
                            <td>NSE: 0.00297% <br />BSE: 0.00375%</td>
                            <td>NSE: 0.00173% <br />BSE: 0</td>
                            <td>NSE: 0.03503% (on premium) <br />BSE: 0.0325% (on premium)</td>
                        </tr>

                        <tr className="table-light">
                            <td className="main-point">GST</td>
                            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                        </tr>

                        <tr>
                            <td className="main-point">SEBI charges</td>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                        </tr>

                        <tr className="table-light">
                            <td className="main-point">Stamp charges</td>
                            <td>0.015% or ₹1500 / crore on buy side</td>
                            <td>0.003% or ₹300 / crore on buy side</td>
                            <td>0.002% or ₹200 / crore on buy side</td>
                            <td>0.003% or ₹300 / crore on buy side</td>
                        </tr>
                    </tbody>
                </table>
                <p className="fs-4 text-center mt-3 mb-5"><a href="" style={{ textDecoration: "none", color: "#387ED1" }}>Calculate your costs upfront </a>using our brokerage calculator</p>
            </div>

            <div className="row m-5 mb-1 px-5 ">
                <h2 className="fs-4 opacity-75 mb-4">Charges for account opening</h2>
                <table className="table border align-middle charges-table mb-5">
                    <thead>
                        <tr>
                            <th>Type of account</th>
                            <th>Charges</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="main-point">Online account</td>
                            <td className="text-end">
                                <div className=" free-icon">
                                    Free
                                </div>
                            </td>
                        </tr>
                        <tr className="table-light">
                            <td className="main-point">Offline account</td>
                            <td className="text-end">
                                <div className=" free-icon">
                                    Free
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="main-point">NRI account (offline only)</td>
                            <td >&#8377; 500</td>
                        </tr>
                        <tr className="table-light">
                            <td className="main-point">Partnership, LLP, HUF, or Corporate accounts (offline only)</td>
                            <td>&#8377; 500</td>
                        </tr>
                    </tbody>
                </table>


                <h2 className="fs-4 opacity-75 mb-4 mt-5">Demat AMC (Annual Maintenance Charge)</h2>
                <table className="table border align-middle charges-table">
                    <thead>
                        <tr>
                            <th>Value of holdings</th>
                            <th>AMC</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="main-point">Up to ₹4 lakh</td>
                            <td className="text-end">
                                <div className=" free-icon">
                                    Free
                                </div>
                            </td>
                        </tr>
                        <tr className="table-light">
                            <td className="main-point">₹4 lakh - ₹10 lakh</td>
                            <td>&#8377; 100 per year, charged quarterly*</td>
                        </tr>
                        <tr>
                            <td className="main-point">Above ₹10 lakh</td>
                            <td>&#8377; 300 per year, charged quarterly</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p style={{ fontSize: "12px" }} className="mx-5 px-5">* Lower AMC is applicable only if the account qualifies as a Basic Services Demat Account (BSDA). BSDA account holders cannot hold more than one demat account. To learn more about BSDA,<br /> <a href="" style={{ textDecoration: "none" }}>click here</a>.</p>

            <div className="row m-5 px-5">
                <h2 className="fs-4 opacity-75 mb-4 mt-5">Charges for optional value added services</h2>
                <table className="table border align-middle charges-table">
                    <thead>
                        <tr>
                            <th>Service</th>
                            <th>Billing Frquency</th>
                            <th>Charges</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Tickertape</td>
                            <td>Monthly / Annual</td>
                            <td>Free: 0 | Pro: 249/2399</td>
                        </tr>
                        <tr className="table-light">
                            <td>Smallcase</td>
                            <td>Per transaction</td>
                            <td>Buy & Invest More: 100 | SIP: 10</td>
                        </tr>
                        <tr>
                            <td>Kite Connect</td>
                            <td>Monthly</td>
                            <td>Connect: 500 | Personal: Free</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Brokerage;