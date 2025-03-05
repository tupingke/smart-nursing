package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.ElderInfo;
import com.spring_boot_demo.repository.ElderInfoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ElderInfoService implements IElderInfoService {
    @Autowired
    ElderInfoRepository elderInfoRepository;

    @Override
    public List<ElderInfo> getAllElderInfo() {
        return (List<ElderInfo>) elderInfoRepository.findAll();
    }

    @Override
    public ElderInfo add(ElderInfo elderInfo) {
        return elderInfoRepository.save(elderInfo);
    }

    @Override
    public void del(Integer id) {
        elderInfoRepository.deleteById(id);
    }

    @Override
    public ElderInfo edit(ElderInfo elderInfo) {
        return elderInfoRepository.save(elderInfo);
    }

    @Override
    public List<ElderInfo> getByAccount(String account) {
        return elderInfoRepository.findByAccount(account);
    }

    @Override
    public List<ElderInfo> getAccountsByAccounts(String[] accounts) {
        return elderInfoRepository.findByAccountIn(accounts);
    }
}
