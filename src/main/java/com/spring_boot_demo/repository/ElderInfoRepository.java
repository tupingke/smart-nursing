package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.ElderInfo;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ElderInfoRepository extends CrudRepository<ElderInfo,Integer> {
    List<ElderInfo> findByAccount(String account);
    List<ElderInfo> findByAccountIn(String[] accounts);
}
