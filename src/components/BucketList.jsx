import './BucketList.css';

function BucketList({data, onDelete, onToggle}){
    return (
        <div className={`todo-item ${data.isDone ? "done" : ""}`}>
            <div className="todo-content" onClick={() => onToggle(data.id)}>
                <span className="checkbox">
                    {data.isDone ? "✈️" : "🧳"}
                </span>
                <div className="todo-box">
                    <div className="todo-here">
                        <p className="todo-country">📍{data.country}</p>
                        <p className="todo-text">- {data.region}</p>
                    </div>
                    <p className="todo-activity">{data.activity}</p>
                </div>
                
            </div>
            <button className="delete-btn" onClick={() => onDelete(data.id)}>취소</button>
        </div>
    );
}

export default BucketList;