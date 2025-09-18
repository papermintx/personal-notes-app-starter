import React from "react";
import {getActiveNotes} from "../utils/local-data.js";
import {NotesWrapper} from "../components/NotesWrapper";
import {useNavigate} from "react-router-dom";
import {FaPlus} from "react-icons/fa";

export const HomePage = () => {
    const activeNotes = getActiveNotes();

    const navigate = useNavigate();
    const onToggleArchiveHandler = () => {
        navigate("/add");
    };

    return (
       <div>
           <NotesWrapper notes={activeNotes} title="Catatan Aktif" />
           <div className="homepage__action">
               <button className="action" onClick={onToggleArchiveHandler} title="Tambah Catatan">
                   <FaPlus />
               </button>
           </div>
       </div>
    );
};