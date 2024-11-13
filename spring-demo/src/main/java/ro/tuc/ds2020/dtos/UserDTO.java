package ro.tuc.ds2020.dtos;

import org.springframework.hateoas.RepresentationModel;
import ro.tuc.ds2020.Enum.UserRole;

import java.util.Objects;

public class UserDTO extends RepresentationModel<UserDTO> {
    private int id;
    private String name;
    private UserRole role; // "admin" or "client"

    public UserDTO() {
    }

    public UserDTO(int id, String name, UserRole role) {
        this.id = id;
        this.name = name;
        this.role = role;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public UserRole getRole() {
        return role;
    }

    public void setRole(UserRole role) {
        this.role = role;
    }

}
