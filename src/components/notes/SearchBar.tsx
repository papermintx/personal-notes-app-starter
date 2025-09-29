import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FaSearch } from 'react-icons/fa';

interface SearchBarProps {
  keyword: string;
  keywordChange: (keyword: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ keyword, keywordChange, placeholder }) => {
  const { t } = useLanguage();
  
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <FaSearch className="search-icon" />
        <input
          className="search-input"
          type="text"
          placeholder={placeholder || t('searchNotes')}
          value={keyword}
          onChange={(e) => keywordChange(e.target.value)}
        />
      </div>
    </div>
  );
};