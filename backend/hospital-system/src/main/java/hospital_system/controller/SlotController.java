package hospital_system.controller;

import hospital_system.entity.Slot;
import hospital_system.service.SlotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalTime;
import java.util.List;

@RestController
@RequestMapping("/api/slots")
public class SlotController {

    @Autowired
    private SlotService slotService;

    @PostMapping("/create")
    public Slot createSlot(@RequestParam Long shiftId, @RequestParam String time, @RequestParam int token) {
        return slotService.createSlot(shiftId, LocalTime.parse(time), token);
    }

    @GetMapping("/available/{shiftId}")
    public List<Slot> getAvailableSlots(@PathVariable Long shiftId) {
        return slotService.getAvailableSlots(shiftId);
    }
}
