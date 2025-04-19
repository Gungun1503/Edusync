package org.example.repository;

import org.example.model.Attendance;
import java.time.LocalDateTime;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByClassroomAndDateTime(String classroom, LocalDateTime dateTime);
}
