package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Device;
import com.spring_boot_demo.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DeviceService implements IDeviceService{
    @Autowired
    DeviceRepository deviceRepository;

    @Override
    public List<Device> getAllDevice(){
        return (List<Device>) deviceRepository.findAll();
    }

    @Override
    public List<Device> getDeviceByAccount(String account) {
        return deviceRepository.findByAccount(account);
    }

    @Override
    public Device add(Device device) {
        return deviceRepository.save(device);
    }

    @Override
    public Device edit(Device device) {
        return deviceRepository.save(device);
    }

    @Override
    public List<Device> getDeviceByAccounts(String[] accounts) {
        return deviceRepository.findByAccountIn(accounts);
    }
}
