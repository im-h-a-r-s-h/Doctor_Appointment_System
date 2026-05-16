package hospital_system.service.impl;

import hospital_system.entity.Slot;
import hospital_system.entity.Shift;
import hospital_system.repository.SlotRepository;
import hospital_system.repository.ShiftRepository;
import hospital_system.service.SlotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalTime;
import java.util.List;

@Service
public class SlotServiceImpl implements SlotService {

    @Autowired
    private SlotRepository slotRepository;

    @Autowired
    private ShiftRepository shiftRepository;

    @Override
    public Slot createSlot(Long shiftId, LocalTime time, int tokenNumber) {
        Shift shift = shiftRepository.findById(shiftId).orElseThrow(() -> new RuntimeException("Shift not found"));

        Slot slot = new Slot();
        slot.setShift(shift);
        slot.setTime(time);
        slot.setTokenNumber(tokenNumber);
        slot.setBooked(false);

        return slotRepository.save(slot);
    }

    @Override
    public List<Slot> getAvailableSlots(Long shiftId) {
        return slotRepository.findByShiftIdAndIsBookedFalse(shiftId);
    }
}
