import React from 'react';
import { Link } from 'react-router-dom';

interface AuthLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
}

export const AuthLink: React.FC<AuthLinkProps> = ({ to, children, className = '' }) => {
  return (
    <Link to={to} className={`auth-link ${className}`}>
      {children}
    </Link>
  );
};

interface AuthFooterProps {
  text: string;
  linkText: string;
  linkTo: string;
}

export const AuthFooter: React.FC<AuthFooterProps> = ({ text, linkText, linkTo }) => {
  return (
    <div className="auth-footer">
      <p className="auth-footer-text">
        {text}{' '}
        <AuthLink to={linkTo} className="auth-footer-link">
          {linkText}
        </AuthLink>
      </p>
    </div>
  );
};