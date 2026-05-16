package hospital_system.service;

import hospital_system.entity.Shift;
import java.time.LocalDate;
import java.util.List;

public interface ShiftService {
    Shift addShift(Shift shift);
    List<Shift> getShiftsByDoctorAndDate(Long doctorId, LocalDate date);
}
