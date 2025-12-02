package com.campus.helpdesk.controller;

import com.campus.helpdesk.dto.LoginRequest;
import com.campus.helpdesk.entity.StaffEntity;
import com.campus.helpdesk.entity.StudentEntity;
import com.campus.helpdesk.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private AuthService authService;

    @PostMapping("/student/register")
    public StudentEntity registerStudent(@RequestBody StudentEntity student) {
        return authService.registerStudent(student);
    }

    @PostMapping("/staff/register")
    public StaffEntity registerStaff(@RequestBody StaffEntity staff) {
        return authService.registerStaff(staff);
    }

    @PostMapping("/student/login")
    public ResponseEntity<?> loginStudent(@RequestBody LoginRequest req) {
        Optional<StudentEntity> student = authService.loginStudent(req.getEmail(), req.getPassword());
        if (student.isPresent()) return ResponseEntity.ok(student.get());
        return ResponseEntity.status(401).body("Invalid Login");
    }

    @PostMapping("/staff/login")
    public ResponseEntity<?> loginStaff(@RequestBody LoginRequest req) {
        Optional<StaffEntity> staff = authService.loginStaff(req.getEmail(), req.getPassword());
        if (staff.isPresent()) return ResponseEntity.ok(staff.get());
        return ResponseEntity.status(401).body("Invalid Login");
    }
}