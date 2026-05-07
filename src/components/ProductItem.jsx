import { useState } from "react";
import './ProductItem.css';

function ProductItem({data, onDelete, onUpdateNum, onUpdatePost}){
    const [isEditing, setIsEditing] = useState(false);
    const [tempPost, setTempPost] = useState(data.post);

    const [addNumInput, setAddNumInput] = useState("");

    const progressPercent = Math.floor((data.restNum / data.totalNum) * 100);

    const handleSavePost = () => {
        onUpdatePost(data.id, tempPost);
        setIsEditing(false);
    };

    const handleAddNum = () => {
        if (!addNumInput) return;
        onUpdateNum(data.id, addNumInput);
        setAddNumInput("");
    }

    return (
        <div className="product-card">
            <div className="product-content">
                <div className="product-title">
                    <h3>{data.title}</h3>
                    <button className="delete-btn" onClick={() => onDelete(data.id)}>삭제</button>
                </div>
                
                <div className="product-post">
                    <h4>상품관리 전달사항</h4>
                    <div className="post-area">
                        {isEditing ? (
                            <div className="edit-box">
                                <textarea value={tempPost} onChange={(e) => setTempPost(e.target.value)} placeholder="상품관리 전달사항을 알려주세요."/>
                                <button className="save-btn" onClick={handleSavePost}>저장</button>
                            </div>
                        ) : (
                            <div className="manage-box">
                                <p className="post-text">
                                    {data.post || "아직 전달사항이 없습니다."}
                                </p>
                                <button className="edit-btn" onClick={() => setIsEditing(true)}>등록하기</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="product-img">
                <img src={data.imgUrl} alt="상품 이미지" className="product-cover" />
            </div>
            
            <div className="progress-area">
                <div className="progress-text">
                    <span>재고: {progressPercent}%</span>
                    <span>{data.restNum} / {data.totalNum} 개</span>
                </div>
                <div className="progress-bg">
                    <div className="progress-fill" style={{width: `${progressPercent}%`}}></div>
                </div>

                {data.restNum <= data.totalNum && (
                    <div className="add-num-box">
                        <input type="number" placeholder="오늘 판매 수량" value={addNumInput} onChange={(e) => setAddNumInput(e.target.value)} />
                        <button onClick={handleAddNum}>판매</button>
                    </div>
                )}
            </div>
            
        </div>
    )
}

export default ProductItem;