package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.Family;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FamillyRepository extends CrudRepository<Family,Integer> {
    Family findByAccount(String account);
}
