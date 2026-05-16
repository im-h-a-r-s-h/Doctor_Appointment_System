package hospital_system.entity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
public class Doctor {
 @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;
 private String name;
 private String specialization;
 private String mode;
 private double fee;
}
