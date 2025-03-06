package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.ElderRequire;
import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.dto.AccountRequest;
import com.spring_boot_demo.service.IElderRequireService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sys/elder_msg")
public class ElderRequireController {
    @Autowired
    IElderRequireService elderRequireService;

    @GetMapping
    public ResponseMessage getAll(){
        List< ElderRequire> elderRequireNew = (List<ElderRequire>) elderRequireService.getAll();
        return ResponseMessage.success(elderRequireNew);
    }

    @PostMapping("/find")
    public ResponseMessage getByAccounts(@RequestBody AccountRequest accountRequest){
        String[] accounts = accountRequest.getAccounts();
        List<ElderRequire> elderRequires = elderRequireService.getByAccounts(accounts);
        return ResponseMessage.success(elderRequires);
    }

    @PostMapping
    public ResponseMessage add(@RequestBody ElderRequire elderRequire){
        ElderRequire elderRequire1 = elderRequireService.add(elderRequire);
        return ResponseMessage.success(elderRequire1);
    }

    @DeleteMapping("{id}")
    public  ResponseMessage del(@PathVariable Integer id){
        elderRequireService.del(id);
        return ResponseMessage.success();
    }
}
