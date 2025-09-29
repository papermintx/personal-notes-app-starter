import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// @ts-ignore
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  AuthContainer, 
  AuthForm, 
  FormField, 
  AuthMessage, 
  AuthButton, 
  AuthFooter 
} from '../components/auth';

export const RegisterPage: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'success'>('error');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    // Validation
    if (password !== confirmPassword) {
      setMessage(t('passwordMismatch') || 'Passwords do not match');
      setMessageType('error');
      return;
    }

    if (password.length < 6) {
      setMessage(t('passwordTooShort') || 'Password must be at least 6 characters long');
      setMessageType('error');
      return;
    }

    setIsLoading(true);

    const result = await register(name, email, password);
    
    if (result.success) {
      setMessage(result.message || t('registerSuccess') || 'Registration successful! Please login.');
      setMessageType('success');
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } else {
      setMessage(result.message || t('registerFailed') || 'Registration failed');
      setMessageType('error');
    }
    
    setIsLoading(false);
  };

  return (
    <AuthContainer 
      title={t('register')} 
      subtitle={t('registerSubtitle') || 'Create your account to get started'}
    >
      {message && (
        <AuthMessage 
          message={message} 
          type={messageType} 
        />
      )}

      <AuthForm onSubmit={handleSubmit}>
        <FormField
          id="name"
          label={t('fullName')}
          type="text"
          value={name}
          onChange={setName}
          placeholder={t('fullNamePlaceholder')}
          required
          disabled={isLoading}
        />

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
          placeholder={t('enterPassword') || 'Enter your password (min 6 characters)'}
          required
          disabled={isLoading}
        />

        <FormField
          id="confirmPassword"
          label={t('confirmPassword')}
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder={t('confirmPasswordPlaceholder')}
          required
          disabled={isLoading}
        />

        <AuthButton
          type="submit"
          loading={isLoading}
          disabled={isLoading}
          variant="primary"
        >
          {t('register')}
        </AuthButton>
      </AuthForm>

      <AuthFooter
        text={t('haveAccount') || 'Already have an account?'}
        linkText={t('loginHere') || 'Login here'}
        linkTo="/login"
      />
    </AuthContainer>
  );
};