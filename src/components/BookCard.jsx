import { useState } from "react";
import './BookCard.css';

function BookCard({data, onDelete, onUpdatePages, onUpdateReview}){
    const [isEditing, setIsEditing] = useState(false);
    const [tempReview, setTempReview] = useState(data.review);

    const [addPageInput, setAddPageInput] = useState("");

    const progressPercent = Math.floor((data.readPages / data.totalPages) * 100);

    const handleSaveReview = () => {
        onUpdateReview(data.id, tempReview);
        setIsEditing(false);
    };

    const handleAddPages = () => {
        if (!addPageInput) return;
        onUpdatePages(data.id, addPageInput);
        setAddPageInput("");
    };

    return (
        <div className="book-card">
            <img src={data.imgUrl} alt="책 표지" className="book-cover" />

            <div className="book-info">
                <div className="title-area">
                    <h3>{data.title}</h3>
                    <button className="delete-btn" onClick={() => onDelete(data.id)}>삭제</button>
                </div>

                <div className="progress-area">
                    <div className="progress-text">
                        <span>진도율: {progressPercent}%</span>
                        <span>{data.readPages} / {data.totalPages} 쪽</span>
                    </div>
                    
                    <div className="progress-bg">
                        <div className="progress-fill" style={{width: `${progressPercent}%`}}></div>
                    </div>

                    {data.readPages < data.totalPages && (
                        <div className="add-page-box">
                            <input type="number"
                                placeholder="오늘 읽은 쪽수"
                                value={addPageInput}
                                onChange={(e) => setAddPageInput(e.target.value)} 
                            />
                            <button onClick={handleAddPages}>추가</button>
                        </div>
                    )}
                </div>

                <div className="review-area">
                    {isEditing ? (
                        <div className="edit-box">
                            <textarea
                                value={tempReview}
                                onChange={(e) => setTempReview(e.target.value)}
                                placeholder="어떤 내용이 인상 깊었나요?"
                            />
                            <button className="save-btn" onClick={handleSaveReview}>저장</button>
                        </div>
                    ) : (
                        <div className="read-box">
                            <p className="review-text">
                                {data.review || "아직 작성된 독후감이 없습니다."}
                            </p>
                            <button className="edit-btn" onClick={() => setIsEditing(true)
                            }>독후감 쓰기</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
};

export default BookCard;