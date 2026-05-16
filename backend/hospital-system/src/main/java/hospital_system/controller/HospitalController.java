package hospital_system.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import hospital_system.entity.*;
import hospital_system.service.HospitalService;
import java.util.*;

@RestController
@CrossOrigin
public class HospitalController {

 @Autowired HospitalService s;

 @PostMapping("/login") public String login(@RequestBody User u){ return s.login(u);}
 @PostMapping("/register") public User reg(@RequestBody User u){ return s.register(u);}

 @PostMapping("/admin/doctor") public Doctor add(@RequestBody Doctor d){ return s.addDoctor(d);}
 @PutMapping("/admin/doctor/{id}") public Doctor upd(@PathVariable Long id,@RequestBody Doctor d){ return s.updateDoctor(id,d);}
 @DeleteMapping("/admin/doctor/{id}") public void del(@PathVariable Long id){ s.deleteDoctor(id);}
 @GetMapping("/doctors") public List<Doctor> docs(){ return s.getDoctors();}

 @PostMapping("/admin/shift") public Shift shift(@RequestBody Shift sft){ return s.assignShift(sft);}
 @GetMapping("/doctor/shifts/{id}") public List<Shift> shifts(@PathVariable Long id){ return s.getShifts(id);}

 @PostMapping("/appointments") public Appointment book(@RequestBody Appointment a){ return s.book(a);}
 @GetMapping("/appointments") public List<Appointment> all(){ return s.allAppointments();}
 @GetMapping("/doctor/appointments/{id}") public List<Appointment> docApp(@PathVariable Long id){ return s.doctorAppointments(id);}

 @PutMapping("/doctor/update/{id}")
 public Appointment updStatus(@PathVariable Long id,@RequestBody Map<String,String> m){
  return s.updateStatus(id,m.get("status"),m.get("prescription"),m.get("video"));
 }

 @GetMapping("/admin/revenue") public double rev(){ return s.revenue();}
}
