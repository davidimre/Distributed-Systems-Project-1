package ro.tuc.ds2020.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import ro.tuc.ds2020.entities.Userr;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<Userr, Integer> {

    // Example: JPA generate Query by Field
    Userr findByName(String name);

}
