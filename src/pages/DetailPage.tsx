import React, { useState, useEffect } from "react";
import {useNavigate, useParams } from "react-router-dom";
import { getNote, deleteNote, archiveNote, unarchiveNote, type Note } from "../utils/local-data.js";
import { FaArchive, FaRegTrashAlt } from "react-icons/fa";
import { FaRegFolderOpen } from "react-icons/fa6";
import {showFormattedDate} from "../utils";

export const DetailPage = () => {
    const { id } = useParams();
    const [note, setNote] = useState<Note | null>(null);

    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            const fetchedNote = getNote(id);
            setNote(fetchedNote || null);
        }
    }, [id]);

    if (!note) {
        return (
            <div className="detail-page">
                <h2 className="detail-page__title">Catatan tidak ditemukan!</h2>
            </div>
        );
    }

    const onDeleteHandler = () => {
        if (id) {
            deleteNote(id);
            navigate("/");
        }
    };

    const onToggleArchiveHandler = () => {
        if (id) {
            if (note.archived) {
                unarchiveNote(id);
                navigate("/");
            } else {
                archiveNote(id);
                navigate("/archive");
            }
        }
    };

    return (
        <div className="detail-page">
            <h1 className="detail-page__title">{note.title}</h1>
            <p className="detail-page__createdAt">{showFormattedDate(note.createdAt)}</p>
            <div className="detail-page__body">{note.body}</div>

            <div className="detail-page__action">
                {note.archived ? (
                    <button className="action" onClick={onToggleArchiveHandler} title="Aktifkan">
                        <FaRegFolderOpen />
                    </button>
                ) : (
                    <button className="action" onClick={onToggleArchiveHandler} title="Arsipkan">
                        <FaArchive />
                    </button>
                )}

                <button className="action" onClick={onDeleteHandler} title="Hapus">
                    <FaRegTrashAlt />
                </button>
            </div>
        </div>
    );
};