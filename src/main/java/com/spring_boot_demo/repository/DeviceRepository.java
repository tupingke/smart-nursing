package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.Device;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeviceRepository extends CrudRepository<Device,Integer> {
    List<Device> findByAccount(String account);
    List<Device> findByAccountIn(String[] accounts);
}
