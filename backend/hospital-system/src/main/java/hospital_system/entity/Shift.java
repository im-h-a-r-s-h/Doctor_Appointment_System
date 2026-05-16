package hospital_system.entity;
import java.time.LocalDate;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
public class Shift {
 @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;
 private Long doctorId;
 private LocalDate date; // Morning/Evening/Night
 private String startTime;
 private String endTime;
}
