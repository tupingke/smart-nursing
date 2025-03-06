package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.DataInfo;
import com.spring_boot_demo.repository.DataInfoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class DataInfoService implements IDataInfoService{
    @Autowired
    DataInfoRepository dataInfoRepository;

    @Override
    public List<DataInfo> getAll() {
        return (List<DataInfo>) dataInfoRepository.findAll();
    }

    @Override
    public DataInfo add(DataInfo dataInfo) {
        return dataInfoRepository.save(dataInfo);
    }

    @Override
    public DataInfo edit(DataInfo dataInfo) {
        return dataInfoRepository.save(dataInfo);
    }

    @Override
    public List<DataInfo> getByAccounts(String[] accounts) {
        List<String> accountList = Arrays.asList(accounts);
        return dataInfoRepository.findByAccountIn(accountList);
    }

}
