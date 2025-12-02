package com.campus.helpdesk.controller;

import com.campus.helpdesk.entity.TicketEntity;
import com.campus.helpdesk.service.TicketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/tickets")
public class TicketController {
    @Autowired private TicketService ticketService;

    // Student creates a ticket
    @PostMapping("/create")
    public TicketEntity createTicket(@RequestParam String email, @RequestBody TicketEntity ticket) {
        return ticketService.createTicket(email, ticket);
    }

    // Student views their own tickets
    @GetMapping("/my-tickets")
    public List<TicketEntity> getMyTickets(@RequestParam String email) {
        return ticketService.getTicketsByStudent(email);
    }

    // Staff views ALL tickets
    @GetMapping("/all")
    public List<TicketEntity> getAllTickets() {
        return ticketService.getAllTickets();
    }

    // Staff resolves a ticket
    @PutMapping("/resolve/{id}")
    public TicketEntity resolveTicket(@PathVariable Long id) {
        return ticketService.resolveTicket(id);
    }
}