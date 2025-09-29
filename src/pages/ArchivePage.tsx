import React from "react";
// @ts-ignore
import { getArchivedNotes } from "../utils/network-data.js";
import { NotesWrapper } from "../components/notes";
import { Loading, ErrorMessage } from "../components/ui";
import { useLanguage } from "../contexts/LanguageContext.js";
import { useNetworkData } from "../hooks/useNetworkData";

interface Note {
    id: string;
    title: string;
    body: string;
    archived: boolean;
    createdAt: string;
}

export const ArchivePage = () => {
    const { t } = useLanguage();
    
    // Use network data with loading state
    const { data: archivedNotes, loading, error, refetch } = useNetworkData<Note[]>(
        getArchivedNotes,
        []
    );

    // Show loading state
    if (loading) {
        return <Loading size="medium" variant="dots" message={t('loading')} />;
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

    return (
        <NotesWrapper 
            notes={archivedNotes || []}
            onDelete={(id) => console.log('Delete:', id)}
            onArchive={(id) => console.log('Unarchive:', id)}
            loading={loading}
            error={error || undefined}
            onRetry={refetch}
            emptyMessage={t('noArchivedNotesMessage') || 'No archived notes'}
        />
    );
};