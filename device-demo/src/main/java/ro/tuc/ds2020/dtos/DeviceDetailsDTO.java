package ro.tuc.ds2020.dtos;

public class DeviceDetailsDTO {
    private String description;
    private String address;
    private double maxHourlyConsumption;

    public DeviceDetailsDTO() {
    }

    public DeviceDetailsDTO( String description, String address, double maxHourlyConsumption) {

        this.description = description;
        this.address = address;
        this.maxHourlyConsumption = maxHourlyConsumption;
    }


    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public double getMaxHourlyConsumption() {
        return maxHourlyConsumption;
    }

    public void setMaxHourlyConsumption(double maxHourlyConsumption) {
        this.maxHourlyConsumption = maxHourlyConsumption;
    }
}
