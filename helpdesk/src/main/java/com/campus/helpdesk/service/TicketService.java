package com.campus.helpdesk.service;

import com.campus.helpdesk.entity.TicketEntity;
import com.campus.helpdesk.entity.StudentEntity;
import com.campus.helpdesk.repository.StudentRepository;
import com.campus.helpdesk.repository.TicketRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TicketService {
    @Autowired private TicketRepository ticketRepo;
    @Autowired private StudentRepository studentRepo;

    // Create a new ticket linked to a student email
    public TicketEntity createTicket(String email, TicketEntity ticket) {
        StudentEntity student = studentRepo.findByEmail(email).orElseThrow();
        ticket.setStudent(student);
        return ticketRepo.save(ticket);
    }

    // Get all tickets (For Staff Dashboard)
    public List<TicketEntity> getAllTickets() {
        return ticketRepo.findAll();
    }

    // Get tickets for a specific student (For Student Dashboard)
    public List<TicketEntity> getTicketsByStudent(String email) {
        StudentEntity student = studentRepo.findByEmail(email).orElseThrow();
        return ticketRepo.findByStudent(student);
    }

    // Mark ticket as resolved
    public TicketEntity resolveTicket(Long ticketId) {
        TicketEntity ticket = ticketRepo.findById(ticketId).orElseThrow();
        ticket.setStatus(TicketEntity.TicketStatus.RESOLVED);
        return ticketRepo.save(ticket);
    }
}