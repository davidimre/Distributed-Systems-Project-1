package ro.tuc.ds2020.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import ro.tuc.ds2020.entities.Device;

import java.util.List;

public interface DeviceRepository extends JpaRepository<Device, Integer> {

    // Example: JPA generate Query by Field
    List<Device> findByAddress(String address);

    // Example: Custom query to find devices by maxHourlyConsumption
    @Query(value = "SELECT d FROM Device d WHERE d.maxHourlyConsumption > :consumption")
    List<Device> findByMaxHourlyConsumptionGreaterThan(@Param("consumption") double consumption);
}
