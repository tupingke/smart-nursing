package com.spring_boot_demo.pojo;
import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import org.springframework.format.annotation.DateTimeFormat;

import java.util.Date;

@Table(name="elder_information")
@Entity
public class ElderInfo {
    @Id
    @Column(name="id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name="account")
    private String account;

    @Column(name="name")
    private String name;

    @Column(name="gender")
    private String gender;

    @Column(name="illness")
    private String illness;

    @Column(name="family_name")
    private String familyName;

    @Column(name="family_phone")
    private Long familyPhone;

    @Column(name="room")
    private String room;

    @Column(name="enter_day")
//    @DateTimeFormat(pattern = "yyyy-MM-dd")
    @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
    private Date enterDay;

    @Column(name="birth")
//    @DateTimeFormat(pattern = "yyyy-MM-dd")
    @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
    private Date birth;

    public Date getBirth() {
        return birth;
    }

    public void setBirth(Date birth) {
        this.birth = birth;
    }

    @Column(name="address")
    private String address;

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

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
        this.familyName = name + "家属";
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getIllness() {
        return illness;
    }

    public void setIllness(String illness) {
        this.illness = illness;
    }

    public String getFamilyName() {
        return familyName;
    }

    public void setFamilyName(String familyName) {
        this.familyName = familyName;
    }

    public Long getFamilyPhone() {
        return familyPhone;
    }

    public void setFamilyPhone(Long familyPhone) {
        this.familyPhone = familyPhone;
    }

    public String getRoom() {
        return room;
    }

    public void setRoom(String room) {
        this.room = room;
    }

    public Date getEnterDay() {
        return enterDay;
    }

    public void setEnterDay(Date enterDay) {
        this.enterDay = enterDay;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    @PrePersist
    public void prePersist() {
        if (account == null) {
            account = String.valueOf(System.currentTimeMillis());
        }
    }

    @Override
    public String toString() {
        return "ElderInfo{" +
                "id=" + id +
                ", account='" + account + '\'' +
                ", name='" + name + '\'' +
                ", gender=" + gender +
                ", illness='" + illness + '\'' +
                ", familyName='" + familyName + '\'' +
                ", familyPhone=" + familyPhone +
                ", room='" + room + '\'' +
                ", enterDay=" + enterDay +
                ", birth=" + birth +
                ", address='" + address + '\'' +
                '}';
    }
}
