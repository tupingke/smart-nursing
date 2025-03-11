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

    @Column(name="age")
    private Integer age;

    @Column(name="illness")
    private String illness;

    @Column(name="nurse")
    private String nurse;

    @Column(name="nurse_phone")
    private Long nursePhone;

    @Column(name="family_name")
    private String familyName;

    @Column(name="family_phone")
    private Long familyPhone;

    @Column(name="room")
    private String room;

    @Column(name="enter_day")
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
    private Date enterDay;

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

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getIllness() {
        return illness;
    }

    public void setIllness(String illness) {
        this.illness = illness;
    }

    public String getNurse() {
        return nurse;
    }

    public void setNurse(String nurse) {
        this.nurse = nurse;
    }

    public Long getNursePhone() {
        return nursePhone;
    }

    public void setNursePhone(Long nursePhone) {
        this.nursePhone = nursePhone;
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

    @Override
    public String toString() {
        return "ElderInfo{" +
                "id=" + id +
                ", account='" + account + '\'' +
                ", name='" + name + '\'' +
                ", age=" + age +
                ", illness='" + illness + '\'' +
                ", nurse='" + nurse + '\'' +
                ", nursePhone=" + nursePhone +
                ", familyName='" + familyName + '\'' +
                ", familyPhone=" + familyPhone +
                ", room='" + room + '\'' +
                ", enterDay=" + enterDay +
                ", address='" + address + '\'' +
                '}';
    }
}
