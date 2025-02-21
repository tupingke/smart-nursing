package com.spring_boot_demo.pojo.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.NotBlank;
import org.hibernate.validator.constraints.Length;

import java.util.Date;

public class StaffsDto {
    private Integer id;

    @NotBlank(message="用户名不能为空")//去除空格
    private String name;
    @NotBlank(message="账号不能为空")
    private String account;
    private String job;

    private Long phone;

    private String enterDate;
    private String authority;
    private String careElder;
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

    public Long getPhone() {
        return phone;
    }

    public void setPhone(Long phone) {
        this.phone = phone;
    }

    public String getEnterDate() {
        return enterDate;
    }

    public void setEnterDate(String enterDate) {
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

    @Override
    public String toString() {
        return "StaffsDto{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", account='" + account + '\'' +
                ", job='" + job + '\'' +
                ", phone=" + phone +
                ", enterDate='" + enterDate + '\'' +
                ", authority='" + authority + '\'' +
                ", careElder='" + careElder + '\'' +
                ", status=" + status +
                '}';
    }
}
