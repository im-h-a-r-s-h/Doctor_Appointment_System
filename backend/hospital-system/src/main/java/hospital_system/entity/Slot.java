package hospital_system.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalTime;

@Entity
@Data
public class Slot {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Shift shift;

    private LocalTime time;

    private int tokenNumber;

    private boolean isBooked = false;
}
