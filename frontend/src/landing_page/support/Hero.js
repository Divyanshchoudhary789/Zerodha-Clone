import React from "react";

function Hero() {
    return (
        <div className="p-4 ps-5 mb-4" style={{ backgroundColor: "rgba(222, 222, 227,0.6)" }}>
            <div className="container">

                <div className="d-flex justify-content-between">
                    <h1 className="text-muted fs-2">Support Portal</h1>
                    <button className="btn px-3" style={{ backgroundColor: "#387ED1", color: "white" }}>My tickets</button>
                </div>

                <div>
                    <div className="search-input-div mt-4">
                        <span><i class="fa-solid fa-magnifying-glass ms-3"></i></span>
                        <input placeholder="Eg: How do I open my account, How do i activate F&O..." type="text" className="ms-3 search-input" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;