import { useState } from "react";
import SportsItem from './components/SportsItem';
import './App.css';

function App(){
  const [currentView, setCurrentView] = useState("sports");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [userDB, setUserDB] = useState([
    {
      id: "junho",
      pw: "0125",
      name: "준호"
    },
    {
      id: "jinyoung",
      pw: "0922",
      name: "진영"
    }
  ]);

  const [inputId, setInputId] = useState("");
  const [inputPw, setInputPw] = useState("");
  const [inputName, setInputName] = useState("");

  const [sportsName, setSportsName] = useState("");
  const [sportsType, setSportsType] = useState("");
  const [sportsDate, setSportsDate] = useState("");
  const [sportsList, setSportsList] = useState([
    {
      id:1,
      name: "박진영",
      type: "수영",
      date: "2025-09-22",
      isDone: false
    }
  ]);

  const handleSignup = () => {
    if (!inputId || !inputPw || !inputName) return alert("모든 칸을 입력해 주세요!");

    const isExist = userDB.find((user) => user.id === inputId);
    if (isExist) return alert("이미 존재하는 아이디입니다.");

    const newUser = {id: inputId, pw: inputPw, name: inputName};
    setUserDB([...userDB, newUser]);

    alert("회원가입 성공! 로그인해주세요");
    setInputId(""); setInputPw(""); setInputName("");
    setCurrentView("login");
  };

  const handleLogin = () => {
    const user = userDB.find((u) => u.id === inputId && u.pw === inputPw);

    if (user) {
      setLoggedInUser(user);
      setInputId(""); setInputPw("");
      setCurrentView("sports");
    }
    else {
      alert("아이디 또는 비밀번호가 틀렸습니다.")
    }
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    alert("로그아웃 되었습니다.");
  };

  const addSports = () => {
    if (!sportsName) return;
    const newSports = {
      id: Date.now(),
      name: sportsName,
      type: sportsType,
      date: sportsDate,
      isDone: false
    };
    setSportsList([...sportsList, newSports]);
    setSportsName("");
  };

  const deleteSports = (targetId) => {
    setSportsList(sportsList.filter((sports) => sports.id !== targetId));
  };

  return (
    <div className="app-wrap">
      <header className="app-header">
        <h2>⚽ 스포츠 센터 회원 관리 프로그램 🏐</h2>
        <div className="auth-menu">
          {loggedInUser ? (
            <>
              <span className="welcome-msg">{loggedInUser.name} 관리자님 환영합니다.</span>
              <button className="logout-btn" onClick={handleLogout}>로그아웃</button>
            </>
          ) : (
            <button className="login-nav-btn" onClick={() => setCurrentView("login")}>관리자 로그인</button>
          )}
        </div>
      </header>

      {currentView === "sports" && (
        <div className="view-container">
          <div className="input-box">
            <input type="text"
            placeholder="이름"
            value={sportsName}
            onChange={(e) => setSportsName(e.target.value)}
            />
            <select name="" id="" placeholder="종목" value={sportsType} onChange={(e) => setSportsType(e.target.value)}>
              <option value="수영">수영</option>
              <option value="휘트니스">휘트니스</option>
              <option value="요가">요가</option>
              <option value="테니스">테니스</option>
            </select>
            <input type="date"
            placeholder="가입일"
            value={sportsDate}
            onChange={(e) => setSportsDate(e.target.value)}
            />
            <button className="add-btn" onClick={addSports}>등록</button>
          </div>

          <div className="todo-board">
            {sportsList.map((sports) => (
              <SportsItem
                key={sports.id}
                data={sports}
                onDelete={deleteSports}
                isLoggedIn={loggedInUser !== null}
              />
            ))}
          </div>
        </div>

      )}

      {currentView === "login" && (
        <div className="auth-box">
          <h3>관리자 로그인</h3>
          <div className="login-box">
            <button className="login-box-1-1">로그인</button>
            <button className="login-box-2" onClick={() => setCurrentView("signup")}>회원 가입</button>
          </div>
          <input type="text" placeholder="아이디" value={inputId} onChange={(e) => setInputId(e.target.value)}/>
          <input type="password" placeholder="비밀번호" value={inputPw} onChange={(e) => setInputPw(e.target.value)}/>
          <button className="primary-btn" onClick={handleLogin}>로그인</button>
          <span className="text-btn" onClick={() => setCurrentView("sports")}>메인으로 돌아가기</span>
        </div>
      )}

      {currentView === "signup" && (
        <div className="auth-box">
          <h3>관리자 등록</h3>
          <div className="login-box">
            <button className="login-box-1" onClick={() => setCurrentView("login")}>로그인</button>
            <button className="login-box-2-1" onClick={() => setCurrentView("signup")}>회원 가입</button>
          </div>
          <input type="text" placeholder="아이디" value={inputId} onChange={(e) => setInputId(e.target.value)}/>
          <input type="password" placeholder="비밀번호" value={inputPw} onChange={(e) => setInputPw(e.target.value)}/>
          <input type="text" placeholder="이름" value={inputName} onChange={(e) => setInputName(e.target.value)}/>
          <button className="primary-btn" onClick={handleSignup}>가입하기</button>
          <span className="text-btn" onClick={() => setCurrentView("sports")}>메인으로 돌아가기</span>
        </div>
      )}
    </div>
  );

}

export default App;