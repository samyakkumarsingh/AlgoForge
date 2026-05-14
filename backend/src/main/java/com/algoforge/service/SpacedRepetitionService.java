package com.algoforge.service;

import com.algoforge.model.Problem;
import com.algoforge.model.RevisionSchedule;
import com.algoforge.repository.ProblemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class SpacedRepetitionService {

    private final ProblemRepository problemRepository;

    public SpacedRepetitionService(ProblemRepository problemRepository) {
        this.problemRepository = problemRepository;
    }

    @Transactional
    public Problem solveAndSchedule(Long problemId, int quality) {
        Problem problem = problemRepository.findById(problemId)
                .orElseThrow(() -> new RuntimeException("Problem not found: " + problemId));

        RevisionSchedule schedule = problem.getRevisionSchedule();
        if (schedule == null) {
            schedule = new RevisionSchedule();
            schedule.setProblem(problem);
            schedule.setEaseFactor(2.5);
            schedule.setIntervalDays(0);
        }

        // Factor in difficulty for XP
        int baseXp = switch (problem.getDifficulty()) {
            case "HARD" -> 30;
            case "MEDIUM" -> 20;
            default -> 10;
        };
        int confidenceBonus = problem.getConfidenceRating() != null ? problem.getConfidenceRating() * 2 : 0;
        problem.setXpEarned((problem.getXpEarned() != null ? problem.getXpEarned() : 0) + baseXp + confidenceBonus);

        // SM-2 Algorithm
        double ef = schedule.getEaseFactor() + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        if (ef < 1.3) ef = 1.3;

        int interval;
        if (quality < 3) {
            interval = 1;
            ef = schedule.getEaseFactor();
        } else {
            if (schedule.getIntervalDays() == 0) interval = 1;
            else if (schedule.getIntervalDays() == 1) interval = 6;
            else interval = (int) Math.round(schedule.getIntervalDays() * ef);
        }

        // Adjust interval by difficulty
        if ("HARD".equals(problem.getDifficulty())) interval = Math.max(1, (int)(interval * 0.7));
        else if ("EASY".equals(problem.getDifficulty())) interval = (int)(interval * 1.3);

        schedule.setEaseFactor(ef);
        schedule.setIntervalDays(interval);
        schedule.setLastSolvedAt(LocalDateTime.now());
        schedule.setNextRevisionAt(LocalDateTime.now().plusDays(interval));
        schedule.setNeedsRevision(false);
        schedule.setRevisionCount(schedule.getRevisionCount() + 1);

        problem.setRevisionSchedule(schedule);
        problem.setRevisionCount((problem.getRevisionCount() != null ? problem.getRevisionCount() : 0) + 1);
        return problemRepository.save(problem);
    }
}
