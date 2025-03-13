package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.Family;
import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.dto.AccountRequest;
import com.spring_boot_demo.service.IFamilyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sys/family")
public class FamilyController {
    @Autowired
    IFamilyService familyService;

    @PostMapping("/login")
    public ResponseMessage login(@Validated @RequestBody Family family) {
        Family familyNew = familyService.login(family);
        if (familyNew == null) {
            return ResponseMessage.error("账号或者密码错误");
        }
        return ResponseMessage.success(familyNew);
    }

    @PostMapping("/logout")
    public ResponseMessage logout(@RequestBody Family family) {
        Family familyNew = familyService.logout(family);
        if (familyNew == null) {
            return ResponseMessage.error("账号不存在");
        }
        return ResponseMessage.success("退出登录成功");
    }
    
    @PostMapping("/find")
    public ResponseMessage getByAccounts(@RequestBody AccountRequest accountRequest){
        String[] accounts = accountRequest.getAccounts();
        List<Family> familyList = familyService.getByAccounts(accounts);
        return ResponseMessage.success(familyList);
    }

    @GetMapping
    public ResponseMessage getAllFamily(){
        List<Family> familyNew = (List<Family>) familyService.getAllFamily();
        return ResponseMessage.success(familyNew);
    }

    @PutMapping
    public ResponseMessage edit(@RequestBody Family family){
        Family familyNew = familyService.edit(family);
        return ResponseMessage.success(familyNew);
    }
}
