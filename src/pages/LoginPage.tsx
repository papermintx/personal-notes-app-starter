import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// @ts-ignore
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext.js';
import { 
  AuthContainer, 
  AuthForm, 
  FormField, 
  AuthMessage, 
  AuthButton, 
  AuthFooter 
} from '../components/auth';

export const LoginPage: React.FC = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    const result = await login(email, password);
    
    if (result.success) {
      navigate('/');
    } else {
      setMessage(result.message || 'Login failed');
    }
    
    setIsLoading(false);
  };

  return (
    <AuthContainer 
      title={t('login')} 
      subtitle={t('loginSubtitle') || 'Welcome back! Please sign in to your account'}
    >
      {message && (
        <AuthMessage 
          message={message} 
          type="error" 
        />
      )}

      <AuthForm onSubmit={handleSubmit}>
        <FormField
          id="email"
          label={t('email')}
          type="email"
          value={email}
          onChange={setEmail}
          placeholder={t('enterEmail')}
          required
          disabled={isLoading}
        />

        <FormField
          id="password"
          label={t('password')}
          type="password"
          value={password}
          onChange={setPassword}
          placeholder={t('enterPassword')}
          required
          disabled={isLoading}
        />

        <AuthButton
          type="submit"
          loading={isLoading}
          disabled={isLoading}
          variant="primary"
        >
          {t('login')}
        </AuthButton>
      </AuthForm>

      <AuthFooter
        text={t('dontHaveAccount') || "Don't have an account?"}
        linkText={t('registerHere')}
        linkTo="/register"
      />
    </AuthContainer>
  );
};