package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.Room;
import com.spring_boot_demo.service.IRoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sys/room")
public class RoomController {
    @Autowired
    IRoomService roomService;

    @GetMapping
    public ResponseMessage getAll(){
        List<Room> roomList = (List<Room>) roomService.getRoom();
        return ResponseMessage.success(roomList);
    }

    @PostMapping
    public ResponseMessage add(@RequestBody Room room){
        Room room1 = roomService.add(room);
        return ResponseMessage.success(room1);
    }

    @DeleteMapping("{id}")
    public ResponseMessage del(@PathVariable Integer id){
        roomService.del(id);
        return ResponseMessage.success();
    }

    @PutMapping
    public ResponseMessage edit(@RequestBody Room room){
        Room room1 = roomService.edit(room);
        return ResponseMessage.success(room1);
    }
}
