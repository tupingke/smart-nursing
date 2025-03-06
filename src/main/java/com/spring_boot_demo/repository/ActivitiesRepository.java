package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.Activities;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ActivitiesRepository  extends CrudRepository<Activities,Integer> {

}
