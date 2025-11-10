package com.iisi.ticket_api.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 資料庫測試控制器 - 用於驗證 H2 資料庫連接和表格狀態
 * 僅用於開發/測試環境
 */
@RestController
@RequestMapping("/api/test")
public class DatabaseTestController {

    private final JdbcTemplate jdbcTemplate;

    public DatabaseTestController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    /**
     * 檢查資料庫連接狀態
     */
    @GetMapping("/db-status")
    public Map<String, Object> getDatabaseStatus() {
        Map<String, Object> status = new HashMap<>();
        
        try {
            // 測試資料庫連接
            Integer result = jdbcTemplate.queryForObject("SELECT 1", Integer.class);
            status.put("connected", result != null && result == 1);
            
            // 檢查表格是否存在
            List<String> tables = jdbcTemplate.queryForList(
                "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = 'PUBLIC'", 
                String.class
            );
            status.put("tables", tables);
            
            // 檢查 identity_verification 表的資料筆數
            try {
                Integer count = jdbcTemplate.queryForObject(
                    "SELECT COUNT(*) FROM identity_verification", 
                    Integer.class
                );
                status.put("identity_verification_count", count);
                
                // 檢查表格結構
                List<Map<String, Object>> columns = jdbcTemplate.queryForList(
                    "SELECT COLUMN_NAME, DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS " +
                    "WHERE TABLE_NAME = 'IDENTITY_VERIFICATION' ORDER BY ORDINAL_POSITION"
                );
                status.put("identity_verification_columns", columns);
                
            } catch (Exception e) {
                status.put("identity_verification_count", "表格不存在或查詢失敗: " + e.getMessage());
            }
            
            status.put("message", "資料庫連接正常");
            
        } catch (Exception e) {
            status.put("connected", false);
            status.put("error", e.getMessage());
            status.put("message", "資料庫連接失敗");
        }
        
        return status;
    }

    /**
     * 取得 H2 Console 資訊
     */
    @GetMapping("/h2-info")
    public Map<String, Object> getH2Info() {
        Map<String, Object> info = new HashMap<>();
        info.put("console_url", "http://localhost:8080/h2-console");
        info.put("jdbc_url", "jdbc:h2:mem:testdb");
        info.put("username", "sa");
        info.put("password", "");
        info.put("note", "請使用上述資訊連接到 H2 Console");
        return info;
    }
}