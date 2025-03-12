package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Device;

import java.util.List;

public interface IDeviceService {
    Iterable<Device> getAllDevice();

    List<Device> getDeviceByAccount(String account);

    Device add(Device device);

    Device edit(Device device);

    List<Device> getDeviceByAccounts(String[] accounts);
}
