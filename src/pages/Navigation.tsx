import React from "react";
import {Link} from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
// @ts-ignore
import { useAuth } from "../contexts/AuthContext.jsx";

export const Navigation = () => {
    const { theme, toggleTheme, isDark } = useTheme();
    const { isAuthenticated, user, logout } = useAuth();

    return (
        <div className={"flex flex-1 justify-end items-center gap-4"}>
            <button 
                onClick={toggleTheme}
                className="toggle-theme"
                title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
                {isDark ? '☀️' : '🌙'}
            </button>
            
            {isAuthenticated ? (
                <>
                    <div style={{ color: 'var(--on-background-grey)', fontSize: '14px' }}>
                        Welcome, {user?.name}
                    </div>
                    <button 
                        onClick={logout}
                        className="button-logout"
                        title="Logout"
                    >
                        <span>🚪</span>
                        <span>Logout</span>
                    </button>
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
                </>
            ) : (
                <div className="flex gap-2">
                    <Link to="/login">
                        <button className="border border-white px-3 py-1 rounded hover:bg-white hover:text-black transition-colors">
                            Login
                        </button>
                    </Link>
                    <Link to="/register">
                        <button className="bg-white text-black px-3 py-1 rounded hover:bg-gray-200 transition-colors">
                            Register
                        </button>
                    </Link>
                </div>
            )}
        </div>
    );
};