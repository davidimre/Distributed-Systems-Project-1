package ro.tuc.ds2020;

public class JwtResponseDTO {

    private int id;
    private String jwt;

    public JwtResponseDTO(int id, String jwt) {
        this.id = id;
        this.jwt = jwt;
    }

    public int getId() { return id; }
    public String getJwt() { return jwt; }
}
