package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Family;
import com.spring_boot_demo.repository.FamilyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class FamilyService implements IFamilyService{

    @Autowired
    FamilyRepository familyRepository;
    @Override
    public Family login(Family family) {
        Family familyFromDb = familyRepository.findByAccount(family.getAccount());
        if (familyFromDb == null) {
            return null;
        }
        if (!family.getPassword().equals(familyFromDb.getPassword())) {
            return null;
        }
        familyRepository.save(familyFromDb);
        return familyFromDb;
    }

    @Override
    public Family logout(Family family) {
        Family familyFromDb = familyRepository.findByAccount(family.getAccount());
        if (familyFromDb == null) {
            return null;
        }
        familyRepository.save(familyFromDb);
        return familyFromDb;
    }

    @Override
    public List<Family> getAllFamily() {
        return (List<Family>) familyRepository.findAll();
    }

    @Override
    public Family edit(Family family) {
        return familyRepository.save(family);
    }

    @Override
    public List<Family> getByAccounts(String[] accounts) {
        List<String> accountList = Arrays.asList(accounts);
        return familyRepository.findByAccountIn(accountList);
    }
}
