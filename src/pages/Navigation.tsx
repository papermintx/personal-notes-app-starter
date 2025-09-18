import React from "react";
import {Link} from "react-router-dom";

export const Navigation = () => {
    return (
        <div className={"flex flex-1 justify-end"}>
            <nav className={"navigation"}>
                <ul className="flex ">
                    <li><Link to="/">
                        <button className={"border-b-2 border-white hover:border-0 "}>
                            Aktif
                        </button>
                    </Link></li>
                    <li><Link to="/archive">
                        <button className={"border-b-2 border-white hover:border-0 "}>
                            Arsip
                        </button>
                    </Link></li>
                </ul>
            </nav>
        </div>
    );
};