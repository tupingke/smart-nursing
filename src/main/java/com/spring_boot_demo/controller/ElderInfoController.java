package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.ElderInfo;
import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.dto.AccountRequest;
import com.spring_boot_demo.service.IElderInfoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sys/elder")
public class ElderInfoController {
    @Autowired
    IElderInfoService elderInfoService;

    @GetMapping
    public ResponseMessage getAll(){
        List<ElderInfo> elderInfoNew = (List<ElderInfo>) elderInfoService.getAllElderInfo();
        return ResponseMessage.success(elderInfoNew);
    }
    @PostMapping
    public ResponseMessage add(@Validated @RequestBody ElderInfo elderInfo){
        ElderInfo elderInfNew = elderInfoService.add(elderInfo);
        return ResponseMessage.success(elderInfNew);
    }
    @DeleteMapping("{id}")
    public ResponseMessage del(@PathVariable Integer id){
        elderInfoService.del(id);
        return ResponseMessage.success();
    }
    @PutMapping
    public ResponseMessage edit(@Validated @RequestBody ElderInfo elderInfo){
        ElderInfo elderInfoNew = elderInfoService.edit(elderInfo);
        return ResponseMessage.success(elderInfoNew);
    }
    @PostMapping("/find/account")
    public ResponseMessage getByAccount(@RequestBody ElderInfo elderInfo){
        String account = elderInfo.getAccount();
        List<ElderInfo> elderInfos = elderInfoService.getByAccount(account);
        return ResponseMessage.success(elderInfos);
    }
    @PostMapping("/find/accounts")
    public ResponseMessage getAccounts(@RequestBody AccountRequest accountRequest){
        String[] accounts = accountRequest.getAccounts();
        List<ElderInfo> elderInfos = elderInfoService.getAccountsByAccounts(accounts);
        return ResponseMessage.success(elderInfos);
    }
}
