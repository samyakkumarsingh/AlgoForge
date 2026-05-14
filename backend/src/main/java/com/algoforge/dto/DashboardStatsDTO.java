package com.algoforge.dto;

import java.util.List;
import java.util.Map;

public class DashboardStatsDTO {
    private long totalSolved;
    private int currentStreak;
    private int longestStreak;
    private long hardSolved;
    private long mediumSolved;
    private long easySolved;
    private double revisionAccuracy;
    private long weeklyCount;
    private int totalXp;
    private int level;

    private Map<String, Long> difficultyDistribution;
    private Map<String, Long> topicDistribution;
    private Map<String, Long> platformDistribution;
    private List<HeatmapEntry> heatmapData;
    private List<WeeklyEntry> weeklyTrend;

    // Nested classes
    public static class HeatmapEntry {
        private String date;
        private long count;
        public HeatmapEntry() {}
        public HeatmapEntry(String date, long count) { this.date = date; this.count = count; }
        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }
        public long getCount() { return count; }
        public void setCount(long count) { this.count = count; }
    }

    public static class WeeklyEntry {
        private String week;
        private long count;
        public WeeklyEntry() {}
        public WeeklyEntry(String week, long count) { this.week = week; this.count = count; }
        public String getWeek() { return week; }
        public void setWeek(String week) { this.week = week; }
        public long getCount() { return count; }
        public void setCount(long count) { this.count = count; }
    }

    // Getters and Setters
    public long getTotalSolved() { return totalSolved; }
    public void setTotalSolved(long totalSolved) { this.totalSolved = totalSolved; }
    public int getCurrentStreak() { return currentStreak; }
    public void setCurrentStreak(int currentStreak) { this.currentStreak = currentStreak; }
    public int getLongestStreak() { return longestStreak; }
    public void setLongestStreak(int longestStreak) { this.longestStreak = longestStreak; }
    public long getHardSolved() { return hardSolved; }
    public void setHardSolved(long hardSolved) { this.hardSolved = hardSolved; }
    public long getMediumSolved() { return mediumSolved; }
    public void setMediumSolved(long mediumSolved) { this.mediumSolved = mediumSolved; }
    public long getEasySolved() { return easySolved; }
    public void setEasySolved(long easySolved) { this.easySolved = easySolved; }
    public double getRevisionAccuracy() { return revisionAccuracy; }
    public void setRevisionAccuracy(double revisionAccuracy) { this.revisionAccuracy = revisionAccuracy; }
    public long getWeeklyCount() { return weeklyCount; }
    public void setWeeklyCount(long weeklyCount) { this.weeklyCount = weeklyCount; }
    public int getTotalXp() { return totalXp; }
    public void setTotalXp(int totalXp) { this.totalXp = totalXp; }
    public int getLevel() { return level; }
    public void setLevel(int level) { this.level = level; }
    public Map<String, Long> getDifficultyDistribution() { return difficultyDistribution; }
    public void setDifficultyDistribution(Map<String, Long> d) { this.difficultyDistribution = d; }
    public Map<String, Long> getTopicDistribution() { return topicDistribution; }
    public void setTopicDistribution(Map<String, Long> d) { this.topicDistribution = d; }
    public Map<String, Long> getPlatformDistribution() { return platformDistribution; }
    public void setPlatformDistribution(Map<String, Long> d) { this.platformDistribution = d; }
    public List<HeatmapEntry> getHeatmapData() { return heatmapData; }
    public void setHeatmapData(List<HeatmapEntry> d) { this.heatmapData = d; }
    public List<WeeklyEntry> getWeeklyTrend() { return weeklyTrend; }
    public void setWeeklyTrend(List<WeeklyEntry> d) { this.weeklyTrend = d; }
}
