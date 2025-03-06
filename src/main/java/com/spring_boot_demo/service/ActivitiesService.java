package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Activities;
import com.spring_boot_demo.repository.ActivitiesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ActivitiesService implements IActivitiesService{
    @Autowired
    ActivitiesRepository activitiesRepository;

    @Override
    public List<Activities> getAll() {
        return (List<Activities>) activitiesRepository.findAll();
    }

    @Override
    public Activities add(Activities activities) {
        return activitiesRepository.save(activities);
    }

    @Override
    public void del(Integer id) {
        activitiesRepository.deleteById(id);
    }

    @Override
    public Activities edit(Activities activities) {
        return activitiesRepository.save(activities);
    }
}
