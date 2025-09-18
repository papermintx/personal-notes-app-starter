import React from 'react';

interface NoteItemProps {
    title: string;
    date: string;
    body: string;
    onClick?: () => void;
}

export const NoteItem = ({ title, date, body, onClick }: NoteItemProps) => {
    return (
        <article className="note-item" onClick={onClick}>
            <div className="note-item__content">
                <h3 className="note-item__title">{title}</h3>
                <p className="note-item__createdAt">{date}</p>
                <p className="note-item__body">{body}</p>
            </div>
        </article>
    );
};

