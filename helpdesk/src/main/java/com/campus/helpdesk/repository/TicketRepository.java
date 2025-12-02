package com.campus.helpdesk.repository;

import com.campus.helpdesk.entity.TicketEntity;
import com.campus.helpdesk.entity.StudentEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TicketRepository extends JpaRepository<TicketEntity, Long> {
    List<TicketEntity> findByStudent(StudentEntity student);
    List<TicketEntity> findByStatus(TicketEntity.TicketStatus status);
}