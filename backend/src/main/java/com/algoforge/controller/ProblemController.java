package com.algoforge.controller;

import com.algoforge.model.Problem;
import com.algoforge.repository.ProblemRepository;
import com.algoforge.service.SpacedRepetitionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/problems")
public class ProblemController {

    private final ProblemRepository repo;
    private final SpacedRepetitionService srsService;

    public ProblemController(ProblemRepository repo, SpacedRepetitionService srsService) {
        this.repo = repo;
        this.srsService = srsService;
    }

    @PostMapping
    public ResponseEntity<Problem> create(@RequestBody Problem problem) {
        if (problem.getSolvedDate() == null) problem.setSolvedDate(LocalDate.now());
        if (problem.getXpEarned() == null) problem.setXpEarned(0);
        if (problem.getRevisionCount() == null) problem.setRevisionCount(0);
        return ResponseEntity.ok(repo.save(problem));
    }

    @GetMapping
    public ResponseEntity<List<Problem>> getAll() {
        return ResponseEntity.ok(repo.findAllByOrderBySolvedDateDesc());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Problem> getById(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Problem> update(@PathVariable Long id, @RequestBody Problem updated) {
        return repo.findById(id).map(p -> {
            p.setTitle(updated.getTitle());
            p.setUrl(updated.getUrl());
            p.setDifficulty(updated.getDifficulty());
            p.setPlatform(updated.getPlatform());
            p.setTopicTags(updated.getTopicTags());
            p.setNotes(updated.getNotes());
            p.setMistakes(updated.getMistakes());
            p.setApproach(updated.getApproach());
            p.setTimeTakenMinutes(updated.getTimeTakenMinutes());
            p.setConfidenceRating(updated.getConfidenceRating());
            return ResponseEntity.ok(repo.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/solve")
    public ResponseEntity<Problem> solve(@PathVariable Long id, @RequestParam(defaultValue = "4") int quality) {
        return ResponseEntity.ok(srsService.solveAndSchedule(id, quality));
    }

    @GetMapping("/due")
    public ResponseEntity<List<Problem>> getDue() {
        return ResponseEntity.ok(repo.findProblemsNeedingRevision());
    }

    @GetMapping("/due-today")
    public ResponseEntity<List<Problem>> getDueToday() {
        return ResponseEntity.ok(repo.findDueAndOverdue(LocalDateTime.now()));
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<Problem>> getUpcoming() {
        return ResponseEntity.ok(repo.findUpcomingRevisions(LocalDateTime.now(), LocalDateTime.now().plusDays(7)));
    }

    @GetMapping("/filter")
    public ResponseEntity<List<Problem>> filter(
            @RequestParam(required = false) String difficulty,
            @RequestParam(required = false) String platform,
            @RequestParam(required = false) String topic) {
        if (topic != null) return ResponseEntity.ok(repo.findByTopicTagsContainingIgnoreCase(topic));
        if (difficulty != null) return ResponseEntity.ok(repo.findByDifficulty(difficulty));
        if (platform != null) return ResponseEntity.ok(repo.findByPlatform(platform));
        return ResponseEntity.ok(repo.findAll());
    }
}
