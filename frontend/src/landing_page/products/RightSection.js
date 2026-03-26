import React from "react";

function RightSection ({title,description,url}){
    return(
        <div className="container">
            <div className="row p-5 mx-5">
                <div className="col-4 d-flex flex-column justify-content-center me-4">
                    <h2 className="text-muted fs-4">{title}</h2>
                    <p>{description}</p>
                    <p><a href="" style={{textDecoration:"none"}}>Learn more <i class="fa-solid fa-arrow-right-long"></i></a></p>
                </div>
                <div className="col-7 ms-5 ps-5">
                    <img src={url} />
                </div>
            </div>
        </div>
    );
}

export default RightSection;