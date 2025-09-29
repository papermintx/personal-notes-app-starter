import {BrowserRouter, Route, Routes} from "react-router-dom";
import {HomePage} from "./pages/HomePage.js";
import {DetailPage} from "./pages/DetailPage.js";
import {ArchivePage} from "./pages/ArchivePage.tsx";
import {Navigation} from "./pages/Navigation.tsx";
import {AddNotePage} from "./pages/AddNotePage.js";
import {LoginPage} from "./pages/LoginPage";
import {RegisterPage} from "./pages/RegisterPage";
import {SettingsPage} from "./pages/SettingsPage.tsx";
import {ThemeProvider} from "./contexts/ThemeContext.tsx";
import {LanguageProvider, useLanguage} from "./contexts/LanguageContext.tsx";
// @ts-ignore
import {AuthProvider} from "./contexts/AuthContext.tsx";
import {ProtectedRoute} from "./components/layout";

// Main App component that uses language context
function AppContent() {
  const { t } = useLanguage();
  
  return (
    <div className="app-container">
        <header>
            <h1 className="text-3xl font-semibold">{t('appTitle')}</h1>
            <Navigation/>
        </header>
        <main>
            <Routes>
                {/* Public routes */}
                <Route path={"/login"} element={<LoginPage/>}/>
                <Route path={"/register"} element={<RegisterPage/>}/>
                <Route path={"/settings"} element={<SettingsPage />}/>
                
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
                <LanguageProvider>
                    <AuthProvider>
                        <AppContent/>
                    </AuthProvider>
                </LanguageProvider>
            </ThemeProvider>
        </BrowserRouter>
    )
}

export default AppWrapper;
