import { use, useState } from "react";
import ProductItem from './components/ProductItem';
import './App.css';

function App(){
  const [title, setTitle] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [totalNum, setTotalNum] = useState("");
  const [post, setPost] = useState("");

  const [productList, setProductList] = useState([
    {
      id: 1,
      title: "비틀즈 사워",
      imgUrl: "https://search.pstatic.net/common/?src=http%3A%2F%2Fshopping.phinf.naver.net%2Fmain_5938941%2F59389417330.20260325183930.jpg&type=sc960_832",
      totalNum: 140,
      restNum: 72,
      post: "신 간식입니다. 주의하세요!"
    },
    {
      id: 2,
      title: "투게더",
      imgUrl: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5562%2F2025%2F05%2F09%2F0000039227_001_20250509144217288.jpg&type=sc960_832",
      totalNum: 500,
      restNum: 246,
      post: "인기 많은 상품이니 빨리 사세요!!"
    }
  ]);

  const addProduct = () => {
    if (!title || !imgUrl || !totalNum) {
      alert("상품명, 상품이미지, 재고수량은 꼭 입력해 주세요!!");
      return;
    }

    const newProduct = {
      id: Date.now(),
      title: title,
      imgUrl: imgUrl || "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjAyMDJfMTIw%2FMDAxNzcwMDM2MjUxNTU0.ohQ4FbOIhV-b8Qtw5n0N-XBn6dTojriEWVYvBiWnanYg.a6xXWGLRr0VwD6LX9VjMGMK4HPEVGvlR8SYhNw_mJE4g.JPEG%2F714D175C%25A3%25AD8523%25A3%25AD419D%25A3%25ADAB8F%25A3%25ADCE1F3E9A1569.jpg&type=sc960_832",
      totalNum: Number(totalNum),
      restNum: Number(totalNum),
      post: post
    };

    setProductList([...productList, newProduct]);
    setTitle(""); setImgUrl(""); setTotalNum(""); setPost("");
  };

  const deleteProduct = (targetId) => {
    setProductList(productList.filter((product) => product.id !== targetId));
  };

  const updateRestNum = (targetId, sellNum) => {
    setProductList(productList.map((product) => {
      if (product.id === targetId) {
        const newRestNum = Math.min(product.totalNum, product.restNum - Number(sellNum));
        return {...product, restNum: newRestNum};
      }
      return product;
    }));
  };

  const updatePost = (targetId, newPost) => {
    setProductList(productList.map((product) => {
      if (product.id === targetId) {
        return {...product, post: newPost};
      }
      return product;
    }));
  };

  return (
    <div className="app-wrap">
      <h2>🛒 매장 관리 프로그램 🛒</h2>

      <div className="input-box">
        <input type="text" placeholder="상품명" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input type="text" placeholder="상품 이미지 (URL)" value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} />
        <input type="number" placeholder="재고수량" value={totalNum} onChange={(e) => setTotalNum(e.target.value)} />
        <input type="text" placeholder="상품관리 전달사항" value={post} onChange={(e) => setPost(e.target.value)} />
        <button onClick={addProduct}>등록하기</button>
      </div>

      <div className="product-board">
        {productList.map((product) => (
          <ProductItem key={product.id} data={product} onDelete={deleteProduct} onUpdateNum={updateRestNum} onUpdatePost = {updatePost}  />
        ))}
      </div>
    </div>
  );
}

export default App;