package com.spring_boot_demo.pojo.dto;

import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

public class FamilyDto {

    private Integer id;
    private String account;
    private String password;
    private String memberName;
    private String associatedOld;
    private Long phone;
    private String address;
    private String elderRoom;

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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getMemberName() {
        return memberName;
    }

    public void setMemberName(String memberName) {
        this.memberName = memberName;
    }

    public String getAssociatedOld() {
        return associatedOld;
    }

    public void setAssociatedOld(String associatedOld) {
        this.associatedOld = associatedOld;
    }

    public Long getPhone() {
        return phone;
    }

    public void setPhone(Long phone) {
        this.phone = phone;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getElderRoom() {
        return elderRoom;
    }

    public void setElderRoom(String elderRoom) {
        this.elderRoom = elderRoom;
    }

    @Override
    public String toString() {
        return "FamilyDto{" +
                "id=" + id +
                ", account='" + account + '\'' +
                ", password='" + password + '\'' +
                ", memberName='" + memberName + '\'' +
                ", associatedOld='" + associatedOld + '\'' +
                ", phone=" + phone +
                ", address='" + address + '\'' +
                ", elderRoom='" + elderRoom + '\'' +
                '}';
    }
}
