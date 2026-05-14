# AlgoForge API Testing (Postman / cURL)

Import these directly into Postman using "Import > Raw text" or run them in your terminal.

### 1. Add a New Problem
```bash
curl -X POST http://localhost:8080/api/problems \
-H "Content-Type: application/json" \
-d '{
  "title": "Two Sum",
  "url": "https://leetcode.com/problems/two-sum/",
  "difficulty": "EASY",
  "platform": "LeetCode"
}'
```

### 2. Get All Problems
```bash
curl -X GET http://localhost:8080/api/problems
```

### 3. Get Problems Due for Revision
```bash
curl -X GET http://localhost:8080/api/problems/due
```

### 4. Solve a Problem (Update Spaced Repetition)
```bash
# Quality score from 0-5. 5 = perfect recall, 0 = complete blackout
curl -X POST "http://localhost:8080/api/problems/1/solve?quality=4"
```

### 5. Fetch External LeetCode Stats
```bash
curl -X GET http://localhost:8080/api/leetcode/stats/samyak
```
