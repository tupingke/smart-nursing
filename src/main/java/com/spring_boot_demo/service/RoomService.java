package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Room;
import com.spring_boot_demo.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService implements IRoomService{
    @Autowired
    RoomRepository roomRepository;

    @Override
    public List<Room> getRoom() {
        return (List<Room>) roomRepository.findAll();
    }

    @Override
    public Room edit(Room room) {
        return roomRepository.save(room);
    }

    @Override
    public void del(Integer id) {
        roomRepository.deleteById(id);
    }

    @Override
    public Room add(Room room) {
        return roomRepository.save(room);
    }
}
