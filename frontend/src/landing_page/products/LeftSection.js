import React from "react";

function LeftSection({title,description,url}){
    return(
        <div className="container">
            <div className="row p-5 mx-5">
                <div className="col-8">
                    <img src={url} alt="" />
                </div>
                <div className="col-4 mt-5">
                    <h2 className="mb-3 text-muted">{title}</h2>
                    <p>{description}</p>
                    <p><a href="" >Try demo <i class="fa-solid fa-arrow-right-long"></i></a><a href="" className="mx-5">Learn more  <i class="fa-solid fa-arrow-right-long"></i></a> </p>
                    <p className="mt-4"><img src="media/images/googlePlayBadge.svg" alt="" /> <img src="media/images/appstoreBadge.svg" alt="" className="ms-3"/></p>
                </div>
            </div>
        </div>
    );
}


export default LeftSection;