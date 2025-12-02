package com.campus.helpdesk.service;

import com.campus.helpdesk.entity.StaffEntity;
import com.campus.helpdesk.entity.StudentEntity;
import com.campus.helpdesk.repository.StaffRepository;
import com.campus.helpdesk.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AuthService {
    @Autowired private StudentRepository studentRepo;
    @Autowired private StaffRepository staffRepo;
    @Autowired private PasswordEncoder passwordEncoder;

    public StudentEntity registerStudent(StudentEntity student) {
        student.setPassword(passwordEncoder.encode(student.getPassword()));
        return studentRepo.save(student);
    }

    public StaffEntity registerStaff(StaffEntity staff) {
        staff.setPassword(passwordEncoder.encode(staff.getPassword()));
        return staffRepo.save(staff);
    }

    public Optional<StudentEntity> loginStudent(String email, String password) {
        Optional<StudentEntity> student = studentRepo.findByEmail(email);
        if (student.isPresent() && passwordEncoder.matches(password, student.get().getPassword())) {
            return student;
        }
        return Optional.empty();
    }

    public Optional<StaffEntity> loginStaff(String email, String password) {
        Optional<StaffEntity> staff = staffRepo.findByEmail(email);
        if (staff.isPresent() && passwordEncoder.matches(password, staff.get().getPassword())) {
            return staff;
        }
        return Optional.empty();
    }
}