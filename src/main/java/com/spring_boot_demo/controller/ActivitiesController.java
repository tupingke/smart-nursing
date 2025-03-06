package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.Activities;
import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.service.IActivitiesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sys/activity")
public class ActivitiesController {

    @Autowired
    IActivitiesService activitiesService;

    @GetMapping
    public ResponseMessage getAll(){
        List< Activities> activitiesNew = (List<Activities>) activitiesService.getAll();
        return ResponseMessage.success(activitiesNew);
    }
    @PostMapping
    public ResponseMessage add(@RequestBody Activities activities){
        Activities activitiesNew = activitiesService.add(activities);
        return ResponseMessage.success(activitiesNew);
    }

    @DeleteMapping("{id}")
    public ResponseMessage del(@PathVariable Integer id){
        activitiesService.del(id);
        return ResponseMessage.success();
    }

    @PutMapping
    public ResponseMessage edit(@RequestBody Activities activities){
        Activities activitiesNew = activitiesService.edit(activities);
        return ResponseMessage.success(activitiesNew);
    }
}
