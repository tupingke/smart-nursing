package com.spring_boot_demo.controller;

import com.spring_boot_demo.pojo.ElderRequire;
import com.spring_boot_demo.pojo.ResponseMessage;
import com.spring_boot_demo.pojo.dto.AccountRequest;
import com.spring_boot_demo.service.IElderRequireService;
import com.spring_boot_demo.websocket.WebSocketHandler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.socket.WebSocketSession;

import java.util.List;

@RestController
@RequestMapping("/sys/elder_msg")
public class ElderRequireController {
    @Autowired
    IElderRequireService elderRequireService;

    @Autowired
    private WebSocketHandler webSocketHandler;

    @GetMapping
    public ResponseMessage getAll(){
        List< ElderRequire> elderRequireNew = (List<ElderRequire>) elderRequireService.getAll();
        return ResponseMessage.success(elderRequireNew);
    }

    @PostMapping("/find")
    public ResponseMessage getByAccounts(@RequestBody AccountRequest accountRequest){
        String[] accounts = accountRequest.getAccounts();
        List<ElderRequire> elderRequires = elderRequireService.getByAccounts(accounts);
        return ResponseMessage.success(elderRequires);
    }

    @PostMapping
    public ResponseMessage add(@RequestBody ElderRequire elderRequire){
        // 处理新的请求
        ElderRequire elderRequire1 = elderRequireService.add(elderRequire);

        // 通过 WebSocket 广播消息给所有连接的客户端
        for (WebSocketSession session : webSocketHandler.getSessionMap().values()) {
            // 使用 WebSocketSession 发送消息
            webSocketHandler.sendMessageToClient(session,
                    "{\"account\":\"" + elderRequire1.getAccount() + "\"}");
        }
        return ResponseMessage.success(elderRequire1);
    }


    @DeleteMapping("{id}")
    public  ResponseMessage del(@PathVariable Integer id){
        elderRequireService.del(id);
        return ResponseMessage.success();
    }
}
