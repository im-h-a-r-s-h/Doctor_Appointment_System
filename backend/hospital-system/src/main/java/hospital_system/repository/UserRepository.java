package hospital_system.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import hospital_system.entity.User;
public interface UserRepository extends JpaRepository<User, Long> {
 User findByUsername(String username);
}
