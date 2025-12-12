import { useState } from 'react';
import './GuestList.css';

export default function GuestList({guests, toggleRsvp, removeGuest, updateGuest}) {
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');
    const [editEmail, setEditEmail] = useState('');
    
    const startEdit = (index, guest) => {
        setEditingId(index);
        setEditName(guest.name);
        setEditEmail(guest.email);
    };
    
    const saveEdit = (index) => {
        if(editName.trim() && editEmail.trim()) {
            updateGuest(index, { name: editName, email: editEmail });
            setEditingId(null);
            setEditName('');
            setEditEmail('');
        }
    };
    
    const cancelEdit = () => {
        setEditingId(null);
        setEditName('');
        setEditEmail('');
    };
    
    if (guests.length === 0) {
        return (
            <div className="guest-list-container">
                <p className="empty-message">No guests yet. Add your first guest above!</p>
            </div>
        );
    }
    
    return(
        <div className="guest-list-container">
            <ul className="guest-list">
                {guests.map((guest, index)=>{
                   const isEditing = editingId === index;
                   const isConfirmed = guest.rsvp;
                   
                   return (
                       <li 
                           key={index} 
                           className={`guest-item ${isConfirmed ? 'confirmed' : 'unconfirmed'}`}
                       >
                           {isEditing ? (
                               <div className="edit-mode">
                                   <input
                                       type="text"
                                       value={editName}
                                       onChange={(e) => setEditName(e.target.value)}
                                       placeholder="Name"
                                       className="edit-input"
                                   />
                                   <input
                                       type="email"
                                       value={editEmail}
                                       onChange={(e) => setEditEmail(e.target.value)}
                                       placeholder="Email"
                                       className="edit-input"
                                   />
                                   <div className="edit-buttons">
                                       <button 
                                           className="save-button"
                                           onClick={() => saveEdit(index)}
                                       >
                                           Save
                                       </button>
                                       <button 
                                           className="cancel-button"
                                           onClick={cancelEdit}
                                       >
                                           Cancel
                                       </button>
                                   </div>
                               </div>
                           ) : (
                               <>
                                   <div className="guest-details">
                                       <span className="guest-name">{guest.name}</span>
                                       <span className="guest-email">{guest.email}</span>
                                       <span className={`rsvp-status ${isConfirmed ? 'status-confirmed' : 'status-pending'}`}>
                                           {isConfirmed ? 'Confirmed' : 'Pending'}
                                       </span>
                                   </div>
                                   <div className="guest-actions">
                                       <button 
                                           className="rsvp-button" 
                                           onClick={() => toggleRsvp(index)}
                                       >
                                           {isConfirmed ? 'Mark as Pending' : 'Confirm RSVP'}
                                       </button>
                                       <button 
                                           className="edit-button"
                                           onClick={() => startEdit(index, guest)}
                                       >
                                           Edit
                                       </button>
                                       <button 
                                           className="remove-button"
                                           onClick={() => removeGuest(index)}
                                       >
                                           Remove
                                       </button>
                                   </div>
                               </>
                           )}
                       </li>
                   )
                })}
            </ul>
        </div>
    );
}