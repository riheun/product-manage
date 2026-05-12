import { useState } from "react";
import './TodoItem.css';

function TodoItem({data, onDelete, isLoggedIn}) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempText, setTempText] = useState(data.text);
    const [finalText, setFinalText] = useState(data.text);

    const handleSave = () => {
        setFinalText(tempText);
        setIsEditing(false);
    };

    return (
        <div className="todo-item">
            <div className="todo-content">
                {isEditing ? (
                    <div className="edit-mode">
                        <input type="text"
                            value={tempText}
                            onChange={(e) => setTempText(e.target.value)}
                        />
                        <button className="save-btn" onClick={handleSave}>완료</button>
                    </div>
                ) : (
                    <span className="todo-text">{finalText}</span>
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

export default TodoItem;