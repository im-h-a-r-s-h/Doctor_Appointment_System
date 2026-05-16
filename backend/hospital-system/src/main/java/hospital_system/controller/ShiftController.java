package hospital_system.controller;

import hospital_system.entity.Shift;
import hospital_system.service.ShiftService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/shifts")
public class ShiftController {

    @Autowired
    private ShiftService shiftService;

    @PostMapping
    public Shift addShift(@RequestBody Shift shift) {
        return shiftService.addShift(shift);
    }

    @GetMapping("/doctor/{doctorId}/date/{date}")
    public List<Shift> getShifts(@PathVariable Long doctorId, @PathVariable String date) {
        return shiftService.getShiftsByDoctorAndDate(doctorId, LocalDate.parse(date));
    }
}
