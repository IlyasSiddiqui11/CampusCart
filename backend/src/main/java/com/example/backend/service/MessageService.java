package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.model.*;
import com.example.backend.repository.*;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    public MessageResponse sendMessage(String senderEmail, MessageRequest request) {
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new EntityNotFoundException("Sender not found"));
        User receiver = userRepository.findById(request.getReceiverId())
                .orElseThrow(() -> new EntityNotFoundException("Receiver not found"));

        // Build stable conversation ID: lower_id + "_" + higher_id
        long a = sender.getId(), b = receiver.getId();
        String convId = Math.min(a, b) + "_" + Math.max(a, b);

        Message message = Message.builder()
                .sender(sender)
                .receiver(receiver)
                .message(request.getMessage())
                .conversationId(convId)
                .build();
        return toDto(messageRepository.save(message));
    }

    public List<MessageResponse> getConversation(String conversationId) {
        return messageRepository.findByConversationIdOrderByTimestampAsc(conversationId)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    private MessageResponse toDto(Message m) {
        return MessageResponse.builder()
                .id(m.getId())
                .senderId(m.getSender().getId())
                .senderName(m.getSender().getName())
                .receiverId(m.getReceiver().getId())
                .message(m.getMessage())
                .conversationId(m.getConversationId())
                .timestamp(m.getTimestamp())
                .build();
    }
}
