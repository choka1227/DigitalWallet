import { useState, useEffect } from "react";
import { Minus, Plus, ShoppingCart, MapPin, AlertCircle, Calendar } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import VerificationDialog from "./VerificationDialog";
import { requiresRegionalVerification, requiresAgeVerification, getAgeRequirement } from "../utils/idRegionValidator";

function TicketList() {
  const [regionsData, setRegionsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedMuseum, setSelectedMuseum] = useState(null);
  const [tickets, setTickets] = useState({});
  const [showVerificationDialog, setShowVerificationDialog] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const { addToCart } = useCart();

  // 從 API 載入博物館資料
  useEffect(() => {
    const fetchMuseumsData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // 使用相對路徑避免 CORS 問題
        const response = await fetch('/api/museums');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Fetched museums data:', data);
        setRegionsData(data);
        
        // 設定預設選擇的地區為第一個可用地區
        if (data.length > 0) {
          setSelectedRegion(data[0].regionId);
        }
        
      } catch (err) {
        setError(err.message);
        console.error('載入博物館資料失敗:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMuseumsData();
  }, []);

  // 初始化票券數量
  const initializeTickets = () => {
    const initializedTickets = {};
    regionsData.forEach(region => {
      region.museums?.forEach(museum => {
        museum.tickets?.forEach(ticket => {
          initializedTickets[ticket.ticketId] = { ...ticket };
        });
      });
    });
    return initializedTickets;
  };

  // 當博物館資料載入後，初始化票券狀態
  useEffect(() => {
    if (regionsData.length > 0 && Object.keys(tickets).length === 0) {
      setTickets(initializeTickets());
    }
  }, [regionsData]);

  const increaseNumber = (ticketId) => {
    setTickets(prev => ({
      ...prev,
      [ticketId]: {
        ...prev[ticketId],
        number: (prev[ticketId]?.number || 0) + 1
      }
    }));
  };

  const decreaseNumber = (ticketId) => {
    setTickets(prev => ({
      ...prev,
      [ticketId]: {
        ...prev[ticketId],
        number: Math.max(0, (prev[ticketId]?.number || 0) - 1)
      }
    }));
  };

  const resetTicketNumber = (ticketId) => {
    setTickets(prev => ({
      ...prev,
      [ticketId]: {
        ...prev[ticketId],
        number: 0
      }
    }));
  };

  const handleAddToCart = (ticketId) => {
    const ticket = tickets[ticketId];
    if (ticket && ticket.number > 0) {
      if (ticket.requiresVerification) {
        setSelectedTicket(ticket);
        setShowVerificationDialog(true);
      } else {
        addToCart(ticket);
        resetTicketNumber(ticketId);
      }
    }
  };

  const handleVerificationSuccess = () => {
    if (selectedTicket) {
      addToCart(selectedTicket);
      resetTicketNumber(selectedTicket.ticketId);
      setShowVerificationDialog(false);
      setSelectedTicket(null);
    }
  };

  const handleVerificationCancel = () => {
    setShowVerificationDialog(false);
    setSelectedTicket(null);
  };

  const currentRegion = regionsData.find(region => region.regionId === selectedRegion);
  const currentMuseum = selectedMuseum && currentRegion
    ? currentRegion.museums?.find(m => m.museumId === selectedMuseum)
    : null;

  // 載入中狀態
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4D321D] mx-auto mb-4"></div>
          <p className="text-gray-600">載入博物館資料中...</p>
        </div>
      </div>
    );
  }

  // 錯誤狀態
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-600 mb-4">載入博物館資料失敗</p>
        <p className="text-red-500 text-sm mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          重新載入
        </button>
      </div>
    );
  }

  // 無資料狀態
  if (!regionsData || regionsData.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
        <p className="text-gray-600">目前沒有可用的博物館資料</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* 地區選擇 */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-black mb-4 flex items-center">
            <MapPin className="w-5 h-5 mr-2" style={{ color: "#4D321D" }} />
            選擇地區
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {regionsData.map((region) => (
              <button
                key={region.regionId}
                onClick={() => {
                  setSelectedRegion(region.regionId);
                  setSelectedMuseum(null);
                }}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedRegion === region.regionId
                    ? 'border-[#4D321D] bg-[#4D321D] text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-[#AC9784]'
                }`}
              >
                {region.regionName}
              </button>
            ))}
          </div>
        </div>

        {/* 博物館選擇 */}
        {currentRegion && (
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-black mb-4">
              {currentRegion.regionName} - 選擇博物館
            </h2>
            <div className="space-y-3">
              {currentRegion.museums?.length > 0 ? (
                currentRegion.museums.map((museum) => (
                  <button
                    key={museum.museumId}
                    onClick={() => setSelectedMuseum(
                      selectedMuseum === museum.museumId ? null : museum.museumId
                    )}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      selectedMuseum === museum.museumId
                        ? 'border-[#AC9784] bg-[#AC9784] text-white'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-[#AC9784]'
                    }`}
                  >
                    <h3 className="font-semibold">{museum.museumName}</h3>
                    <p className={`text-sm mt-1 ${
                      selectedMuseum === museum.museumId ? 'text-gray-100' : 'text-gray-500'
                    }`}>
                      {museum.tickets?.length || 0} 種票券類型
                    </p>
                  </button>
                ))
              ) : (
                <p key="no-museums" className="text-gray-500 text-center py-4">此地區暫無博物館資料</p>
              )}
            </div>
          </div>
        )}

        {/* 票券列表 */}
        {currentMuseum && currentMuseum.tickets && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-black">
              {currentMuseum.museumName} - 票券選擇
            </h2>
            {currentMuseum.tickets.map((ticket) => {
              const ticketState = tickets[ticket.ticketId] || ticket;
              return (
                <div
                  key={ticket.ticketId}
                  className="bg-white border border-gray-200 rounded-lg p-6"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="space-y-2">
                      <div className="flex items-baseline gap-4">
                        <h3 className="font-bold text-black text-2xl">
                          {ticket.ticketName}
                        </h3>
                        <h3
                          className="font-bold text-2xl"
                          style={{ color: "#4D321D" }}
                        >
                          NT$ {ticket.price}
                        </h3>
                        <div className="flex gap-2">
                          {requiresRegionalVerification(ticket) && (
                            <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              地區限定
                            </span>
                          )}
                          {requiresAgeVerification(ticket) && (
                            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              年齡限制
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-gray-400">{ticket.description}</p>
                      {(requiresRegionalVerification(ticket) || requiresAgeVerification(ticket)) && (
                        <div className="space-y-1">
                          {requiresRegionalVerification(ticket) && (
                            <p className="text-orange-600 text-sm font-medium">
                              此為優待票券，需要身分證地區驗證
                            </p>
                          )}
                          {requiresAgeVerification(ticket) && (() => {
                            const ageReq = getAgeRequirement(ticket);
                            return ageReq ? (
                              <p className="text-blue-600 text-sm font-medium">
                                {ageReq.type}：
                                {ageReq.maxAge 
                                  ? `適用於${ageReq.minAge}-${ageReq.maxAge}歲` 
                                  : `適用於${ageReq.minAge}歲以上`
                                }
                              </p>
                            ) : null;
                          })()}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-4 ml-6">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          className="p-2 hover:bg-gray-50 transition-colors"
                          onClick={() => decreaseNumber(ticket.ticketId)}
                        >
                          <Minus className="w-4 h-4 text-gray-600" />
                        </button>
                        <span className="px-4 py-2 min-w-[50px] text-center border-x border-gray-300">
                          {ticketState.number || 0}
                        </span>
                        <button
                          className="p-2 hover:bg-gray-50 transition-colors"
                          onClick={() => increaseNumber(ticket.ticketId)}
                        >
                          <Plus className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <button
                      className="flex items-center justify-center w-4/5 rounded-lg p-3 hover:opacity-90 transition-opacity disabled:opacity-50"
                      style={{ backgroundColor: "#AC9784" }}
                      onClick={() => handleAddToCart(ticket.ticketId)}
                      disabled={!ticketState.number || ticketState.number === 0}
                    >
                      <ShoppingCart className="w-5 h-5 text-white mr-2" />
                      <span className="text-white font-bold">加入購物車</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <VerificationDialog
        isOpen={showVerificationDialog}
        ticket={selectedTicket}
        currentRegion={selectedRegion}
        onSuccess={handleVerificationSuccess}
        onCancel={handleVerificationCancel}
      />
    </>
  );
}

export default TicketList;
