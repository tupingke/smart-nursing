package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.DataInfo;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DataInfoRepository extends CrudRepository<DataInfo, Integer> {
    List<DataInfo> findByAccountIn(List<String> accounts);
}

