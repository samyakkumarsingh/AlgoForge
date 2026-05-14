package com.algoforge.seeder;

import com.algoforge.model.Problem;
import com.algoforge.model.RevisionSchedule;
import com.algoforge.repository.ProblemRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.concurrent.ThreadLocalRandom;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProblemRepository repo;

    public DataSeeder(ProblemRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return; // Only seed once

        String[][] data = {
            {"Two Sum", "https://leetcode.com/problems/two-sum/", "EASY", "LeetCode", "Arrays,Hash Map", "15"},
            {"Valid Parentheses", "https://leetcode.com/problems/valid-parentheses/", "EASY", "LeetCode", "Stack", "10"},
            {"Merge Two Sorted Lists", "https://leetcode.com/problems/merge-two-sorted-lists/", "EASY", "LeetCode", "Linked List", "12"},
            {"Best Time to Buy and Sell Stock", "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", "EASY", "LeetCode", "Arrays,Greedy", "8"},
            {"Maximum Subarray", "https://leetcode.com/problems/maximum-subarray/", "MEDIUM", "LeetCode", "Arrays,DP", "20"},
            {"3Sum", "https://leetcode.com/problems/3sum/", "MEDIUM", "LeetCode", "Arrays,Two Pointers", "30"},
            {"Container With Most Water", "https://leetcode.com/problems/container-with-most-water/", "MEDIUM", "LeetCode", "Arrays,Two Pointers", "25"},
            {"Longest Substring Without Repeating Characters", "https://leetcode.com/problems/longest-substring-without-repeating-characters/", "MEDIUM", "LeetCode", "Sliding Window,Hash Map", "20"},
            {"Group Anagrams", "https://leetcode.com/problems/group-anagrams/", "MEDIUM", "LeetCode", "Strings,Hash Map", "18"},
            {"Binary Tree Level Order Traversal", "https://leetcode.com/problems/binary-tree-level-order-traversal/", "MEDIUM", "LeetCode", "Trees,BFS", "22"},
            {"Course Schedule", "https://leetcode.com/problems/course-schedule/", "MEDIUM", "LeetCode", "Graphs,Topological Sort", "35"},
            {"Merge Intervals", "https://leetcode.com/problems/merge-intervals/", "MEDIUM", "LeetCode", "Arrays,Sorting", "18"},
            {"Word Break", "https://leetcode.com/problems/word-break/", "MEDIUM", "LeetCode", "DP,Strings", "30"},
            {"Coin Change", "https://leetcode.com/problems/coin-change/", "MEDIUM", "LeetCode", "DP", "25"},
            {"Longest Palindromic Substring", "https://leetcode.com/problems/longest-palindromic-substring/", "MEDIUM", "LeetCode", "DP,Strings", "28"},
            {"Number of Islands", "https://leetcode.com/problems/number-of-islands/", "MEDIUM", "LeetCode", "Graphs,DFS", "20"},
            {"Trapping Rain Water", "https://leetcode.com/problems/trapping-rain-water/", "HARD", "LeetCode", "Arrays,Two Pointers,Stack", "45"},
            {"Median of Two Sorted Arrays", "https://leetcode.com/problems/median-of-two-sorted-arrays/", "HARD", "LeetCode", "Binary Search,Arrays", "50"},
            {"Merge K Sorted Lists", "https://leetcode.com/problems/merge-k-sorted-lists/", "HARD", "LeetCode", "Linked List,Heap", "40"},
            {"Word Ladder", "https://leetcode.com/problems/word-ladder/", "HARD", "LeetCode", "BFS,Graphs", "55"},
            {"Serialize and Deserialize Binary Tree", "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", "HARD", "LeetCode", "Trees,DFS", "45"},
            {"Shortest Path in Grid", "https://codeforces.com/problemset/problem/1/A", "MEDIUM", "Codeforces", "Graphs,BFS", "30"},
            {"Dynamic Programming Basics", "https://codeforces.com/problemset/problem/2/A", "EASY", "Codeforces", "DP", "15"},
            {"Matrix Chain Multiplication", "https://practice.geeksforgeeks.org/problems/matrix-chain-multiplication/1", "HARD", "GeeksForGeeks", "DP", "60"},
            {"Detect Cycle in Graph", "https://practice.geeksforgeeks.org/problems/detect-cycle/1", "MEDIUM", "GeeksForGeeks", "Graphs,DFS", "22"},
            {"Binary Search", "https://leetcode.com/problems/binary-search/", "EASY", "LeetCode", "Binary Search", "5"},
            {"Climbing Stairs", "https://leetcode.com/problems/climbing-stairs/", "EASY", "LeetCode", "DP", "8"},
            {"Rotate Image", "https://leetcode.com/problems/rotate-image/", "MEDIUM", "LeetCode", "Arrays,Matrix", "20"},
            {"Kth Largest Element", "https://leetcode.com/problems/kth-largest-element-in-an-array/", "MEDIUM", "LeetCode", "Heap,Sorting", "25"},
            {"LRU Cache", "https://leetcode.com/problems/lru-cache/", "MEDIUM", "LeetCode", "Hash Map,Linked List", "40"},
        };

        LocalDate today = LocalDate.now();
        for (int i = 0; i < data.length; i++) {
            Problem p = new Problem();
            p.setTitle(data[i][0]);
            p.setUrl(data[i][1]);
            p.setDifficulty(data[i][2]);
            p.setPlatform(data[i][3]);
            p.setTopicTags(data[i][4]);
            p.setTimeTakenMinutes(Integer.parseInt(data[i][5]));
            p.setConfidenceRating(ThreadLocalRandom.current().nextInt(2, 6));

            // Spread solved dates across 90 days
            int daysAgo = ThreadLocalRandom.current().nextInt(0, 85);
            p.setSolvedDate(today.minusDays(daysAgo));

            int xp = switch (p.getDifficulty()) {
                case "HARD" -> 30 + p.getConfidenceRating() * 2;
                case "MEDIUM" -> 20 + p.getConfidenceRating() * 2;
                default -> 10 + p.getConfidenceRating() * 2;
            };
            p.setXpEarned(xp);
            p.setRevisionCount(ThreadLocalRandom.current().nextInt(0, 4));

            p.setNotes("Standard approach for " + data[i][0]);
            p.setApproach("Optimized solution using " + data[i][4]);

            // Create revision schedule for some problems
            if (i % 3 != 0) {
                RevisionSchedule rs = new RevisionSchedule();
                rs.setProblem(p);
                rs.setLastSolvedAt(p.getSolvedDate().atStartOfDay());
                int interval = ThreadLocalRandom.current().nextInt(1, 14);
                rs.setIntervalDays(interval);
                rs.setNextRevisionAt(p.getSolvedDate().atStartOfDay().plusDays(interval));
                rs.setEaseFactor(2.5);
                rs.setNeedsRevision(rs.getNextRevisionAt().isBefore(LocalDateTime.now()));
                rs.setRevisionCount(p.getRevisionCount());
                p.setRevisionSchedule(rs);
            }

            repo.save(p);
        }
        System.out.println("[AlgoForge] Seeded " + data.length + " sample problems.");
    }
}
