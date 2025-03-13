package com.spring_boot_demo.service;

import com.spring_boot_demo.pojo.Room;

public interface IRoomService {
    Iterable<Room> getRoom();

    Room edit(Room room);

    void del(Integer id);

    Room add(Room room);
}
