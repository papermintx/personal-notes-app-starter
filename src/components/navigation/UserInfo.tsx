import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";

interface User {
  name?: string;
}

interface UserInfoProps {
  user: User | null;
  isMobile?: boolean;
}

export const UserInfo: React.FC<UserInfoProps> = ({ user, isMobile = false }) => {
  const { t } = useLanguage();

  if (isMobile) {
    return (
      <div className="mobile-user-info">
        <div className="user-welcome-text">
          {t('welcome')}
        </div>
        <div className="user-name">
          {user?.name}
        </div>
      </div>
    );
  }

  return (
    <div className="user-welcome">
      {t('welcome')}, {user?.name}
    </div>
  );
};