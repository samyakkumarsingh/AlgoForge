package com.algoforge.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "revision_schedules")
public class RevisionSchedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "problem_id", nullable = false)
    @JsonBackReference
    private Problem problem;

    @Column(name = "last_solved_at", nullable = false)
    private LocalDateTime lastSolvedAt;

    @Column(name = "next_revision_at", nullable = false)
    private LocalDateTime nextRevisionAt;

    @Column(name = "interval_days", nullable = false)
    private int intervalDays;

    @Column(name = "ease_factor", nullable = false)
    private double easeFactor;

    @Column(name = "needs_revision", nullable = false)
    private boolean needsRevision;

    @Column(name = "revision_count")
    private int revisionCount = 0;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Problem getProblem() { return problem; }
    public void setProblem(Problem problem) { this.problem = problem; }
    public LocalDateTime getLastSolvedAt() { return lastSolvedAt; }
    public void setLastSolvedAt(LocalDateTime lastSolvedAt) { this.lastSolvedAt = lastSolvedAt; }
    public LocalDateTime getNextRevisionAt() { return nextRevisionAt; }
    public void setNextRevisionAt(LocalDateTime nextRevisionAt) { this.nextRevisionAt = nextRevisionAt; }
    public int getIntervalDays() { return intervalDays; }
    public void setIntervalDays(int intervalDays) { this.intervalDays = intervalDays; }
    public double getEaseFactor() { return easeFactor; }
    public void setEaseFactor(double easeFactor) { this.easeFactor = easeFactor; }
    public boolean isNeedsRevision() { return needsRevision; }
    public void setNeedsRevision(boolean needsRevision) { this.needsRevision = needsRevision; }
    public int getRevisionCount() { return revisionCount; }
    public void setRevisionCount(int revisionCount) { this.revisionCount = revisionCount; }
}
