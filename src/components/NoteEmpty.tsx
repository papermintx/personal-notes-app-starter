import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export const NoteEmpty = () => {
    const { t } = useLanguage();
    return (
        <p className={"notes-list__empty-message"}>
            {t('noNotes')}
        </p>
    );
};
