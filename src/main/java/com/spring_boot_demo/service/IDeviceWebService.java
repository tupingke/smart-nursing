package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.DeviceWeb;

import java.util.List;

public interface IDeviceWebService {
    Iterable<DeviceWeb> getAllDevice();

    List<DeviceWeb> getDeviceByAccount(String account);

    DeviceWeb add(DeviceWeb device);

    DeviceWeb edit(DeviceWeb device);

    List<DeviceWeb> getDeviceByAccounts(String[] accounts);
}
