package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.DataInfo;
import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.dto.AccountRequest;
import com.spring_boot_demo.service.IDataInfoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/elder/data")
public class DataInfoController {
    @Autowired
    IDataInfoService dataInfoService;

    @GetMapping
    public ResponseMessage getAll(){
        List<DataInfo> dataInfoList = (List<DataInfo>) dataInfoService.getAll();
        return ResponseMessage.success(dataInfoList);
    }

    @PostMapping
    public ResponseMessage add(@RequestBody DataInfo dataInfo){
        DataInfo dataInfo1 = dataInfoService.add(dataInfo);
        return ResponseMessage.success(dataInfo1);
    }

    @PutMapping
    public ResponseMessage edit(@RequestBody DataInfo dataInfo){
        DataInfo dataInfo1 = dataInfoService.edit(dataInfo);
        return ResponseMessage.success(dataInfo1);
    }

    @PostMapping("/find/accounts")
    public ResponseMessage getByAccounts(@RequestBody AccountRequest accountRequest){
        String[] accounts = accountRequest.getAccounts();
        List<DataInfo> dataInfoList = dataInfoService.getByAccounts(accounts);
        return ResponseMessage.success(dataInfoList);
    }
}
