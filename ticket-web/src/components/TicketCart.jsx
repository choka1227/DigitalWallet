import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Trash2, Check } from "lucide-react";
import { useCart } from "../contexts/CartContext";

function TicketCart() {
  const { cartItems, removeFromCart, getTotalAmount, getTotalItems, clearCart } =
    useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const isEmpty = cartItems.length === 0;

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    // 模擬結帳處理時間
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      
      // 顯示購買成功訊息
      console.log('購買成功！購買的票券：', cartItems);
      
      // 清空購物車
      clearCart();
      
      // 3秒後回到首頁
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }, 2000);
  };

  // 如果顯示成功畫面
  if (showSuccess) {
    return (
      <div className="bg-white p-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-bold text-green-600 mb-2">
            🎉 購買成功！
          </h3>
          <p className="text-gray-600 mb-2">
            您的票券已購買完成
          </p>
          <p className="text-sm text-gray-500 mb-4">
            訂單編號：#{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
          <div className="bg-green-50 p-3 rounded-lg mb-4">
            <p className="text-sm text-green-700">
              📧 電子票券已發送至您的信箱
            </p>
            <p className="text-sm text-green-700">
              📱 可使用手機出示票券入場
            </p>
          </div>
          <p className="text-sm text-gray-500">
            3秒後將自動返回首頁...
          </p>
          <button
            onClick={() => navigate('/')}
            className="mt-3 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            立即返回首頁
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-white p-6">
      <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-4">
        <ShoppingCart className="w-6 h-6 text-gray-700" />
        <h2 className="text-xl font-bold text-gray-900">購物車</h2>
      </div>

      {isEmpty ? (
        <div className="text-center py-8">
          <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            購物車是空的
          </h3>
          <p className="text-gray-500">請選擇票劵並加入購物車</p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.ticketId || item.id} className="flex justify-between items-center">
                <div className="flex flex-col">
                  <h5 className="text-black font-bold">{item.ticketName || item.name}</h5>
                  <span className="text-black text-sm">
                    NT$ {item.price} x {item.number}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600 font-bold mx-2 ">
                    NT$ {item.price * item.number}
                  </span>
                  <button onClick={() => removeFromCart(item.ticketId || item.id)}>
                    <Trash2 className="w-4 h-4  text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <hr className="border-t border-gray-200 my-4" />

          <div className="flex justify-between items-center font-bold text-black">
            <div className="flex flex-col">
              <span>總計</span>
              <span className="mt-2 text-gray-700 text-sm">
                共 {getTotalItems()} 張票劵
              </span>
            </div>
            <span>NT$ {getTotalAmount()}</span>
          </div>
          <button
            className="flex items-center justify-center w-full rounded-lg p-3 mt-6 disabled:opacity-50"
            style={{ backgroundColor: "#5A300A" }}
            onClick={handleCheckout}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                <span className="text-white font-bold">處理中...</span>
              </>
            ) : (
              <span className="text-white font-bold">前往結帳</span>
            )}
          </button>
        </>
      )}
    </div>
  );
}

export default TicketCart;
