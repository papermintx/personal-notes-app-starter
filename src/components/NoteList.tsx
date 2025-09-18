import React from "react";
import {NoteItem} from "./NoteItem";
import {Note} from "../utils/local-data";
import {NoteEmpty} from "./NoteEmpty";

interface NoteListProps {
    onClick: (id: string) => void;
    notes: Note[];
}


export const NoteList = ({notes, onClick}: NoteListProps) => {
    return notes.length > 0 ? (
        <div className={"notes-list"}>
            {notes.map((note) => (
                <NoteItem
                    onClick={() => onClick(note.id)}
                    key={note.id}
                    title={note.title}
                    date={note.createdAt}
                    body={note.body}
                />
            ))}
        </div>
    ) : (
        <NoteEmpty />
    );
};
