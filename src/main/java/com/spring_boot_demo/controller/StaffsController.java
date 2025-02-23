package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.Staffs;
import com.spring_boot_demo.pojo.dto.StaffsDto;
import com.spring_boot_demo.service.IStaffsService;
import com.spring_boot_demo.service.StaffsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind .annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sys/staffs")
public class StaffsController {
    @Autowired
    IStaffsService staffsService;

    @PostMapping("/login")
    public ResponseMessage login(@Validated @RequestBody Staffs staffs) {
        Staffs staffsNew = staffsService.login(staffs);
        if (staffsNew == null) {
            return ResponseMessage.error("账号或者密码错误");
        }
        return ResponseMessage.success(staffsNew);
    }

    @PostMapping("/logout")
    public ResponseMessage logout(@RequestBody Staffs staffs) {
        Staffs staffsNew = staffsService.logout(staffs);
        if (staffsNew == null) {
            return ResponseMessage.error("账号不存在");
        }
        return ResponseMessage.success("退出登录成功");
    }

    @PostMapping
    public ResponseMessage add(@Validated @RequestBody StaffsDto staffs){

       Staffs staffsNew = staffsService.add(staffs);
        return ResponseMessage.success(staffsNew);
    }
    @GetMapping("/{id}")
    public ResponseMessage getStaff(@PathVariable Integer id){
        Staffs staffsNew = staffsService.getStaff(id);
        return ResponseMessage.success(staffsNew);
    }
    @GetMapping
    public ResponseMessage getAllStaff(){
        List <Staffs> staffsNew = (List<Staffs>) staffsService.getAllStaff();
        return ResponseMessage.success(staffsNew);
    }

    @PutMapping
    public ResponseMessage edit(@Validated @RequestBody Staffs staffs){
        Staffs staffsNew = staffsService.edit(staffs);
        return ResponseMessage.success(staffsNew);
    }
    @DeleteMapping("{id}")
    public ResponseMessage delStaff(@PathVariable Integer id){
        staffsService.delStaff(id);
       return ResponseMessage.success();
    }

}
