package com.iisi.ticket_api.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

/**
 * 政府錢包驗證 API 代理控制器
 */
@RestController
@RequestMapping("/api/verification")
public class VerificationProxyController {

    private static final Logger logger = LoggerFactory.getLogger(VerificationProxyController.class);
    
    @Value("${verification.api.base-url:https://verifier-sandbox.wallet.gov.tw}")
    private String verificationApiBaseUrl;
    
    @Value("${verification.api.access-token}")
    private String accessToken;
    
    private final RestTemplate restTemplate;
    
    public VerificationProxyController(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    /**
     * 生成驗證 QR Code
     */
    @GetMapping("/qrcode")
    public ResponseEntity<Map<String, Object>> generateVerificationQRCode() {
        try {
            // 生成 UUID 作為 transactionId
            String transactionId = UUID.randomUUID().toString();
            
            logger.info("Generating verification QR code with transactionId: {}", transactionId);
            
            // 設定請求標頭
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Access-Token", accessToken);
            
            // 建立請求實體
            HttpEntity<Void> requestEntity = new HttpEntity<>(headers);
            
            // 調用政府錢包驗證 API
            String verificationApiUrl = String.format(
                "%s/api/oidvp/qrcode?ref=00000000_museum_card&transactionId=%s",
                verificationApiBaseUrl,
                transactionId
            );
            
            ResponseEntity<Map> verificationResponse = restTemplate.exchange(
                verificationApiUrl,
                HttpMethod.GET,
                requestEntity,
                Map.class
            );
            
            logger.info("Verification API response status: {}", verificationResponse.getStatusCode());
            
            Map<String, Object> responseData = verificationResponse.getBody();
            if (responseData == null) {
                throw new RuntimeException("驗證 API 回應為空");
            }
            
            // 檢查必要欄位
            if (!responseData.containsKey("transactionId") || 
                !responseData.containsKey("qrcodeImage") || 
                !responseData.containsKey("authUri")) {
                throw new RuntimeException("驗證 API 回應格式不正確");
            }
            
            // 返回結果
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("transactionId", responseData.get("transactionId"));
            response.put("qrcodeImage", responseData.get("qrcodeImage"));
            response.put("authUri", responseData.get("authUri"));
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error generating verification QR code", e);
            
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "生成驗證 QR Code 時發生錯誤: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * 檢查驗證狀態
     */
    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> checkVerificationStatus(@RequestParam String transactionId) {
        try {
            logger.info("Checking verification status for transactionId: {}", transactionId);
            
            // 設定請求標頭
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            
            // 建立請求實體
            HttpEntity<Void> requestEntity = new HttpEntity<>(headers);
            
            // 調用政府錢包驗證狀態 API
            String statusApiUrl = String.format(
                "%s/api/oidvp/status?transactionId=%s",
                verificationApiBaseUrl,
                transactionId
            );
            
            ResponseEntity<Map> statusResponse = restTemplate.exchange(
                statusApiUrl,
                HttpMethod.GET,
                requestEntity,
                Map.class
            );
            
            logger.info("Verification status API response status: {}", statusResponse.getStatusCode());
            
            Map<String, Object> responseData = statusResponse.getBody();
            if (responseData == null) {
                throw new RuntimeException("驗證狀態 API 回應為空");
            }
            
            // 返回結果
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("verified", responseData.get("verified"));
            response.put("status", responseData.get("status"));
            response.put("data", responseData);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error checking verification status for transactionId: {}", transactionId, e);
            
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("verified", false);
            errorResponse.put("message", "檢查驗證狀態時發生錯誤: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * 獲取驗證結果
     */
    @PostMapping("/result")
    public ResponseEntity<Map<String, Object>> getVerificationResult(@RequestBody Map<String, String> request) {
        try {
            String transactionId = request.get("transactionId");
            if (transactionId == null || transactionId.trim().isEmpty()) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "transactionId 不能為空");
                return ResponseEntity.badRequest().body(errorResponse);
            }

            logger.info("Getting verification result for transactionId: {}", transactionId);
            
            // 設定請求標頭
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            if (accessToken != null && !accessToken.isEmpty()) {
                headers.set("Access-Token", accessToken);
            }
            
            // 準備請求體
            Map<String, String> requestBody = new HashMap<>();
            requestBody.put("transactionId", transactionId);
            
            // 建立請求實體
            HttpEntity<Map<String, String>> requestEntity = new HttpEntity<>(requestBody, headers);
            
            // 調用政府錢包驗證結果 API
            String resultApiUrl = verificationApiBaseUrl + "/api/oidvp/result";
            
            ResponseEntity<Map> resultResponse = restTemplate.exchange(
                resultApiUrl,
                HttpMethod.POST,
                requestEntity,
                Map.class
            );
            
            logger.info("Verification result API response status: {}", resultResponse.getStatusCode());
            
            Map<String, Object> responseData = resultResponse.getBody();
            if (responseData == null) {
                throw new RuntimeException("驗證結果 API 回應為空");
            }
            
            // 返回完整的結果
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", responseData.get("data"));
            response.put("verifyResult", responseData.get("verifyResult"));
            response.put("resultDescription", responseData.get("resultDescription"));
            response.put("transactionId", responseData.get("transactionId"));
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error getting verification result", e);
            
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "獲取驗證結果時發生錯誤: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
}