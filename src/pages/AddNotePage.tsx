import React from "react";
import { useNavigate } from "react-router-dom";
import { addNote } from "../utils/local-data.js";
import { AddNoteInput } from "../components/AddNoteInput.js";

export const AddNotePage = () => {
    const navigate = useNavigate();

    const onAddNoteHandler = (note: { title: string, body: string }) => {
        addNote(note);
        navigate("/");
    };

    return (
        <div className="add-new-page">
            <AddNoteInput onAddNote={onAddNoteHandler} />
        </div>
    );
};