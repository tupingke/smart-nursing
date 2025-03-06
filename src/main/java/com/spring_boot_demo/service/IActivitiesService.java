package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Activities;

public interface IActivitiesService {
    Iterable<Activities> getAll();

    Activities add(Activities activities);

    void del(Integer id);

    Activities edit(Activities activities);
}
