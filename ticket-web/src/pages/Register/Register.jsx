import { useState } from 'react';
import { CreditCard, X, Smartphone, QrCode } from 'lucide-react';

function Register() {
  const [formData, setFormData] = useState({
    idNumber: '',
    birthDate: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showQRDialog, setShowQRDialog] = useState(false);
  const [qrCodeData, setQrCodeData] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // 清除相關錯誤
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // 身分證驗證
    const idRegex = /^[A-Z][12]\d{8}$/;
    if (!formData.idNumber.trim()) {
      newErrors.idNumber = '請輸入身分證號碼';
    } else if (!idRegex.test(formData.idNumber.trim().toUpperCase())) {
      newErrors.idNumber = '請輸入有效的身分證號碼格式';
    }

    // 生日驗證
    if (!formData.birthDate) {
      newErrors.birthDate = '請選擇生日';
    } else {
      const today = new Date();
      const birthDate = new Date(formData.birthDate);
      if (birthDate >= today) {
        newErrors.birthDate = '生日不能是今天或未來的日期';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatBirthDate = (dateString) => {
    // 將 YYYY-MM-DD 格式轉換為 YYYYMMDD
    return dateString.replace(/-/g, '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. 先檢查是否已經註冊過
      const checkResponse = await fetch('/api/check-registration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          idNumber: formData.idNumber.trim().toUpperCase(),
          birthDate: formData.birthDate
        }),
      });

      if (!checkResponse.ok) {
        throw new Error(`檢查註冊狀態 API 錯誤: ${checkResponse.status}`);
      }

      const checkData = await checkResponse.json();
      console.log('檢查註冊狀態回應:', checkData);

      // 如果已經註冊過，顯示提示並停止流程
      if (checkData.registered) {
        alert('此身分證號碼和生日已經註冊過博物資訊卡，請勿重複申請！');
        setIsSubmitting(false);
        return;
      }

      // 2. 如果沒有註冊過，呼叫政府錢包 API (通過後端代理)
      const walletResponse = await fetch('/api/wallet/qrcode/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          vcUid: "00000000_museum_card",
          fields: [
            {
              ename: "id_number",
              content: formData.idNumber.trim().toUpperCase()
            },
            {
              ename: "ad_birthday",
              content: formatBirthDate(formData.birthDate)
            }
          ]
        }),
      });
      console.log('walletResponse', walletResponse);
      if (!walletResponse.ok) {
        throw new Error(`政府錢包 API 錯誤: ${walletResponse.status}`);
      }

      const walletData = await walletResponse.json();
      console.log('政府錢包 API 回應:', walletData);

      // 檢查必要欄位
      if (!walletData.data.transactionId || !walletData.data.qrCode || !walletData.data.deepLink) {
        throw new Error('政府錢包 API 回應格式不正確');
      }

      // 3. 呼叫後端 API 記錄到資料庫
      const backendResponse = await fetch('/api/register-museum-card', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          idNumber: formData.idNumber.trim().toUpperCase(),
          birthDate: formData.birthDate,
          transactionId: walletData.data.transactionId
        }),
      });

      if (!backendResponse.ok) {
        throw new Error(`後端 API 錯誤: ${backendResponse.status}`);
      }

      const backendData = await backendResponse.json();
      console.log('後端 API 回應:', backendData);

      // 4. 顯示 QR Code 對話框
      setQrCodeData({
        transactionId: walletData.data.transactionId,
        qrCode: walletData.data.qrCode,
        deepLink: walletData.data.deepLink
      });
      setShowQRDialog(true);

    } catch (error) {
      console.error('註冊錯誤:', error);
      alert(`註冊失敗: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeDialog = () => {
    setShowQRDialog(false);
    setQrCodeData(null);
    // 重置表單
    setFormData({
      idNumber: '',
      birthDate: ''
    });
  };

  const copyDeepLink = () => {
    if (qrCodeData?.deepLink) {
      navigator.clipboard.writeText(qrCodeData.deepLink);
      alert('深層連結已複製到剪貼簿');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        {/* 標題區域 */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center mb-4">
            <CreditCard className="w-12 h-12 text-[#4D321D] mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">博物資訊卡註冊</h1>
          </div>
          <p className="text-gray-600">
            使用數位身分驗證申請博物資訊卡
          </p>
        </div>

        {/* 註冊表單 */}
        <div className="bg-white shadow-lg rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 身分證號碼 */}
            <div>
              <label htmlFor="idNumber" className="block text-sm font-medium text-gray-700 mb-2">
                身分證號碼 *
              </label>
              <input
                type="text"
                id="idNumber"
                name="idNumber"
                value={formData.idNumber}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4D321D] ${
                  errors.idNumber ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="請輸入身分證號碼 (例：A123456789)"
                maxLength="10"
              />
              {errors.idNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.idNumber}</p>
              )}
            </div>

            {/* 西元生日 */}
            <div>
              <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700 mb-2">
                西元生日 *
              </label>
              <input
                type="date"
                id="birthDate"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4D321D] ${
                  errors.birthDate ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="年/月/日"
                lang="zh-TW"
              />
              {errors.birthDate && (
                <p className="mt-1 text-sm text-red-600">{errors.birthDate}</p>
              )}
            </div>

            {/* 提交按鈕 */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#4D321D] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3d2818] focus:outline-none focus:ring-2 focus:ring-[#4D321D] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? '申請中...' : '申請博物資訊卡'}
              </button>
            </div>
          </form>
        </div>

        {/* 說明文字 */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            申請成功後，請使用手機掃描 QR Code<br />
            將博物資訊卡加入您的數位錢包
          </p>
        </div>
      </div>

      {/* QR Code 對話框 */}
      {showQRDialog && qrCodeData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <QrCode className="w-6 h-6 mr-2 text-[#4D321D]" />
                博物資訊卡申請成功
              </h2>
              <button
                onClick={closeDialog}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="text-center space-y-6">
              {/* QR Code 圖片 */}
              <div className="flex justify-center">
                <div className="p-4 bg-white border-2 border-gray-200 rounded-lg">
                  <img 
                    src={qrCodeData.qrCode} 
                    alt="博物資訊卡 QR Code" 
                    className="w-48 h-48"
                  />
                </div>
              </div>

              {/* 說明文字 */}
              <div className="space-y-3">
                <div className="flex items-center justify-center text-[#4D321D]">
                  <Smartphone className="w-5 h-5 mr-2" />
                  <span className="font-semibold">請使用手機掃描 QR Code</span>
                </div>
                <p className="text-sm text-gray-600">
                  掃描後將開啟數位錢包應用程式<br />
                  博物資訊卡將自動加入您的錢包中
                </p>
              </div>

              {/* 交易 ID */}
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">交易 ID</p>
                <p className="text-sm font-mono text-gray-700 break-all">
                  {qrCodeData.transactionId}
                </p>
              </div>

              {/* 操作按鈕 */}
              <div className="space-y-3">
                {/* 深層連結 */}
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-xs text-blue-600 mb-2 font-semibold">直接開啟數位錢包</p>
                  <a
                    href={qrCodeData.deepLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Smartphone className="w-4 h-4 mr-2" />
                    開啟數位錢包應用程式
                  </a>
                  <p className="text-xs text-blue-500 mt-1 text-center">
                    點擊後將自動跳轉到數位錢包
                  </p>
                </div>
                
                {/* <button
                  onClick={copyDeepLink}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                >
                  複製深層連結
                </button> */}
                <button
                  onClick={closeDialog}
                  className="w-full bg-[#4D321D] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#3d2818] transition-colors"
                >
                  完成
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;