package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.Staffs;
import com.spring_boot_demo.pojo.dto.StaffsDto;
import com.spring_boot_demo.service.IStaffsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/sys/staffs")
public class StaffsController {
    @Autowired
    IStaffsService staffsService;

    @PostMapping
    public ResponseMessage add(@Validated @RequestBody StaffsDto staffs){

       Staffs staffsNew = staffsService.add(staffs);
        return ResponseMessage.success(staffsNew);
    }

}
