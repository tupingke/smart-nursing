package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.ElderInfo;

import java.util.List;

public interface IElderInfoService {
    Iterable<ElderInfo> getAllElderInfo();

    ElderInfo add(ElderInfo elderInfo);

    void del(Integer id);

    ElderInfo edit(ElderInfo elderInfo);

    List<ElderInfo> getByAccount(String account);

    List<ElderInfo> getAccountsByAccounts(String[] accounts);
}
