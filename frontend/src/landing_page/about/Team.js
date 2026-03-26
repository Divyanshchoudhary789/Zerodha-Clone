import React from "react";

function Team (){
    return(
        <div className="container mb-5">
            <h2 className="text-center">People</h2>
            <div className="row p-5 mx-5 mb-5">
                <div className="col-4 ms-5 ps-5 text-center">
                    <img src="media/images/nithinKamath.jpg" alt="" className="rounded-circle border" style={{width:"95%"}}></img>
                    <h5 className="mt-3 text-muted">Nithin Kamath</h5>
                    <p className="mt-3 text-muted">Founder, CEO</p>
                </div>
                <div className="col-6 mx-5 mt-4 mb-5 ">
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking indus</p>
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    <p>Playing basketball is his zen.</p>
                    <p>Connect on <a href="" style={{textDecoration:"none",color:"#387ED1"}}>Homepage</a> / <a href="" style={{textDecoration:"none",color:"#387ED1"}}>TradingQnA</a>  / <a href="" style={{textDecoration:"none",color:"#387ED1"}}>Twitter</a></p>
                </div>
            </div>
            <div className="row">
                <div className="col text-center">
                    <img src="media/images/Nikhil.jpg" alt="" className="rounded-circle" style={{width:"60%"}}/>
                    <h5 className="mt-2">Nikhil Kamath</h5>
                    <p>Co-founder & CFO</p>
                    <p>Bio <i class="fa-solid fa-angle-down "></i></p>
                    <p className="text-start mx-5 px-5 bio">Nikhil is an astute and experienced investor, and he heads financial planning at Zerodha. An avid reader, he always appreciates a good game of chess.</p>
                </div>
                <div className="col text-center">
                    <img src="media/images/Kailash.jpg" alt="" className="rounded-circle" style={{width:"60%"}}/>
                    <h5 className="mt-2">Dr. Kailash Nadh</h5>
                    <p>CTO</p>
                    <p>Bio <i class="fa-solid fa-angle-down "></i></p>
                    <p className="text-start mx-5 px-5 bio">Kailash has a PhD in Artificial Intelligence & Computational Linguistics, and is the brain behind all our technology and products. He has been a developer from his adolescence and continues to write code every day.</p>
                </div>
                <div className="col text-center mb-5">
                    <img src="media/images/Venu.jpg" alt="" className="rounded-circle" style={{width:"60%"}}/>
                    <h5 className="mt-2">Venu Madhav</h5>
                    <p>COO</p>
                    <p>Bio <i class="fa-solid fa-angle-down "></i></p>
                    <p className="text-start mx-5 px-5 bio">Venu is the backbone of Zerodha taking care of operations and ensuring that we are compliant to rules and regulations. He has over a dozen certifications in financial markets and is also proficient in technical analysis. Workouts, cycling, and adventuring is what he does outside of Zerodha.</p>
                </div>
            </div>
            <div className="row mt-5">
                <div className="col text-center">
                    <img src="media/images/Hanan.jpg" alt="" className="rounded-circle" style={{width:"60%"}}/>
                    <h5 className="mt-2">Hanan Delvi</h5>
                    <p>CCO</p>
                    <p>Bio <i class="fa-solid fa-angle-down "></i></p>
                    <p className="text-start mx-5 px-5 bio">We take pride in the way we support our clients, and Hanan is responsible for this with his never ending flow of energy. He is the man behind many of our support initiatives that have helped us stay ahead of the game. A free thinker, Hanan can be seen posing as one in his free time.</p>
                </div>
                <div className="col text-center">
                    <img src="media/images/Seema.jpg" alt="" className="rounded-circle" style={{width:"60%"}}/>
                    <h5 className="mt-2">Seema Patil</h5>
                    <p>Director</p>
                    <p>Bio <i class="fa-solid fa-angle-down "></i></p>
                    <p className="text-start mx-5 px-5 bio">Seema who has lead the quality team since the beginning of Zerodha, is now a director. She is an extremely disciplined fitness enthusiast.</p>
                </div>
                <div className="col text-center">
                    <img src="media/images/karthik.jpg" alt="" className="rounded-circle" style={{width:"60%"}}/>
                    <h5 className="mt-2">Karthik Rangappa</h5>
                    <p>Chief of Education</p>
                    <p>Bio <i class="fa-solid fa-angle-down "></i></p>
                    <p className="text-start mx-5 px-5 bio">Karthik "Guru" Rangappa single handledly wrote Varsity, Zerodha's massive educational program. He heads investor education initiatives at Zerodha and loves stock markets, classic rock, single malts, and photography.</p>
                </div>
            </div>
            <div className="row mt-5">
                <div className="col-4 text-center mb-5">
                    <img src="media/images/Austin.jpg" alt="" className="rounded-circle" style={{width:"60%"}}/>
                    <h5 className="mt-2">Austin Prakesh</h5>
                    <p>Director Strategy</p>
                    <p>Bio <i class="fa-solid fa-angle-down "></i></p>
                    <p className="text-start mx-5 px-5 bio">Austin is a successful self-made entrepreneur from Singapore. His area of specialty revolves around helping organisations including grow by optimizing revenue streams and creating growth strategies. He is a boxing enthusiast and loves collecting exquisite watches.</p>
                </div>
                
            </div>
        </div>
    );
}

export default Team;