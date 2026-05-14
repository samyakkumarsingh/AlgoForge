package com.algoforge.scheduler;

import com.algoforge.model.Problem;
import com.algoforge.repository.ProblemRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class RevisionScheduler {

    private final ProblemRepository problemRepository;

    public RevisionScheduler(ProblemRepository problemRepository) {
        this.problemRepository = problemRepository;
    }

    @Scheduled(cron = "0 0 * * * *")
    @Transactional
    public void scanAndMarkDueRevisions() {
        LocalDateTime now = LocalDateTime.now();
        List<Problem> due = problemRepository.findProblemsDueForRevision(now);
        for (Problem p : due) {
            p.getRevisionSchedule().setNeedsRevision(true);
        }
        if (!due.isEmpty()) {
            problemRepository.saveAll(due);
            System.out.println("[AlgoForge Scheduler] Marked " + due.size() + " problems for revision.");
        }
    }
}
