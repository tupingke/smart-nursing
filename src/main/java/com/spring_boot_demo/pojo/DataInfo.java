package com.spring_boot_demo.pojo;

import jakarta.persistence.*;

@Table(name="data")
@Entity
public class DataInfo {
    @Id
    @Column(name="date")
    private String date;

    @Column(name="elder_account")
    private String account;

    @Column(name="elder_name")
    private String name;

    @Column(name="max_heart")
    private String maxHeart;

    @Column(name="max_spo2")
    private String maxSpo;

    @Column(name="max_tem")
    private String maxTem;

    @Column(name="fall_status")
    private Integer fallStatus;

    @Column(name="min_heart")
    private String minHeart;

    @Column(name="min_tem")
    private String minTem;

    @Column(name="min_spo2")
    private String minSpo;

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

    public String getMaxHeart() {
        return maxHeart;
    }

    public void setMaxHeart(String maxHeart) {
        this.maxHeart = maxHeart;
    }

    public String getMaxSpo() {
        return maxSpo;
    }

    public void setMaxSpo(String maxSpo) {
        this.maxSpo = maxSpo;
    }

    public String getMaxTem() {
        return maxTem;
    }

    public void setMaxTem(String maxTem) {
        this.maxTem = maxTem;
    }

    public Integer getFallStatus() {
        return fallStatus;
    }

    public void setFallStatus(Integer fallStatus) {
        this.fallStatus = fallStatus;
    }

    public String getMinHeart() {
        return minHeart;
    }

    public void setMinHeart(String minHeart) {
        this.minHeart = minHeart;
    }

    public String getMinTem() {
        return minTem;
    }

    public void setMinTem(String minTem) {
        this.minTem = minTem;
    }

    public String getMinSpo() {
        return minSpo;
    }

    public void setMinSpo(String minSpo) {
        this.minSpo = minSpo;
    }

    @Override
    public String toString() {
        return "DataInfo{" +
                "date='" + date + '\'' +
                ", account='" + account + '\'' +
                ", name='" + name + '\'' +
                ", maxHeart='" + maxHeart + '\'' +
                ", maxSpo='" + maxSpo + '\'' +
                ", maxTem='" + maxTem + '\'' +
                ", fallStatus=" + fallStatus +
                ", minHeart='" + minHeart + '\'' +
                ", minTem='" + minTem + '\'' +
                ", minSpo='" + minSpo + '\'' +
                '}';
    }
}
