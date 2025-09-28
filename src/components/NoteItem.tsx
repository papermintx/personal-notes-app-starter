import React from 'react';
import {showFormattedDate} from "../utils";

interface NoteItemProps {
    title: string;
    date: string;
    body: string;
    onClick?: () => void;
}

export const NoteItem = ({ title, date, body, onClick }: NoteItemProps) => {
    return (
        <article className="note-item">
            <div className="note-item__content">
                <h3 className="note-item__title border-b-2 hover:border-blue-500" onClick={onClick}>{title}</h3>
                <p className="note-item__createdAt">{showFormattedDate(date)}</p>
                <p className="note-item__body">{body}</p>
            </div>
        </article>
    );
};

