package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Staffs;
import com.spring_boot_demo.pojo.dto.StaffsDto;
import com.spring_boot_demo.repository.StaffsRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StaffsService implements IStaffsService{

    @Autowired
    StaffsRepository staffsRepository;

    @Override
    public Staffs add(StaffsDto staffs) {
        Staffs staffsPojo = new Staffs();
        BeanUtils.copyProperties(staffs,staffsPojo);

        return staffsRepository.save(staffsPojo);
    }
}
