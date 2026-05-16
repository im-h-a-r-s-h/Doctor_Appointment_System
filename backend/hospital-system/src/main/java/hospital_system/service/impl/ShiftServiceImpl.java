package hospital_system.service.impl;

import hospital_system.entity.Shift;
import hospital_system.repository.ShiftRepository;
import hospital_system.service.ShiftService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ShiftServiceImpl implements ShiftService {

    @Autowired
    private ShiftRepository shiftRepository;

    @Override
    public Shift addShift(Shift shift) {
        return shiftRepository.save(shift);
    }

    @Override
    public List<Shift> getShiftsByDoctorAndDate(Long doctorId, LocalDate date) {
        return shiftRepository.findByDoctorIdAndDate(doctorId, date);
    }
}
