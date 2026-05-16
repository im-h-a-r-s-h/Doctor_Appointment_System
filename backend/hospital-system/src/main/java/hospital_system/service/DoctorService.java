package hospital_system.service;

import hospital_system.entity.Doctor;
import java.util.List;

public interface DoctorService {
    Doctor addDoctor(Doctor doctor);
    List<Doctor> getAllDoctors();
    List<Doctor> getDoctorsByMode(String mode);
}
