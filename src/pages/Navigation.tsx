import React, { useState } from "react";
import { DesktopNavigation, MobileNavigation, HamburgerButton } from "../components/navigation";

export const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <div className="nav-container">
            <DesktopNavigation />
            
            <HamburgerButton 
                isOpen={isMobileMenuOpen}
                onClick={toggleMobileMenu}
            />

            <MobileNavigation 
                isOpen={isMobileMenuOpen}
                onClose={closeMobileMenu}
            />
        </div>
    );
};