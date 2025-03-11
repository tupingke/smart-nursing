package com.spring_boot_demo.websocket;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.util.concurrent.ConcurrentHashMap;

@Component
public class WebSocketHandler extends TextWebSocketHandler {

    // 用来存储所有连接的 WebSocket 会话
    private final ConcurrentHashMap<String, WebSocketSession> sessionMap = new ConcurrentHashMap<>();

    // 当客户端建立 WebSocket 连接时调用
    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        System.out.println("新 WebSocket 连接建立，Session ID：" + session.getId());
        // 保存连接的会话对象
        sessionMap.put(session.getId(), session);
    }

    // 处理收到的消息
    @Override
    public void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        System.out.println("收到的消息：" + message.getPayload());
        // 给客户端发送响应消息
        session.sendMessage(new TextMessage("收到的消息：" + message.getPayload()));
    }

    // 给指定客户端发送消息
    public void sendMessageToClient(WebSocketSession session, String message) {
        if (session != null && session.isOpen()) {
            try {
                session.sendMessage(new TextMessage(message));
            } catch (Exception e) {
                e.printStackTrace();
            }
        } else {
            System.out.println("无法发送消息，因为连接已关闭");
        }
    }

    // 可选：当连接关闭时，从 sessionMap 中移除该会话
    @Override
    public void afterConnectionClosed(WebSocketSession session, org.springframework.web.socket.CloseStatus status) throws Exception {
        sessionMap.remove(session.getId());
    }

    // 获取所有连接的客户端 session
    public ConcurrentHashMap<String, WebSocketSession> getSessionMap() {
        return sessionMap;
    }
}



