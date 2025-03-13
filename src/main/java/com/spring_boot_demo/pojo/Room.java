package com.spring_boot_demo.pojo;

import jakarta.persistence.*;

@Table(name="room")
@Entity
public class Room {
    @Id
    @Column(name="id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name="room")
    private String room;

    @Column(name="elder_num")
    private Integer elderNum;

    @Column(name="bed_num")
    private Integer bedNum;

    @Column(name="empty_num")
    private Integer emptyNum;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getRoom() {
        return room;
    }

    public void setRoom(String room) {
        this.room = room;
    }

    public Integer getElderNum() {
        return elderNum;
    }

    public void setElderNum(Integer elderNum) {
        this.elderNum = elderNum;
    }

    public Integer getBedNum() {
        return bedNum;
    }

    public void setBedNum(Integer bedNum) {
        this.bedNum = bedNum;
    }

    public Integer getEmptyNum() {
        return emptyNum;
    }

    public void setEmptyNum(Integer emptyNum) {
        this.emptyNum = emptyNum;
    }

    @PrePersist
    @PreUpdate
    public void calculateEmptyNum() {
        if (bedNum != null && elderNum != null) {
            this.emptyNum = bedNum - elderNum;
        } else {
            this.emptyNum = 0;
        }
    }

    @Override
    public String toString() {
        return "Room{" +
                "id=" + id +
                ", room='" + room + '\'' +
                ", elderNum=" + elderNum +
                ", bedNum=" + bedNum +
                ", emptyNum=" + emptyNum +
                '}';
    }
}
