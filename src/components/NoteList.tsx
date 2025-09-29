import React from "react";
import {NoteItem} from "./NoteItem";
import {Note} from "../utils/local-data";
import {NoteEmpty} from "./NoteEmpty";
import { useLanguage } from "../contexts/LanguageContext";

interface NoteListProps {
    onClick: (id: string) => void;
    notes: Note[];
}


export const NoteList = ({notes, onClick}: NoteListProps) => {
    const { language } = useLanguage();
    const locale = language === 'en' ? 'en-US' : 'id-ID';



    return notes.length > 0 ? (
        <div className={"notes-list"}>
            {notes.map((note) => (
                <NoteItem
                    onClick={() => onClick(note.id)}
                    key={note.id}
                    title={note.title}
                    date={note.createdAt}
                    body={note.body}
                    locale={locale}
                />
            ))}
        </div>
    ) : (
        <NoteEmpty />
    );
};
