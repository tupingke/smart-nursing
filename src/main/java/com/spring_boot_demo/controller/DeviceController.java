package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.Device;
import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.dto.AccountRequest;
import com.spring_boot_demo.service.IDeviceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sys/device")
public class DeviceController {
    @Autowired
    IDeviceService deviceService;

    @GetMapping
    public ResponseMessage getAllDevice(){
        List <Device> deviceNew = (List<Device>) deviceService.getAllDevice();
        return ResponseMessage.success(deviceNew);
    }

    @PostMapping("/find-by-account")
    public ResponseMessage getDeviceByAccount(@RequestBody Device device){
        String account = device.getAccount();
        List<Device> devices = deviceService.getDeviceByAccount(account);
        return ResponseMessage.success(devices);
    }

    @PostMapping("/find/accounts")
    public ResponseMessage getDeviceByAccounts(@RequestBody AccountRequest accountRequest){
        String[] accounts = accountRequest.getAccounts();
        List<Device> devicesList = deviceService.getDeviceByAccounts(accounts);
        return ResponseMessage.success(devicesList);
    }

    @PostMapping
    public ResponseMessage add(@Validated @RequestBody Device device){
        Device device1 = deviceService.add(device);
        return ResponseMessage.success(device1);
    }

    @PutMapping
    public ResponseMessage edit(@Validated @RequestBody Device device){
        Device device1 = deviceService.edit(device);
        return ResponseMessage.success(device1);
    }
}
