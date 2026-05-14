package com.algoforge.repository;

import com.algoforge.model.Problem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ProblemRepository extends JpaRepository<Problem, Long> {

    @Query("SELECT p FROM Problem p LEFT JOIN p.revisionSchedule rs WHERE rs.nextRevisionAt <= :now AND rs.needsRevision = false")
    List<Problem> findProblemsDueForRevision(@Param("now") LocalDateTime now);

    @Query("SELECT p FROM Problem p LEFT JOIN p.revisionSchedule rs WHERE rs.needsRevision = true")
    List<Problem> findProblemsNeedingRevision();

    @Query("SELECT p FROM Problem p LEFT JOIN p.revisionSchedule rs WHERE rs.nextRevisionAt <= :now OR rs.needsRevision = true ORDER BY rs.nextRevisionAt ASC")
    List<Problem> findDueAndOverdue(@Param("now") LocalDateTime now);

    @Query("SELECT p FROM Problem p LEFT JOIN p.revisionSchedule rs WHERE rs.nextRevisionAt BETWEEN :start AND :end AND rs.needsRevision = false")
    List<Problem> findUpcomingRevisions(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    long countByDifficulty(String difficulty);
    long countByPlatform(String platform);

    List<Problem> findByDifficulty(String difficulty);
    List<Problem> findByPlatform(String platform);
    List<Problem> findByTopicTagsContainingIgnoreCase(String topic);

    List<Problem> findBySolvedDateBetween(LocalDate start, LocalDate end);
    long countBySolvedDateBetween(LocalDate start, LocalDate end);

    @Query("SELECT p.solvedDate, COUNT(p) FROM Problem p WHERE p.solvedDate BETWEEN :start AND :end GROUP BY p.solvedDate ORDER BY p.solvedDate")
    List<Object[]> countBySolvedDateGrouped(@Param("start") LocalDate start, @Param("end") LocalDate end);

    @Query("SELECT p.topicTags FROM Problem p WHERE p.topicTags IS NOT NULL")
    List<String> findAllTopicTags();

    @Query("SELECT SUM(p.xpEarned) FROM Problem p")
    Long sumAllXp();

    List<Problem> findAllByOrderBySolvedDateDesc();

    @Query("SELECT DISTINCT p.solvedDate FROM Problem p WHERE p.solvedDate IS NOT NULL ORDER BY p.solvedDate DESC")
    List<LocalDate> findDistinctSolvedDatesDesc();
}
