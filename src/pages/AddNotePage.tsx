import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// @ts-ignore
import { addNote } from "../utils/network-data.js";
import { AddNoteInput } from "../components/notes";
import { Loading } from "../components/ui";
import { useLanguage } from "../contexts/LanguageContext";

export const AddNotePage = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onAddNoteHandler = async (note: { title: string, body: string }) => {
        setIsSubmitting(true);
        try {
            const result = await addNote(note);
            if (!result.error) {
                navigate("/");
            } else {
                // Handle error - could show a toast notification
                alert('Failed to add note');
            }
        } catch (error) {
            alert('An error occurred while adding the note');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitting) {
        return <Loading size="large" variant="default" message={`${t('loading')}...`} />;
    }

    return (
        <div className="add-new-page">
            <AddNoteInput onAddNote={onAddNoteHandler} />
        </div>
    );
};