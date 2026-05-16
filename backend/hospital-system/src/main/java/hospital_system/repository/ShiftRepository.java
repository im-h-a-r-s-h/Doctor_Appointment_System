package hospital_system.repository;

import hospital_system.entity.Shift;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface ShiftRepository extends JpaRepository<Shift, Long> {

    List<Shift> findByDoctorId(Long doctorId);

    List<Shift> findByDoctorIdAndDate(Long doctorId, LocalDate date);
}
