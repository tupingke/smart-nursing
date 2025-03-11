package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Staffs;
import com.spring_boot_demo.pojo.dto.StaffsDto;
import com.spring_boot_demo.repository.StaffsRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StaffsService implements IStaffsService {

    @Autowired
    StaffsRepository staffsRepository;

    @Override
    public Staffs add(StaffsDto staffs) {
        Staffs staffsPojo = new Staffs();
        BeanUtils.copyProperties(staffs, staffsPojo);

        return staffsRepository.save(staffsPojo);
    }

    @Override
    public Staffs getStaff(Integer id) {

        return staffsRepository.findById(id).orElseThrow(() -> {
            throw new IllegalArgumentException("用户不存在，参数异常");
        });
    }

    @Override
    public List<Staffs> getAllStaff() {
        return (List<Staffs>) staffsRepository.findAll();
    }

    @Override
    public Staffs edit(Staffs staffs) {
        return staffsRepository.save(staffs);
    }

    @Override
    public void delStaff(Integer id) {
         staffsRepository.deleteById(id);
    }

    @Override
    public Staffs login(Staffs staffs) {
        Staffs staffFromDb = staffsRepository.findByAccount(staffs.getAccount());
        if (staffFromDb == null) {
            return null;
        }
        if (!staffs.getPassword().equals(staffFromDb.getPassword())) {
            return null;
        }
        staffFromDb.setStatus(1);
        staffsRepository.save(staffFromDb);
        return staffFromDb;
    }

    @Override
    public Staffs logout(Staffs staffs) {
        Staffs staffFromDb = staffsRepository.findByAccount(staffs.getAccount());
        if (staffFromDb == null) {
            return null;
        }
        staffFromDb.setStatus(0);
        staffsRepository.save(staffFromDb);
        return staffFromDb;
    }



}
