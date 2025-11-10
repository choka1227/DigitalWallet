import React, { useState } from 'react';
import { 
  validateIdFormat, 
  getRegionFromId, 
  validateComprehensiveEligibility,
  requiresRegionalVerification,
  requiresAgeVerification,
  getRegionDisplayName,
  getAllRegionMappings,
  calculateAge,
  getAgeRequirement
} from '../utils/idRegionValidator';

function RegionalVerificationDemo() {
  const [idNumber, setIdNumber] = useState('');
  const [birthday, setBirthday] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('north');
  const [verificationResult, setVerificationResult] = useState(null);

  // 示例票券
  const sampleTickets = [
    {
      ticketId: 'regular-1',
      ticketName: '成人票',
      price: 100,
      description: '一般成人門票'
    },
    {
      ticketId: 'preferential-1', 
      ticketName: '優待票',
      price: 50,
      description: '當地居民優惠門票'
    },
    {
      ticketId: 'student-1',
      ticketName: '學生票',
      price: 60,
      description: '適用於12-22歲學生'
    },
    {
      ticketId: 'child-1',
      ticketName: '兒童票',
      price: 40,
      description: '適用於6-12歲兒童'
    },
    {
      ticketId: 'senior-1',
      ticketName: '敬老票',
      price: 30,
      description: '適用於65歲以上長者'
    },
    {
      ticketId: 'local-student-1',
      ticketName: '在地學生票',
      price: 25,
      description: '當地學生專屬優惠'
    }
  ];

  const regions = [
    { id: 'north', name: '北部博物館' },
    { id: 'central', name: '中部博物館' },
    { id: 'south', name: '南部博物館' },
    { id: 'east', name: '東部博物館' }
  ];

  const handleVerification = (ticket) => {
    if (!validateIdFormat(idNumber)) {
      setVerificationResult({
        ticket: ticket.ticketName,
        status: 'error',
        message: '身分證號碼格式不正確'
      });
      return;
    }

    // 檢查是否需要生日
    if (requiresAgeVerification(ticket) && !birthday) {
      setVerificationResult({
        ticket: ticket.ticketName,
        status: 'error',
        message: '此票券需要年齡驗證，請輸入生日'
      });
      return;
    }

    const result = validateComprehensiveEligibility(idNumber, birthday, ticket, selectedRegion);
    setVerificationResult({
      ticket: ticket.ticketName,
      status: result.isValid ? 'success' : (result.requiresRegionalVerification || result.requiresAgeVerification ? 'failed' : 'no-verification'),
      ...result
    });
  };

  const regionMappings = getAllRegionMappings();

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center mb-8">身分證地區與年齡驗證系統</h1>
      
      {/* 輸入區域 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">驗證設定</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              身分證號碼
            </label>
            <input
              type="text"
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value.toUpperCase())}
              placeholder="請輸入身分證號碼 (例: A123456789)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={10}
            />
            {idNumber && (
              <div className="mt-2 text-sm">
                {validateIdFormat(idNumber) ? (
                  <div className="text-green-600">
                    <span className="font-medium">✓ 格式正確</span>
                    {(() => {
                      const regionInfo = getRegionFromId(idNumber);
                      return regionInfo ? (
                        <span className="ml-2">
                          歸屬地區: {regionInfo.city} ({getRegionDisplayName(regionInfo.region)})
                        </span>
                      ) : null;
                    })()}
                  </div>
                ) : (
                  <span className="text-red-600">✗ 格式不正確</span>
                )}
              </div>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              生日
            </label>
            <input
              type="date"
              value={birthday ? `${birthday.slice(0,4)}-${birthday.slice(4,6)}-${birthday.slice(6,8)}` : ''}
              onChange={(e) => {
                const date = e.target.value.replace(/-/g, '');
                setBirthday(date);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {birthday && (
              <div className="mt-2 text-sm text-gray-600">
                年齡: {calculateAge(birthday)}歲
              </div>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              博物館地區
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {regions.map(region => (
                <option key={region.id} value={region.id}>
                  {region.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 票券測試區域 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">票券驗證測試</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sampleTickets.map(ticket => (
            <div key={ticket.ticketId} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <h3 className="font-medium">{ticket.ticketName}</h3>
                {requiresRegionalVerification(ticket) && (
                  <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs">
                    地區限定
                  </span>
                )}
                {requiresAgeVerification(ticket) && (
                  <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">
                    年齡限制
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-2">{ticket.description}</p>
              
              {/* 顯示年齡要求 */}
              {requiresAgeVerification(ticket) && (() => {
                const ageReq = getAgeRequirement(ticket);
                return ageReq ? (
                  <p className="text-xs text-blue-600 mb-2">
                    {ageReq.maxAge 
                      ? `需要 ${ageReq.minAge}-${ageReq.maxAge}歲` 
                      : `需要 ${ageReq.minAge}歲以上`
                    }
                  </p>
                ) : null;
              })()}
              
              <p className="text-lg font-bold text-blue-600 mb-3">NT$ {ticket.price}</p>
              <button
                onClick={() => handleVerification(ticket)}
                disabled={!idNumber || (requiresAgeVerification(ticket) && !birthday)}
                className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                驗證購買資格
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 驗證結果 */}
      {verificationResult && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">驗證結果</h2>
          <div className={`p-4 rounded-lg ${
            verificationResult.status === 'success' ? 'bg-green-50 border border-green-200' :
            verificationResult.status === 'failed' ? 'bg-red-50 border border-red-200' :
            verificationResult.status === 'no-verification' ? 'bg-blue-50 border border-blue-200' :
            'bg-red-50 border border-red-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`font-medium ${
                verificationResult.status === 'success' ? 'text-green-700' :
                verificationResult.status === 'failed' ? 'text-red-700' :
                verificationResult.status === 'no-verification' ? 'text-blue-700' :
                'text-red-700'
              }`}>
                票券: {verificationResult.ticket}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                verificationResult.status === 'success' ? 'bg-green-100 text-green-700' :
                verificationResult.status === 'failed' ? 'bg-red-100 text-red-700' :
                verificationResult.status === 'no-verification' ? 'bg-blue-100 text-blue-700' :
                'bg-red-100 text-red-700'
              }`}>
                {verificationResult.status === 'success' ? '✓ 可購買' :
                 verificationResult.status === 'failed' ? '✗ 不可購買' :
                 verificationResult.status === 'no-verification' ? '✓ 無需驗證' :
                 '✗ 錯誤'}
              </span>
            </div>
            <p className={`text-sm ${
              verificationResult.status === 'success' ? 'text-green-600' :
              verificationResult.status === 'failed' ? 'text-red-600' :
              verificationResult.status === 'no-verification' ? 'text-blue-600' :
              'text-red-600'
            }`}>
              {verificationResult.message}
            </p>
            
            {/* 顯示詳細驗證結果 */}
            {verificationResult.ageResult && (
              <div className="mt-2 text-xs text-gray-600 bg-gray-50 p-2 rounded">
                <div className="font-medium text-gray-700 mb-1">年齡驗證詳情：</div>
                <div>年齡: {verificationResult.ageResult.age}歲</div>
                {verificationResult.ageResult.requirement && (
                  <div>
                    要求: {verificationResult.ageResult.requirement.type} (
                    {verificationResult.ageResult.requirement.maxAge 
                      ? `${verificationResult.ageResult.requirement.minAge}-${verificationResult.ageResult.requirement.maxAge}歲`
                      : `${verificationResult.ageResult.requirement.minAge}歲以上`
                    })
                  </div>
                )}
              </div>
            )}
            
            {verificationResult.regionalResult && (
              <div className="mt-2 text-xs text-gray-600 bg-gray-50 p-2 rounded">
                <div className="font-medium text-gray-700 mb-1">地區驗證詳情：</div>
                <div>
                  用戶地區: {verificationResult.regionalResult.userRegion ? getRegionDisplayName(verificationResult.regionalResult.userRegion) : '未知'} | 
                  票券地區: {getRegionDisplayName(verificationResult.regionalResult.ticketRegion)}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 地區對照表 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">身分證字母地區對照表</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(regionMappings).map(([letter, info]) => (
            <div key={letter} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
              <span className="font-mono font-bold text-blue-600">{letter}</span>
              <span className="text-sm">{info.city}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                info.region === 'north' ? 'bg-blue-100 text-blue-700' :
                info.region === 'central' ? 'bg-green-100 text-green-700' :
                info.region === 'south' ? 'bg-orange-100 text-orange-700' :
                'bg-purple-100 text-purple-700'
              }`}>
                {getRegionDisplayName(info.region)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RegionalVerificationDemo;