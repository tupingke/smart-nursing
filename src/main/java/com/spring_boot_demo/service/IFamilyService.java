package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Family;

public interface IFamilyService {
    Family login(Family family);

    Family logout(Family family);

    Iterable<Family> getAllFamily();

    Family edit(Family family);
}
