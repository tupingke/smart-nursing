package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.ElderRequire;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ElderRequireRepository extends CrudRepository<ElderRequire,Integer> {
    List<ElderRequire> findByAccountIn(List<String> accounts);
}
