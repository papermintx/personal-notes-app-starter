import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
// @ts-ignore
import { getNote, deleteNote, archiveNote, unarchiveNote } from "../utils/network-data.js";
import { Loading } from "../components/Loading";
import { ErrorMessage } from "../components/ErrorMessage";
import { FaArchive, FaRegTrashAlt } from "react-icons/fa";
import { FaRegFolderOpen } from "react-icons/fa6";
import { showFormattedDate } from "../utils";
import { useLanguage } from "../contexts/LanguageContext.js";
import { useNetworkData } from "../hooks/useNetworkData";

interface Note {
    id: string;
    title: string;
    body: string;
    archived: boolean;
    createdAt: string;
}

export const DetailPage = () => {
    const { id } = useParams();
    const { language, t } = useLanguage();
    const [locale, setLocale] = useState('en-US');
    const navigate = useNavigate();

    // Use network data with loading state
    const { data: note, loading, error, refetch } = useNetworkData<Note>(
        () => getNote(id!),
        [id]
    );

    useEffect(() => {
        if (language == 'en') {
            setLocale('en-US');
        } else {
            setLocale('id-ID');
        }
    }, [language]);

    // Show loading state
    if (loading) {
        return <Loading message={t('loading')} />;
    }

    // Show error state
    if (error) {
        return (
            <ErrorMessage 
                message={error} 
                onRetry={refetch}
            />
        );
    }

    if (!note) {
        return (
            <div className="detail-page">
                <h2 className="detail-page__title">{t('noteNotFound') || 'Note not found!'}</h2>
            </div>
        );
    }

    const onDeleteHandler = async () => {
        if (id) {
            const result = await deleteNote(id);
            if (!result.error) {
                navigate("/");
            }
        }
    };

    const onToggleArchiveHandler = async () => {
        if (id) {
            let result;
            if (note.archived) {
                result = await unarchiveNote(id);
                if (!result.error) {
                    navigate("/");
                }
            } else {
                result = await archiveNote(id);
                if (!result.error) {
                    navigate("/archive");
                }
            }
        }
    };

    return (
        <div className="detail-page">
            <h1 className="detail-page__title">{note.title}</h1>
            <p className="detail-page__createdAt">{showFormattedDate(note.createdAt, locale)}</p>
            <div className="detail-page__body">{note.body}</div>

            <div className="detail-page__action">
                {note.archived ? (
                    <button className="action" onClick={onToggleArchiveHandler} title={t('unarchiveNote')}>
                        <FaRegFolderOpen />
                    </button>
                ) : (
                    <button className="action" onClick={onToggleArchiveHandler} title={t('archiveNote')}>
                        <FaArchive />
                    </button>
                )}

                <button className="action" onClick={onDeleteHandler} title={t('delete')}>
                    <FaRegTrashAlt />
                </button>
            </div>
        </div>
    );
};