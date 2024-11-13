package ro.tuc.ds2020.dtos.builders;

import ro.tuc.ds2020.dtos.UserDTO;
import ro.tuc.ds2020.dtos.UserDetailsDTO;
import ro.tuc.ds2020.entities.Userr;

public class UserBuilder {

    private UserBuilder() {
    }

    public static UserDTO toUserDTO(Userr user) {
        return new UserDTO(user.getId(), user.getName(), user.getRole());
    }

    public static UserDetailsDTO toUserDetailsDTO(Userr user) {
        return new UserDetailsDTO(user.getName(), user.getPassword(), user.getRole());
    }



    public static Userr toEntity(UserDetailsDTO userDetailsDTO) {
        return new Userr(
                userDetailsDTO.getName(),
                userDetailsDTO.getPassword(),
                userDetailsDTO.getRole());
    }
}
