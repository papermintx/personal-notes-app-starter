import React from "react";


interface SearchBarProps {
    keyword: string;
    placeholder?: string;
    onSearch?: (query: string) => void;
}

export const SearchBar = ({keyword, placeholder, onSearch}: SearchBarProps) => {
    return (
        <div className={"search-bar"}>
            <input
                type="text"
                value={keyword}
                placeholder={placeholder || "Cari berdasarkan judul ..."}
                onChange={(e) => onSearch && onSearch(e.target.value)}
            />
        </div>
    );
};
