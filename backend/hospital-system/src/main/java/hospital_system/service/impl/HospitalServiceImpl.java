package hospital_system.service.impl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import hospital_system.entity.*;
import hospital_system.repository.*;
import hospital_system.security.JwtUtil;
import hospital_system.service.HospitalService;
import java.util.*;

@Service
public class HospitalServiceImpl implements HospitalService {

 @Autowired UserRepository userRepo;
 @Autowired DoctorRepository docRepo;
 @Autowired AppointmentRepository appRepo;
 @Autowired ShiftRepository shiftRepo;
 @Autowired JwtUtil jwt;

 public String login(User u){
  User db=userRepo.findByUsername(u.getUsername());
    if(db!=null && db.getPassword().equals(u.getPassword()))
     return jwt.generateToken(db.getUsername(),db.getRole(), db.getId());
  return "Invalid";
 }

 public User register(User u){ return userRepo.save(u); }

 public Doctor addDoctor(Doctor d){ return docRepo.save(d); }
 public Doctor updateDoctor(Long id,Doctor d){
  d.setId(id); return docRepo.save(d);
 }
 public void deleteDoctor(Long id){ docRepo.deleteById(id); }
 public List<Doctor> getDoctors(){ return docRepo.findAll(); }

 public Shift assignShift(Shift s){ return shiftRepo.save(s); }
 public List<Shift> getShifts(Long id){ return shiftRepo.findByDoctorId(id); }

 public Appointment book(Appointment a){
  a.setStatus("confirmed");
  a.setToken(new Random().nextInt(100));
  return appRepo.save(a);
 }

 public List<Appointment> allAppointments(){ return appRepo.findAll(); }
 public List<Appointment> doctorAppointments(Long id){ return appRepo.findByDoctorId(id); }

 public Appointment updateStatus(Long id,String status,String p,String v){
  Appointment a=appRepo.findById(id).get();
  a.setStatus(status);
  a.setPrescription(p);
  a.setVideoLink(v);
  return appRepo.save(a);
 }

 public double revenue(){
  return appRepo.findAll().size()*500;
 }
}
