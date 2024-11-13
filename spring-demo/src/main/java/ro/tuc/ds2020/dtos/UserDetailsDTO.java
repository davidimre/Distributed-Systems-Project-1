package ro.tuc.ds2020.dtos;

import ro.tuc.ds2020.Enum.UserRole;

import javax.validation.constraints.NotNull;
import java.util.Objects;

public class UserDetailsDTO {


    @NotNull
    private String name;
    @NotNull
    private String password;
    @NotNull
    private UserRole role;

    public UserDetailsDTO() {
    }

    public UserDetailsDTO(String name, String password, UserRole role) {
        this.name = name;
        this.password = password;
        this.role = role;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public UserRole getRole() {
        return role;
    }

    public void setRole(UserRole role) {
        this.role = role;
    }


}
