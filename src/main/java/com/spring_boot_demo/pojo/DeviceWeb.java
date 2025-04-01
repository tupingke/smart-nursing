package com.spring_boot_demo.pojo;
import jakarta.persistence.*;


@Table(name="system_code_web")
@Entity
public class DeviceWeb {
    @Id
    @Column(name="id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name="account")
    private String account;

    @Column(name="client_id")
    private String clientId;

    @Column(name="username")
    private String username;

    @Column(name="passwd")
    private String passwd;

    @Column(name="url")
    private String url;

    @Column(name="device_name")
    private String deviceName;

    @Column(name="device_key")
    private String deviceKey;

    @Column(name="elder_name")
    private String elderName;

    public String getElderName() {
        return elderName;
    }

    public void setElderName(String elderName) {
        this.elderName = elderName;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getAccount() {
        return account;
    }

    public void setAccount(String account) {
        this.account = account;
    }

    public String getClientId() {
        return clientId;
    }

    public void setClientId(String clientId) {
        this.clientId = clientId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPasswd() {
        return passwd;
    }

    public void setPasswd(String passwd) {
        this.passwd = passwd;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getDeviceName() {
        return deviceName;
    }

    public void setDeviceName(String deviceName) {
        this.deviceName = deviceName;
    }

    public String getDeviceKey() {
        return deviceKey;
    }

    public void setDeviceKey(String deviceKey) {
        this.deviceKey = deviceKey;
    }

    @Override
    public String toString() {
        return "Device{" +
                "id=" + id +
                ", account='" + account + '\'' +
                ", clientId='" + clientId + '\'' +
                ", username='" + username + '\'' +
                ", passwd='" + passwd + '\'' +
                ", url='" + url + '\'' +
                ", deviceName='" + deviceName + '\'' +
                ", deviceKey='" + deviceKey + '\'' +
                ", elderName='" + elderName + '\'' +
                '}';
    }
}
