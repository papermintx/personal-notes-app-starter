import React from "react";
import { getArchivedNotes } from "../utils/local-data.js";
import {NotesWrapper} from "../components/NotesWrapper";

export const ArchivePage = () => {
    const archivedNotes = getArchivedNotes();

    return (
        <NotesWrapper notes={archivedNotes} title="Catatan Arsip" />
    );
};