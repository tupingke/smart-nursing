package com.spring_boot_demo.repository;
import com.spring_boot_demo.pojo.Family;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FamilyRepository extends CrudRepository<Family,Integer> {
    Family findByAccount(String account);
    List<Family> findByAccountIn(List<String> accounts);
}
