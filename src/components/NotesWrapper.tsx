import React from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {Note} from "../utils/local-data";
import {SearchBar} from "./SearchBar";
import {NoteList} from "./NoteList";
import { useLanguage } from "../contexts/LanguageContext";

interface NotesWrapperProps {
    notes: Note[];
    title: string;
}

export const NotesWrapper = ({ notes, title }: NotesWrapperProps) => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [searchParam, setSearchParam] = useSearchParams();
    const defaultKeyword = searchParam.get("keyword") || "";

    const navigateToDetailPage = (id: string) => {
        navigate(`/notes/${id}`);
    };

    const onCKeywordChangeHandler = (newKeyword: string) => {
        setSearchParam({ keyword: newKeyword });
    };

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(defaultKeyword.toLowerCase())
    );

    return (
        <div>
            <h3 className={"homepage__title"}>{title}</h3>
            <SearchBar keyword={defaultKeyword} onSearch={onCKeywordChangeHandler} placeholder={t('searchNotes')} />
            <NoteList onClick={navigateToDetailPage} notes={filteredNotes} />
        </div>
    );
};