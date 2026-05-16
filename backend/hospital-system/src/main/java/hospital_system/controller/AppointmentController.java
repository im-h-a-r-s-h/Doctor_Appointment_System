package hospital_system.controller;

import hospital_system.entity.Appointment;
import hospital_system.entity.Doctor;
import hospital_system.repository.DoctorRepository;
import hospital_system.service.AppointmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin
public class AppointmentController {

    private final AppointmentService service;
    private final DoctorRepository doctorRepo;

    public AppointmentController(AppointmentService service, DoctorRepository doctorRepo) {
        this.service = service;
        this.doctorRepo = doctorRepo;
    }

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return service.getAllAppointments();
    }

    @PostMapping
    public Appointment bookAppointment(@RequestBody Appointment appointment) {
        Doctor doc = doctorRepo.findById(appointment.getDoctor().getId()).orElse(null);
        appointment.setDoctor(doc);
        appointment.setStatus("confirmed");
        return service.saveAppointment(appointment);
    }
}
