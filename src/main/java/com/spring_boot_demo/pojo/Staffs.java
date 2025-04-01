package com.spring_boot_demo.pojo;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import org.springframework.format.annotation.DateTimeFormat;

import java.util.Date;

@Table(name="staffs")
@Entity
public class Staffs {
    @Id
    @Column(name="id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "name")
    private String name;

    @Column(name="account")
    private String account;

    @Column(name="job")
    private String job;

    @Column(name="password")
    private String password;

    @Column(name="phone")
    private Long phone;

    @Column(name="enter_date")
//    @DateTimeFormat(pattern = "yyyy-MM-dd")
    @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
    public Date enterDate;

    @Column(name="authority")
    private String authority;

    @Column(name="care_elder")
    private String careElder;

    @Column(name="status")
    private Integer status;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAccount() {
        return account;
    }

    public void setAccount(String account) {
        this.account = account;
    }

    public String getJob() {
        return job;
    }

    public void setJob(String job) {
        this.job = job;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Long getPhone() {
        return phone;
    }

    public void setPhone(Long phone) {
        this.phone = phone;
    }

    public Date getEnterDate() {
        return enterDate;
    }

    public void setEnterDate(Date enterDate) {
        this.enterDate = enterDate;
    }

    public String getAuthority() {
        return authority;
    }

    public void setAuthority(String authority) {
        this.authority = authority;
    }

    public String getCareElder() {
        return careElder;
    }

    public void setCareElder(String careElder) {
        this.careElder = careElder;
    }

    public Integer getStatus() {
        return status;
    }

    public void setStatus(Integer status) {
        this.status = status;
    }

    @PrePersist
    public void generatePassword() {
//        this.status = 0;
        this.account = String.valueOf(System.currentTimeMillis());
        if (password == null || password.isEmpty()) {
            if (phone != null) {
                String phoneStr = phone.toString();
                if (phoneStr.length() >= 6) {
                    this.password = phoneStr.substring(phoneStr.length() - 6);
                }
            }
        }
    }

    @Override
    public String toString() {
        return "Staffs{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", account='" + account + '\'' +
                ", job='" + job + '\'' +
                ", password='" + password + '\'' +
                ", phone=" + phone +
                ", enterDate='" + enterDate + '\'' +
                ", authority='" + authority + '\'' +
                ", careElder='" + careElder + '\'' +
                ", status=" + status +
                '}';
    }
}
