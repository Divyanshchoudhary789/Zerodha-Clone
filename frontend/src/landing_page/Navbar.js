import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav class="navbar navbar-expand-lg p-2 px-5 border-bottom" style={{ backgroundColor: "white" }}>
            <div class="container mx-5 py-1">
                <Link class="navbar-brand text-center" to={"/"}><img src="media/images/logo.svg" alt="logo-image" style={{ width: "20%" }} /></Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse d-flex justify-content-end" id="navbarSupportedContent">

                    <form class="d-flex" role="search">
                        <ul class="navbar-nav me-auto mx-5  mb-lg-0">
                            <li class="nav-item">
                                <Link class="nav-link mx-3" aria-current="page" to={"/signup"}>Signup</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link mx-3" to={"/about"}>About</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link mx-3" to={"/products"}>Products</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link mx-3" to={"/pricing"}>Pricing</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link mx-3" to={"/support"}>Support</Link>
                            </li>
                        </ul>
                    </form>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;