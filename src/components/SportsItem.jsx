import { useState } from "react";
import './SportsItem.css';

function SportsItem({data, onDelete, isLoggedIn}) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempText, setTempText] = useState(data.text);
    const [finalText, setFinalText] = useState(data.date)

    const handleSave = () => {
        setFinalText(tempText);
        setIsEditing(false);
    };

    return (
        <div className="todo-item">
            <div className="todo-content">
                <h3>{data.name}</h3>
                <span className="type">{data.type}</span>
                {isLoggedIn && (isEditing ? (
                    <div className="edit-mode">
                        <input type="date"
                            value={tempText}
                            onChange={(e) => setTempText(e.target.value)}
                        />
                        <button className="save-btn" onClick={handleSave}>완료</button>
                    </div>
                    
                ) : (
                    <strong className="todo-text">{finalText}</strong>
                )
                    
                )}
            </div>

            {isLoggedIn && !isEditing && (
                <div className="admin-actions">
                    <button className="edit-btn" onClick={() => setIsEditing(true)}>수정</button>
                    <button className="delete-btn" onClick={() => onDelete(data.id)}>삭제</button>
                </div>
            )}
        </div>
    )
}

export default SportsItem