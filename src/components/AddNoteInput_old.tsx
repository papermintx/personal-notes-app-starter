import React, { useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

interface AddNoteInputProps {
    onAddNote: (note: { title: string, body: string }) => void;
}

export const AddNoteInput = ({ onAddNote }: AddNoteInputProps) => {
    const { t } = useLanguage();
    const [title, setTitle] = useState<string>('');
    const [body, setBody] = useState<string>('');

    const onTitleChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value);
    };

    const onBodyChangeHandler = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setBody(event.target.value);
    };

    const onSaveHandler = () => {
        onAddNote({ title, body });
        setTitle('');
        setBody('');
    };

    return (
        <div className="add-new-page">
            <div className="add-new-page__input">
                <input
                    className="add-new-page__input__title"
                    type="text"
                    placeholder={t('noteTitlePlaceholder')}
                    value={title}
                    onChange={onTitleChangeHandler}
                />
                <textarea
                    className="add-new-page__input__body"
                    placeholder={t('noteInputPlaceholder')}
                    value={body}
                    onChange={onBodyChangeHandler}
                />
            </div>
            <div className="add-new-page__action">
                <button className="action" onClick={onSaveHandler} title={t('save')}>
                    <FaCheck />
                </button>
            </div>
        </div>
    );
};