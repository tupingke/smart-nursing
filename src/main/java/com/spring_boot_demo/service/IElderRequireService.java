package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.ElderRequire;

import java.util.List;

public interface IElderRequireService {
    Iterable<ElderRequire> getAll();

    List<ElderRequire> getByAccounts(String[] accounts);

    ElderRequire add(ElderRequire elderRequire);

    void del(Integer id);
}
