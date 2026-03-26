import React from "react";

function Footer() {
    return (
        <div className="bg-body-tertiary p-5 pb-1">
            <div className="row mx-5 px-5">
                <div className="col-1"></div>
                <div className="col-2 ">
                    <img className="py-3" src="media/images/logo.svg" alt="logo-image" style={{ width: "80%" }} />
                    <p style={{ fontSize: "14px" }} className="text-muted" >&copy;2010 - 2025, Zerodha Broking Ltd.<br />All rights reserved.</p>
                    <div className="social-icons  mb-3 ">
                        <a href=""><i class="fa-brands fa-x-twitter"></i></a>
                        <a href=""><i class="fa-brands fa-square-facebook"></i></a>
                        <a href=""><i class="fa-brands fa-instagram"></i></a>
                        <a href=""><i class="fa-brands fa-linkedin-in"></i></a>
                    </div>
                    <hr />
                    <div className="social-icons">
                        <a href=""><i class="fa-brands fa-youtube"></i></a>
                        <a href=""><i class="fa-brands fa-whatsapp"></i></a>
                        <a href=""><i class="fa-brands fa-telegram"></i></a>
                    </div>
                </div>
                <div className="col-2 footer-links">
                    <h5 className="ps-4 text-muted mb-4">Account</h5>
                    <ul>
                        <a href=""><li>Open demat account</li></a>
                        <a href=""><li>Minor demat account</li></a>
                        <a href=""><li>NRI demat account</li></a>
                        <a href=""><li>Commodity</li></a>
                        <a href=""><li>Dematerialisation</li></a>
                        <a href=""><li>Fund transfer</li></a>
                        <a href=""><li>MTF</li></a>
                        <a href=""><li>Referral program</li></a>
                    </ul>
                </div>
                <div className="col-2 footer-links">
                    <h5 className="ps-4 text-muted mb-4">Support</h5>
                    <ul>
                        <a href=""><li>Contact us</li></a>
                        <a href=""><li>Support portal</li></a>
                        <a href=""><li>How to file a complaint?</li></a>
                        <a href=""><li>Status of your complaints</li></a>
                        <a href=""><li>Bulletin</li></a>
                        <a href=""><li>Circular</li></a>
                        <a href=""><li>Z-Connect blog</li></a>
                        <a href=""><li>Downloads</li></a>
                    </ul>
                </div>
                <div className="col-2 footer-links">
                    <h5 className="ps-4 text-muted mb-4">Company</h5>
                    <ul>
                        <a href=""><li>About</li></a>
                        <a href=""><li>Philosophy</li></a>
                        <a href=""><li>Press & media</li></a>
                        <a href=""><li>Careers</li></a>
                        <a href=""><li>Zerodha Cares (CSR)</li></a>
                        <a href=""><li>Zerodha.tech</li></a>
                        <a href=""><li>Open source</li></a>
                    </ul>
                </div>
                <div className="col-2 footer-links">
                    <h5 className="ps-4 text-muted mb-4">Quick links</h5>
                    <ul>
                        <a href=""><li>Upcoming IPOs</li></a>
                        <a href=""><li>Brokerage charges</li></a>
                        <a href=""><li>Market holidays</li></a>
                        <a href=""><li>Economic calendar</li></a>
                        <a href=""><li>Calculators</li></a>
                        <a href=""><li>Markets</li></a>
                        <a href=""><li>Sectors</li></a>
                    </ul>
                </div>
            </div>
            <div className="container footer-para p-5 pb-1">
                <p className="mx-5 text-muted">Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; SEBI Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a href="" style={{ textDecoration: "none", color: "#387ED1" }}>complaints@zerodha.com </a>, for DP related to <a href="" style={{ textDecoration: "none", color: "#387ED1" }}> dp@zerodha.com</a>. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

                <p className="mx-5 text-muted">Procedure to file a complaint on <a href="" style={{ textDecoration: "none", color: "#387ED1" }}>SEBI SCORES</a>: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>

                <p className="mx-5 text-muted"><a href="" style={{ textDecoration: "none", color: "#387ED1", fontSize: "11px" }}>Smart Online Dispute Resolution</a> | <a href="" style={{ textDecoration: "none", color: "#387ED1", fontSize: "11px" }}>Grievances Redressal Mechanism</a></p>

                <p className="mx-5 text-muted">Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>
                <p className="mx-5 text-muted">Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>
                <p className="mx-5 text-muted">India's largest broker based on networth as per NSE. <a href="" style={{ textDecoration: "none", color: "#387ED1", fontSize: "11px" }}>NSE broker factsheet</a></p>

                <p className="mx-5 text-muted">"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please <a href="" style={{ textDecoration: "none", color: "#387ED1", fontSize: "11px" }}>create a ticket here.</a></p>

                <p className=" mx-5  my-1 py-1 text-muted lower-links">
                    <a href="" className="m-2">NSE</a>
                    <a href="" className="m-3">BSE </a>
                    <a href="" className="m-3" >MCX</a>
                    <a href="" className="m-3" >Terms & conditions</a>
                    <a href="" className="m-3" >Policies & procedures</a>
                    <a href="" className="m-3" >Privacy policy</a>
                    <a href="" className="m-3" >Disclosure</a>
                    <a href="" className="m-3" >For investor's attention</a>
                    <a href="" className="m-4" >Investor charter</a>
                </p>
            </div>
        </div>
    );
}

export default Footer;