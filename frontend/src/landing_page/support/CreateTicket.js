import React from "react";

function CreateTicket() {
    return (
        <div className="container mb-5 mt-5">
            <h3 className="ms-5">To create a ticket, select a relevant topic</h3>
            <div className="row mt-5 d-flex justify-content-evenly">
                <div className="col-3">
                    <h5 className="mb-5"><i class="fa-solid fa-circle-plus"></i> Account Opening</h5>
                    <ul className="list ps-1">
                        <li><a href="" >Resident individual</a></li>
                        <li><a href="" >Minor</a></li>
                        <li><a href="" >Non Resident Indian (NRI)</a></li>
                        <li><a href="" >Company, Partnership, HUF and LLP</a></li>
                        <li><a href="" >Glossary</a></li>
                    </ul>

                </div>
                <div className="col-3">
                    <h5 className="mb-5"><i class="fa-solid fa-user"></i> Your Zerodha Account</h5>
                    <ul className="list ps-1">
                        <li><a href="" >Your Profile</a></li>
                        <li><a href="" >Account modification</a></li>
                        <li><a href="" >Client Master Report (CMR) and Depository Participant (DP)</a></li>
                        <li><a href="" >Nomination</a></li>
                        <li><a href="" >Transfer and conversion of securities</a></li>
                    </ul>

                </div>
                <div className="col-3">
                    <h5 className="mb-5"><i class="fa-solid fa-tag"></i> Kite</h5>
                    <ul className="list ps-1">
                        <li><a href="" >IPO</a></li>
                        <li><a href="" >Trading FAQs</a></li>
                        <li><a href="" >Margin Trading Facility (MTF) and Margins</a></li>
                        <li><a href="" >Charts and orders</a></li>
                        <li><a href="" >Alerts and Nudges</a></li>
                        <li><a href="" >General</a></li>
                    </ul>

                </div>
            </div>

            <div className="row mt-5 d-flex justify-content-evenly">
                <div className="col-3">
                    <h5 className="mb-5"><i class="fa-solid fa-indian-rupee-sign"></i> Funds</h5>
                    <ul className="list ps-1">
                        <li><a href="" >Add money</a></li>
                        <li><a href="" >Withdraw money</a></li>
                        <li><a href="" >Add bank accounts</a></li>
                        <li><a href="" >eMandates</a></li>
                    </ul>

                </div>
                <div className="col-3">
                    <h5 className="mb-5"><i class="fa-solid fa-compact-disc"></i> Console</h5>
                    <ul className="list ps-1">
                        <li><a href="" >Portfolio</a></li>
                        <li><a href="" >Corporate actions</a></li>
                        <li><a href="" >Funds statement</a></li>
                        <li><a href="" >Reports</a></li>
                        <li><a href="" >Profile</a></li>
                        <li><a href="" >Segments</a></li>
                    </ul>

                </div>
                <div className="col-3">
                    <h5 className="mb-5"><i class="fa-solid fa-coins"></i> Coin</h5>
                    <ul className="list ps-1">
                        <li><a href="" >Mutual funds</a></li>
                        <li><a href="" >National Pension Scheme (NPS)</a></li>
                        <li><a href="" >Fixed Deposit (FD)</a></li>
                        <li><a href="" >Features on Coin</a></li>
                        <li><a href="" >Payments and Orders</a></li>
                        <li><a href="" >General</a></li>
                    </ul>

                </div>
            </div>
        </div>
    );
}

export default CreateTicket;