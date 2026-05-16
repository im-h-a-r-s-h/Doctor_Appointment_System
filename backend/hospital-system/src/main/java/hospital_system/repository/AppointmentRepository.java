package hospital_system.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import hospital_system.entity.*;
import java.util.*;
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
 List<Appointment> findByDoctorId(Long doctorId);
}
