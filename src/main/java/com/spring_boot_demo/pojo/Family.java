package com.spring_boot_demo.pojo;

import jakarta.persistence.*;

@Table(name = "family")
@Entity
public class Family {
    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "account")
    private String account;

    @Column(name = "password")
    private String password;

    @Column(name = "member_name")
    private String memberName;

    @Column(name = "associated_old")
    private String associatedOld;

    @Column(name = "phone")
    private Long phone;

    @Column(name = "address")
    private String address;

    @Column(name = "elder_room")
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
        return "Family{" +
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
