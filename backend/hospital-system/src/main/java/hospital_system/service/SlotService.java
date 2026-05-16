package hospital_system.service;

import hospital_system.entity.Slot;

import java.time.LocalTime;
import java.util.List;

public interface SlotService {
    Slot createSlot(Long shiftId, LocalTime time, int tokenNumber);
    List<Slot> getAvailableSlots(Long shiftId);
}
