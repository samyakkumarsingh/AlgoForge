package com.algoforge.service;

import com.algoforge.dto.DashboardStatsDTO;
import com.algoforge.repository.ProblemRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final ProblemRepository problemRepository;

    public AnalyticsService(ProblemRepository problemRepository) {
        this.problemRepository = problemRepository;
    }

    public DashboardStatsDTO getDashboardStats() {
        DashboardStatsDTO dto = new DashboardStatsDTO();
        dto.setTotalSolved(problemRepository.count());
        dto.setEasySolved(problemRepository.countByDifficulty("EASY"));
        dto.setMediumSolved(problemRepository.countByDifficulty("MEDIUM"));
        dto.setHardSolved(problemRepository.countByDifficulty("HARD"));

        LocalDate weekAgo = LocalDate.now().minusDays(7);
        dto.setWeeklyCount(problemRepository.countBySolvedDateBetween(weekAgo, LocalDate.now()));

        List<LocalDate> solvedDates = problemRepository.findDistinctSolvedDatesDesc();
        int[] streaks = calculateStreaks(solvedDates);
        dto.setCurrentStreak(streaks[0]);
        dto.setLongestStreak(streaks[1]);

        Long totalXp = problemRepository.sumAllXp();
        int xp = totalXp != null ? totalXp.intValue() : 0;
        dto.setTotalXp(xp);
        dto.setLevel(xp / 100);

        long needingRevision = problemRepository.findProblemsNeedingRevision().size();
        long total = problemRepository.count();
        dto.setRevisionAccuracy(total > 0 ? Math.round((1.0 - (double) needingRevision / total) * 100.0) : 100);

        Map<String, Long> diffDist = new LinkedHashMap<>();
        diffDist.put("EASY", dto.getEasySolved());
        diffDist.put("MEDIUM", dto.getMediumSolved());
        diffDist.put("HARD", dto.getHardSolved());
        dto.setDifficultyDistribution(diffDist);
        dto.setPlatformDistribution(buildPlatformDist());
        dto.setTopicDistribution(buildTopicDist());

        // Heatmap
        LocalDate start = LocalDate.now().minusDays(90);
        List<Object[]> grouped = problemRepository.countBySolvedDateGrouped(start, LocalDate.now());
        Map<String, Long> hmap = new LinkedHashMap<>();
        for (Object[] r : grouped) hmap.put(r[0].toString(), (Long) r[1]);
        List<DashboardStatsDTO.HeatmapEntry> heatmap = new ArrayList<>();
        for (LocalDate d = start; !d.isAfter(LocalDate.now()); d = d.plusDays(1)) {
            heatmap.add(new DashboardStatsDTO.HeatmapEntry(d.toString(), hmap.getOrDefault(d.toString(), 0L)));
        }
        dto.setHeatmapData(heatmap);

        // Weekly trend
        List<DashboardStatsDTO.WeeklyEntry> wt = new ArrayList<>();
        for (int i = 7; i >= 0; i--) {
            LocalDate ws = LocalDate.now().minusWeeks(i).with(java.time.DayOfWeek.MONDAY);
            LocalDate we = ws.plusDays(6);
            wt.add(new DashboardStatsDTO.WeeklyEntry("W" + (8 - i), problemRepository.countBySolvedDateBetween(ws, we)));
        }
        dto.setWeeklyTrend(wt);
        return dto;
    }

    private int[] calculateStreaks(List<LocalDate> dates) {
        if (dates.isEmpty()) return new int[]{0, 0};
        int current = 0;
        LocalDate today = LocalDate.now();
        if (dates.get(0).equals(today) || dates.get(0).equals(today.minusDays(1))) {
            current = 1;
            for (int i = 1; i < dates.size(); i++) {
                if (ChronoUnit.DAYS.between(dates.get(i), dates.get(i - 1)) == 1) current++;
                else break;
            }
        }
        int longest = 1, temp = 1;
        for (int i = 1; i < dates.size(); i++) {
            if (ChronoUnit.DAYS.between(dates.get(i), dates.get(i - 1)) == 1) temp++;
            else { longest = Math.max(longest, temp); temp = 1; }
        }
        longest = Math.max(longest, Math.max(temp, current));
        return new int[]{current, longest};
    }

    private Map<String, Long> buildPlatformDist() {
        Map<String, Long> d = new LinkedHashMap<>();
        for (String p : List.of("LeetCode", "Codeforces", "GeeksForGeeks", "HackerRank")) {
            long c = problemRepository.countByPlatform(p);
            if (c > 0) d.put(p, c);
        }
        return d;
    }

    private Map<String, Long> buildTopicDist() {
        List<String> all = problemRepository.findAllTopicTags();
        Map<String, Long> d = new HashMap<>();
        for (String tags : all) {
            if (tags == null) continue;
            for (String t : tags.split(",")) {
                String tr = t.trim();
                if (!tr.isEmpty()) d.merge(tr, 1L, Long::sum);
            }
        }
        return d.entrySet().stream().sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(10)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (a, b) -> a, LinkedHashMap::new));
    }
}
