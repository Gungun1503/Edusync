package org.example.controller;



import org.example.model.Attendance;
import org.example.model.User;
import org.example.repository.AttendanceRepository;
import org.example.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private UserRepository userRepository;

    // Mark attendance (student scans QR)
    @PostMapping("/mark")
    public Attendance markAttendance(@RequestParam String email, @RequestParam String classroom, @RequestParam String status) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        Attendance attendance = new Attendance(user, classroom, LocalDateTime.now(), status);
        return attendanceRepository.save(attendance);
    }

    // Get attendance by classroom
    @GetMapping("/report")
    public List<Attendance> getAttendanceReport(@RequestParam String classroom, @RequestParam LocalDateTime dateTime) {
        return attendanceRepository.findByClassroomAndDateTime(classroom, dateTime);
    }
}
