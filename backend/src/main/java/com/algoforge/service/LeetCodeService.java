package com.algoforge.service;

import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class LeetCodeService {

    private final RestTemplate restTemplate = new RestTemplate();

    public Map<String, Object> getUserStats(String username) {
        String url = "https://leetcode.com/graphql";
        String query = "{\"query\":\"query getUserProfile($username: String!) { matchedUser(username: $username) { username submitStats: submitStatsGlobal { acSubmissionNum { difficulty count submissions } } profile { ranking } } }\",\"variables\":{\"username\":\"" + username + "\"}}";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> request = new HttpEntity<>(query, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, request, Map.class);
            return response.getBody();
        } catch (Exception e) {
            Map<String, Object> fallback = new HashMap<>();
            fallback.put("error", "Could not fetch LeetCode data: " + e.getMessage());
            return fallback;
        }
    }
}
