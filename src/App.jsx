import React from 'react';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {HomePage} from "./pages/HomePage.js";
import {DetailPage} from "./pages/DetailPage.js";
import {ArchivePage} from "./pages/ArchivePage.tsx";
import {Navigation} from "./pages/Navigation.js";
import {AddNotePage} from "./pages/AddNotePage.js";
import {LoginPage} from "./pages/LoginPage";
import {RegisterPage} from "./pages/RegisterPage";
import {ThemeProvider} from "./contexts/ThemeContext";
// @ts-ignore
import {AuthProvider} from "./contexts/AuthContext.jsx";
import {ProtectedRoute} from "./components/ProtectedRoute";


function App() {
  return (
    <div className="app-container">
        <header className={""}>
            <h1 className={"text-3xl font-bold"}>Aplikasi Catatan</h1>
            <Navigation/>
        </header>
        <main>
            <Routes>
                {/* Public routes */}
                <Route path={"/login"} element={<LoginPage/>}/>
                <Route path={"/register"} element={<RegisterPage/>}/>
                
                {/* Protected routes */}
                <Route path={"/"} element={
                    <ProtectedRoute>
                        <HomePage/>
                    </ProtectedRoute>
                }/>
                <Route path={"/archive"} element={
                    <ProtectedRoute>
                        <ArchivePage/>
                    </ProtectedRoute>
                }/>
                <Route path="/notes/:id" element={
                    <ProtectedRoute>
                        <DetailPage />
                    </ProtectedRoute>
                } />
                <Route path={"/add"} element={
                    <ProtectedRoute>
                        <AddNotePage />
                    </ProtectedRoute>
                }/>
                
                <Route path={"*"} element={<h1 className={"text-2xl font-bold"}>404 Not Found</h1>}/>
            </Routes>

        </main>
    </div>
  );
}

export const AppWrapper = () => {
    return (
        <BrowserRouter>
            <ThemeProvider>
                <AuthProvider>
                    <App/>
                </AuthProvider>
            </ThemeProvider>
        </BrowserRouter>
    )
}

export default AppWrapper;
