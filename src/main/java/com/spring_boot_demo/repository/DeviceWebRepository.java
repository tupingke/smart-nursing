package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.DeviceWeb;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeviceWebRepository extends CrudRepository<DeviceWeb,Integer> {
    List<DeviceWeb> findByAccount(String account);
    List<DeviceWeb> findByAccountIn(String[] accounts);
}
