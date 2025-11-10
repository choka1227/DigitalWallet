import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";
import { 
  validateComprehensiveEligibility, 
  requiresRegionalVerification, 
  requiresAgeVerification 
} from "../utils/idRegionValidator";

function VerificationDialog({ isOpen, ticket, onSuccess, onCancel, currentRegion }) {
  const [qrCodeData, setQrCodeData] = useState(null);
  const [verificationId, setVerificationId] = useState(null);
  const [verificationStatus, setVerificationStatus] = useState("pending"); // "pending", "success", "failed", "ineligible"
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [authUri, setAuthUri] = useState(null);
  const [verifiedUserData, setVerifiedUserData] = useState(null); // 新增：儲存驗證成功的用戶資料
  const [eligibilityResult, setEligibilityResult] = useState(null); // 新增：儲存地區驗證結果
  const [countdown, setCountdown] = useState(0); // 新增：倒數計時
  const [initialCountdown, setInitialCountdown] = useState(0); // 新增：初始倒數時間

  useEffect(() => {
    if (isOpen && ticket) {
      generateQRCode();
    }
  }, [isOpen, ticket]);

  // 倒數計時效果
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [countdown]);

  const generateQRCode = async () => {
    setLoading(true);
    setVerificationStatus("pending");

    try {
      // 調用後端驗證 QR Code 生成 API
      const response = await fetch('/api/verification/qrcode', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`後端 API 調用失敗: ${response.status}`);
      }

      const data = await response.json();
      console.log('後端驗證 API 回應:', data);

      // 檢查回應格式
      if (!data.success || !data.transactionId || !data.qrcodeImage || !data.authUri) {
        throw new Error('後端 API 回應格式不正確');
      }

      // 設定 QR Code 相關資料
      setVerificationId(data.transactionId);
      setQrCodeData(data.qrcodeImage);
      setAuthUri(data.authUri);
      setLoading(false);

    } catch (error) {
      console.error("生成驗證 QR Code 失敗:", error);
      setVerificationStatus("failed");
      setLoading(false);
    }
  };

  const checkVerificationStatus = async () => {
    if (!verificationId) return;

    setChecking(true);

    try {
      // 調用後端獲取驗證結果 API
      const response = await fetch('/api/verification/result', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          transactionId: verificationId
        }),
      });

      if (!response.ok) {
        throw new Error(`獲取驗證結果失敗: ${response.status}`);
      }

      const data = await response.json();
      console.log('驗證結果回應:', data);

      if (data.success && data.verifyResult) {
        // 驗證成功，顯示驗證資料
        console.log('驗證成功，用戶資料:', data.data);
        
        // 提取身分資料
        let idNumber = '';
        let birthday = '';
        
        if (data.data && data.data.length > 0) {
          const claims = data.data[0].claims || [];
          const idClaim = claims.find(claim => claim.ename === 'id_number');
          const birthdayClaim = claims.find(claim => claim.ename === 'ad_birthday');
          
          idNumber = idClaim ? idClaim.value : '';
          birthday = birthdayClaim ? birthdayClaim.value : '';
        }
        
        // 保存驗證資料
        const userData = {
          idNumber: idNumber,
          birthday: birthday
        };
        setVerifiedUserData(userData);
        
        // 檢查是否需要地區或年齡驗證
        const needsRegionalVerification = requiresRegionalVerification(ticket);
        const needsAgeVerification = requiresAgeVerification(ticket);
        
        if ((needsRegionalVerification && currentRegion) || needsAgeVerification) {
          // 執行綜合驗證
          const eligibility = validateComprehensiveEligibility(idNumber, birthday, ticket, currentRegion);
          setEligibilityResult(eligibility);
          
          if (eligibility.isValid) {
            setVerificationStatus("success");
            // 設定倒數計時（10秒）
            setInitialCountdown(10);
            setCountdown(10);
            // 驗證通過，傳遞成功結果
            setTimeout(() => {
              onSuccess({
                verified: true,
                transactionId: data.transactionId,
                userData: userData,
                eligibility: eligibility,
                fullData: data.data
              });
            }, 10000);
          } else {
            setVerificationStatus("ineligible");
            // 驗證不符合，不能購買
          }
        } else {
          // 不需要地區驗證，直接成功
          setVerificationStatus("success");
          // 設定倒數計時（3秒）
          setInitialCountdown(3);
          setCountdown(3);
          setTimeout(() => {
            onSuccess({
              verified: true,
              transactionId: data.transactionId,
              userData: userData,
              fullData: data.data
            });
          }, 3000);
        }
      } else {
        // 驗證失敗或尚未完成
        alert("尚未完成驗證，請先掃描 QR Code 或點擊連結進行身分驗證");
      }
    } catch (error) {
      console.error("檢查驗證狀態失敗:", error);
      alert("檢查驗證狀態時發生錯誤，請稍後再試");
    } finally {
      setChecking(false);
    }
  };

  const checkVerificationStatusMock = async () => {
    if (!verificationId) return;

    setChecking(true);

    setTimeout(() => {
      const isVerified = Math.random() > 0.5;

      if (isVerified) {
        setVerificationStatus("success");
        setTimeout(() => {
          onSuccess();
        }, 1500);
      } else {
        alert("尚未完成驗證，請先掃描 QR Code 進行身分驗證");
      }

      setChecking(false);
    }, 1000);
  };

  const handleRetry = () => {
    setQrCodeData(null);
    setVerificationId(null);
    setAuthUri(null);
    setVerifiedUserData(null);
    setEligibilityResult(null);
    setCountdown(0);
    setInitialCountdown(0);
    setVerificationStatus("pending");
    generateQRCode();
  };

  if (!isOpen || !ticket) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="w-96 bg-white p-6 rounded-lg shadow-lg">
        <div className="flex justify-center items-center mb-4 relative">
          <h2 className="text-xl font-bold">身分驗證</h2>
          <button
            onClick={onCancel}
            className="absolute right-0 text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="text-center mb-4">
          <span className="text-center text-gray-500 text-sm block">
            {(() => {
              const needsRegional = requiresRegionalVerification(ticket);
              const needsAge = requiresAgeVerification(ticket);
              
              if (needsRegional && needsAge) {
                return "此票券需要身分驗證、地區資格與年齡確認，請掃描 QR Code 進行驗證";
              } else if (needsRegional) {
                return "此票券需要身分驗證與地區資格確認，請掃描 QR Code 進行驗證";
              } else if (needsAge) {
                return "此票券需要身分驗證與年齡確認，請掃描 QR Code 進行驗證";
              } else {
                return "此票券需要身分驗證，請掃描此 QR Code 進行驗證後才能加入購物車";
              }
            })()}
          </span>
        </div>

        {/* 重新生成按鈕 - 在所有狀態下都顯示（除了正在載入時） */}
        {!loading && (
          <div className="flex justify-center mt-4 mb-3">
            <button
              onClick={handleRetry}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              disabled={loading}
            >
              重新生成 QR Code
            </button>
          </div>
        )}

        <div className="flex justify-center mb-4">
          {loading ? (
            <div className="flex flex-col items-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500 mb-2" />
              <span className="text-gray-600 text-sm">產生驗證碼中...</span>
            </div>
          ) : qrCodeData && verificationStatus === "pending" ? (
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 border border-gray-200 rounded-lg">
                <img 
                  src={qrCodeData} 
                  alt="身分驗證 QR Code" 
                  className="w-48 h-48"
                  style={{ maxWidth: "200px", height: "auto" }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                驗證 ID: {verificationId}
              </p>
              {authUri && (
                <div className="mt-3 text-center">
                  <a
                    href={authUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
                  >
                    直接開啟驗證
                  </a>
                  <p className="text-xs text-blue-500 mt-1">
                    點擊直接開啟身分驗證流程
                  </p>
                </div>
              )}
            </div>
          ) : verificationStatus === "success" ? (
            <div className="flex flex-col items-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <svg
                  className="w-8 h-8 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <p className="text-green-600 font-medium">驗證成功！</p>
              {eligibilityResult && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg space-y-2">
                  <p className="text-xs text-green-600 font-semibold mb-1">驗證結果：</p>
                  <p className="text-sm text-green-700">{eligibilityResult.message}</p>
                  
                  {eligibilityResult.ageResult && (
                    <div className="text-xs text-green-600 border-t border-green-200 pt-2">
                      <span className="font-medium">年齡驗證：</span>
                      {eligibilityResult.ageResult.age}歲 
                      {eligibilityResult.ageResult.requirement && 
                        ` (${eligibilityResult.ageResult.requirement.type})`
                      }
                    </div>
                  )}
                  
                  {eligibilityResult.regionalResult && (
                    <div className="text-xs text-green-600 border-t border-green-200 pt-2">
                      <span className="font-medium">地區驗證：</span>
                      {eligibilityResult.regionalResult.userRegion && 
                        `歸屬${eligibilityResult.regionalResult.userRegion}地區`
                      }
                    </div>
                  )}
                </div>
              )}
              {verifiedUserData && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 font-semibold mb-1">驗證身分資料：</p>
                  <p className="text-sm text-gray-700">
                    身分證號：{verifiedUserData.idNumber}
                  </p>
                  <p className="text-sm text-gray-700">
                    生日：{verifiedUserData.birthday ? 
                      `${verifiedUserData.birthday.slice(0,4)}/${verifiedUserData.birthday.slice(4,6)}/${verifiedUserData.birthday.slice(6,8)}` 
                      : ''}
                  </p>
                </div>
              )}
              <div className="mt-4 text-center">
                {countdown > 0 ? (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-lg">{countdown}</span>
                      </div>
                      <span className="text-blue-700 font-medium">秒後自動加入購物車</span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2 mb-3">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-linear"
                        style={{ 
                          width: `${((initialCountdown - countdown) / initialCountdown) * 100}%` 
                        }}
                      ></div>
                    </div>
                    <button
                      onClick={() => {
                        setCountdown(0);
                        onSuccess({
                          verified: true,
                          transactionId: verificationId,
                          userData: verifiedUserData,
                          eligibility: eligibilityResult,
                          fullData: []
                        });
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      立即加入購物車
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">即將加入購物車...</p>
                )}
              </div>
            </div>
          ) : verificationStatus === "ineligible" ? (
            <div className="flex flex-col items-center py-8">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                <svg
                  className="w-8 h-8 text-orange-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <p className="text-orange-600 font-medium">資格不符</p>
              {eligibilityResult && (
                <div className="mt-3 p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm text-orange-700 text-center">{eligibilityResult.message}</p>
                </div>
              )}
              {verifiedUserData && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 font-semibold mb-1">您的身分資料：</p>
                  <p className="text-sm text-gray-700">
                    身分證號：{verifiedUserData.idNumber}
                  </p>
                </div>
              )}
              <div className="mt-4 flex gap-2">
                <button
                  onClick={onCancel}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  返回選票
                </button>
              </div>
            </div>
          ) : verificationStatus === "failed" ? (
            <div className="flex flex-col items-center py-8">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-2">
                <svg
                  className="w-8 h-8 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <p className="text-red-600 font-medium">驗證失敗</p>
              <p className="text-sm text-gray-600 mt-1">請使用下方的重新生成按鈕重試</p>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col bg-gray-100 p-4 rounded-lg mb-6 items-center">
          <p className="text-xs mb-2 text-gray-500">待驗證票券：</p>
          <p className="text-sm font-bold text-gray-700">
            {ticket.ticketName || ticket.name} x {ticket.number}
          </p>
        </div>

        {!loading && verificationStatus === "pending" && (
          <div className="flex gap-3">
            <button
              className="flex items-center justify-center w-full rounded-lg p-3  disabled:opacity-50"
              style={{ backgroundColor: "#5A300A" }}
              onClick={checkVerificationStatus} // 使用實際的驗證狀態檢查
              disabled={checking}
            >
              {checking ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                  <span className="text-white font-bold">檢查驗證中...</span>
                </>
              ) : (
                <span className="text-white font-bold">
                  驗證並加入購物車
                </span>
              )}
            </button>
          </div>
        )}

        
      </div>
    </div>
  );
}

export default VerificationDialog;
