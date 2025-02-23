package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Staffs;
import com.spring_boot_demo.pojo.dto.StaffsDto;

public interface IStaffsService {

    Staffs add(StaffsDto staffs);

    Staffs getStaff(Integer id);

    Iterable<Staffs> getAllStaff();


    Staffs edit(Staffs staffs);

    void delStaff(Integer id);

    Staffs login(Staffs staffs);

    Staffs logout(Staffs staffs);
}
