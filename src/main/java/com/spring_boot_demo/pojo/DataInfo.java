package com.spring_boot_demo.pojo;

import jakarta.persistence.*;

@Table(name="data")
@Entity
public class DataInfo {
    @Id
    @Column(name="id")
    private int id;

    @Column(name="date")
    private String date;

    @Column(name="elder_account")
    private String account;

    @Column(name="elder_name")
    private String name;

    @Column(name="heart")
    private String heart;

    @Column(name="spo2")
    private String spo2;

    @Column(name="tem")
    private String tem;

    @Column(name="fall_status")
    private Integer fallStatus;

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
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
    }

    public String getHeart() {
        return heart;
    }

    public void setHeart(String heart) {
        this.heart = heart;
    }

    public String getSpo2() {
        return spo2;
    }

    public void setSpo2(String spo2) {
        this.spo2 = spo2;
    }

    public String getTem() {
        return tem;
    }

    public void setTem(String tem) {
        this.tem = tem;
    }

    public Integer getFallStatus() {
        return fallStatus;
    }

    public void setFallStatus(Integer fallStatus) {
        this.fallStatus = fallStatus;
    }

    @Override
    public String toString() {
        return "DataInfo{" +
                "id=" + id +
                ", date='" + date + '\'' +
                ", account='" + account + '\'' +
                ", name='" + name + '\'' +
                ", heart='" + heart + '\'' +
                ", spo2='" + spo2 + '\'' +
                ", tem='" + tem + '\'' +
                ", fallStatus=" + fallStatus +
                '}';
    }
}
