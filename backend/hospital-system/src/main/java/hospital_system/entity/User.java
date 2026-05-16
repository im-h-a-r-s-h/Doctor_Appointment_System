package hospital_system.entity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
public class User {
 @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;
 private String username;
 private String password;
 private String role; // ADMIN, DOCTOR, PATIENT

 public String getUsername() {
  return username;
 }

 public String getPassword() {
  return password;
 }

 public String getRole() {
  return role;
 }
}
