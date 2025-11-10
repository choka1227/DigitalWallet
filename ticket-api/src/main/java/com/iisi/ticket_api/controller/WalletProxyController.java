package com.iisi.ticket_api.controller;

import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

/**
 * 政府錢包 API 代理控制器
 */
@RestController
@RequestMapping("/api/wallet")
public class WalletProxyController {

    private static final Logger logger = LoggerFactory.getLogger(WalletProxyController.class);
    
    // 從配置文件讀取 API URL 和 Token
    @Value("${wallet.api.base-url:https://issuer-sandbox.wallet.gov.tw}")
    private String walletApiBaseUrl;
    
    @Value("${wallet.api.access-token}")
    private String accessToken;
    
    private final RestTemplate restTemplate;
    
    public WalletProxyController() {
        this.restTemplate = new RestTemplate();
    }

    @PostMapping("/qrcode/data")
    public ResponseEntity<Map<String, Object>> createQRCode(@RequestBody Map<String, Object> requestData) {
        try {
            logger.info("Proxying wallet API request for vcUid: {}", requestData.get("vcUid"));
            
            // 設定請求標頭
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Access-Token", accessToken);
            
            // 建立請求實體
            HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(requestData, headers);
            
            // 調用政府錢包 API
            String walletApiUrl = walletApiBaseUrl + "/api/qrcode/data";
            ResponseEntity<Map> walletResponse = restTemplate.exchange(
                walletApiUrl,
                HttpMethod.POST,
                requestEntity,
                Map.class
            );
            
            logger.info("Wallet API response status: {}", walletResponse.getStatusCode());
            
            // 返回結果
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", walletResponse.getBody());
            response.put("statusCode", walletResponse.getStatusCode().value());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error calling wallet API", e);
            
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "調用政府錢包 API 時發生錯誤: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
}