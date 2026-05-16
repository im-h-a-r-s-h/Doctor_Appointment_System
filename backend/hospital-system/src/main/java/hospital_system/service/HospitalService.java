package hospital_system.service;
import hospital_system.entity.*;
import java.util.*;

public interface HospitalService {
 String login(User u);
 User register(User u);

 Doctor addDoctor(Doctor d);
 Doctor updateDoctor(Long id,Doctor d);
 void deleteDoctor(Long id);
 List<Doctor> getDoctors();

 Shift assignShift(Shift s);
 List<Shift> getShifts(Long docId);

 Appointment book(Appointment a);
 List<Appointment> allAppointments();
 List<Appointment> doctorAppointments(Long docId);

 Appointment updateStatus(Long id,String status,String prescription,String video);

 double revenue();
}
