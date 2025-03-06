package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.ElderRequire;
import com.spring_boot_demo.repository.ElderRequireRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class ElderRequireService implements IElderRequireService{
    @Autowired
    ElderRequireRepository elderRequireRepository;

    @Override
    public List<ElderRequire> getAll() {
        return (List<ElderRequire>) elderRequireRepository.findAll();
    }

    @Override
    public List<ElderRequire> getByAccounts(String[] accounts) {
        List<String> accountList = Arrays.asList(accounts);
        return elderRequireRepository.findByAccountIn(accountList);
    }

    @Override
    public ElderRequire add(ElderRequire elderRequire) {
        return elderRequireRepository.save(elderRequire);
    }

    @Override
    public void del(Integer id) {
        elderRequireRepository.deleteById(id);
    }
}
