package com.algoforge.controller;

import com.algoforge.service.LeetCodeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/leetcode")
public class LeetCodeController {

    private final LeetCodeService leetCodeService;

    public LeetCodeController(LeetCodeService leetCodeService) {
        this.leetCodeService = leetCodeService;
    }

    @GetMapping("/stats/{username}")
    public ResponseEntity<Map<String, Object>> getUserStats(@PathVariable String username) {
        return ResponseEntity.ok(leetCodeService.getUserStats(username));
    }
}
