package com.spring_boot_demo.repository;

import com.spring_boot_demo.pojo.Room;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoomRepository extends CrudRepository<Room,Integer> {
}
