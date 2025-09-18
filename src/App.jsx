import React from 'react';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {HomePage} from "./pages/HomePage.js";
import {DetailPage} from "./pages/DetailPage.js";
import {ArchivePage} from "./pages/ArchivePage.tsx";
import {Navigation} from "./pages/Navigation.js";
import {AddNotePage} from "./pages/AddNotePage.js";


function App() {
  return (
    <div className="app-container">
        <header className={""}>
            <h1 className={"text-3xl font-bold"}>Aplikasi Catatan</h1>
            <Navigation/>
        </header>
        <main>
            <Routes>
                <Route path={"/"} element={<HomePage/>}/>
                <Route path={"/archive"} element={<ArchivePage/>}/>
                <Route path="/notes/:id" element={<DetailPage />} />
                <Route path={"/add"} element={<AddNotePage />}/>
                <Route path={"*"} element={<h1 className={"text-2xl font-bold"}>404 Not Found</h1>}/>
            </Routes>

        </main>
    </div>
  );
}

export const AppWrapper = () => {
    return (
        <BrowserRouter>
            <App/>
        </BrowserRouter>
    )
}

export default AppWrapper;
