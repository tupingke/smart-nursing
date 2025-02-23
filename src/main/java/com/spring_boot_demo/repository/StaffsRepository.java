package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.Staffs;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StaffsRepository extends CrudRepository<Staffs,Integer> {

    Staffs findByAccount(String account);
}
