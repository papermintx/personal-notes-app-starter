import React from "react";
// @ts-ignore
import { getActiveNotes } from "../utils/network-data.js";
import { NotesWrapper } from "../components/notes";
import { Loading, ErrorMessage } from "../components/ui";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { useLanguage } from "../contexts/LanguageContext.js";
import { useNetworkData } from "../hooks/useNetworkData";

interface Note {
    id: string;
    title: string;
    body: string;
    archived: boolean;
    createdAt: string;
}

export const HomePage = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    
    // Use network data with loading state
    const { data: activeNotes, loading, error, refetch } = useNetworkData<Note[]>(
        getActiveNotes,
        []
    );

    const onToggleArchiveHandler = () => {
        navigate("/add");
    };

    // Show loading state
    if (loading) {
        return <Loading size="medium" variant="pulse" message={t('loading')} />;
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
       <div>
           <NotesWrapper 
               notes={activeNotes || []} 
               onDelete={(id) => console.log('Delete:', id)}
               onArchive={(id) => console.log('Archive:', id)}
               loading={loading}
               error={error || undefined}
               onRetry={refetch}
               emptyMessage={t('noNotesMessage') || 'No notes available'}
           />
           <div className="homepage__action">
               <button className="action" onClick={onToggleArchiveHandler} title={t('addNote')}>
                   <FaPlus />
               </button>
           </div>
       </div>
    );
};