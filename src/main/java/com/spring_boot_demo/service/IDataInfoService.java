package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.DataInfo;

import java.util.List;

public interface IDataInfoService {
    Iterable<DataInfo> getAll();

    DataInfo add(DataInfo dataInfo);

    DataInfo edit(DataInfo dataInfo);

    List<DataInfo> getByAccounts(String[] accounts);
}
