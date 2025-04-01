package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.DeviceWeb;
import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.dto.AccountRequest;
import com.spring_boot_demo.service.IDeviceWebService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sys/device_web")
public class DeviceWebController {
    @Autowired
    IDeviceWebService deviceWebService;

    @GetMapping
    public ResponseMessage getAllDevice(){
        List <DeviceWeb> deviceNew = (List<DeviceWeb>) deviceWebService.getAllDevice();
        return ResponseMessage.success(deviceNew);
    }

    @PostMapping("/find-by-account")
    public ResponseMessage getDeviceByAccount(@RequestBody DeviceWeb device){
        String account = device.getAccount();
        List<DeviceWeb> devices = deviceWebService.getDeviceByAccount(account);
        return ResponseMessage.success(devices);
    }

    @PostMapping("/find/accounts")
    public ResponseMessage getDeviceByAccounts(@RequestBody AccountRequest accountRequest){
        String[] accounts = accountRequest.getAccounts();
        List<DeviceWeb> devicesList = deviceWebService.getDeviceByAccounts(accounts);
        return ResponseMessage.success(devicesList);
    }

    @PostMapping
    public ResponseMessage add(@Validated @RequestBody DeviceWeb device){
        DeviceWeb device1 = deviceWebService.add(device);
        return ResponseMessage.success(device1);
    }

    @PutMapping
    public ResponseMessage edit(@Validated @RequestBody DeviceWeb device){
        DeviceWeb device1 = deviceWebService.edit(device);
        return ResponseMessage.success(device1);
    }
}
