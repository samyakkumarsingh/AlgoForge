package com.algoforge.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "problems")
public class Problem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String url;

    @Column(nullable = false)
    private String difficulty;

    @Column(nullable = false)
    private String platform;

    @Column(name = "topic_tags")
    private String topicTags;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(columnDefinition = "TEXT")
    private String mistakes;

    @Column(columnDefinition = "TEXT")
    private String approach;

    @Column(name = "time_taken_minutes")
    private Integer timeTakenMinutes;

    @Column(name = "confidence_rating")
    private Integer confidenceRating;

    @Column(name = "solved_date")
    private LocalDate solvedDate;

    @Column(name = "xp_earned")
    private Integer xpEarned = 0;

    @Column(name = "revision_count")
    private Integer revisionCount = 0;

    @OneToOne(mappedBy = "problem", cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    @JsonManagedReference
    private RevisionSchedule revisionSchedule;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
    public String getPlatform() { return platform; }
    public void setPlatform(String platform) { this.platform = platform; }
    public String getTopicTags() { return topicTags; }
    public void setTopicTags(String topicTags) { this.topicTags = topicTags; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public String getMistakes() { return mistakes; }
    public void setMistakes(String mistakes) { this.mistakes = mistakes; }
    public String getApproach() { return approach; }
    public void setApproach(String approach) { this.approach = approach; }
    public Integer getTimeTakenMinutes() { return timeTakenMinutes; }
    public void setTimeTakenMinutes(Integer timeTakenMinutes) { this.timeTakenMinutes = timeTakenMinutes; }
    public Integer getConfidenceRating() { return confidenceRating; }
    public void setConfidenceRating(Integer confidenceRating) { this.confidenceRating = confidenceRating; }
    public LocalDate getSolvedDate() { return solvedDate; }
    public void setSolvedDate(LocalDate solvedDate) { this.solvedDate = solvedDate; }
    public Integer getXpEarned() { return xpEarned; }
    public void setXpEarned(Integer xpEarned) { this.xpEarned = xpEarned; }
    public Integer getRevisionCount() { return revisionCount; }
    public void setRevisionCount(Integer revisionCount) { this.revisionCount = revisionCount; }
    public RevisionSchedule getRevisionSchedule() { return revisionSchedule; }
    public void setRevisionSchedule(RevisionSchedule revisionSchedule) { this.revisionSchedule = revisionSchedule; }
}
