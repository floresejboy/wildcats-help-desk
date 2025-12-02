package com.campus.helpdesk.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "tbl_tickets")
public class TicketEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String category; // e.g., "IT", "Facility", "Grades"
    private String description;
    private LocalDate createdDate;

    @Enumerated(EnumType.STRING)
    private TicketStatus status;

    public enum TicketStatus { PENDING, RESOLVED }

    @ManyToOne
    @JoinColumn(name = "student_id")
    private StudentEntity student;

    public TicketEntity() {}

    @PrePersist
    public void onCreate() {
        this.status = TicketStatus.PENDING;
        this.createdDate = LocalDate.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public LocalDate getCreatedDate() { return createdDate; }
    public void setCreatedDate(LocalDate createdDate) { this.createdDate = createdDate; }
    public TicketStatus getStatus() { return status; }
    public void setStatus(TicketStatus status) { this.status = status; }
    public StudentEntity getStudent() { return student; }
    public void setStudent(StudentEntity student) { this.student = student; }
}