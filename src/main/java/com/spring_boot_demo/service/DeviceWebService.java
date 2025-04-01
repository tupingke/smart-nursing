package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.DeviceWeb;
import com.spring_boot_demo.repository.DeviceWebRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DeviceWebService implements IDeviceWebService{
    @Autowired
    DeviceWebRepository DeviceWebRepository;

    @Override
    public List<DeviceWeb> getAllDevice(){
        return (List<DeviceWeb>) DeviceWebRepository.findAll();
    }

    @Override
    public List<DeviceWeb> getDeviceByAccount(String account) {
        return DeviceWebRepository.findByAccount(account);
    }

    @Override
    public DeviceWeb add(DeviceWeb device) {
        return DeviceWebRepository.save(device);
    }

    @Override
    public DeviceWeb edit(DeviceWeb device) {
        return DeviceWebRepository.save(device);
    }

    @Override
    public List<DeviceWeb> getDeviceByAccounts(String[] accounts) {
        return DeviceWebRepository.findByAccountIn(accounts);
    }
}
