package com.example.backend.controller;

import com.example.backend.dto.*;
import com.example.backend.service.MessageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    @PostMapping("/send")
    public ResponseEntity<MessageResponse> sendMessage(Principal principal,
                                                        @Valid @RequestBody MessageRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(messageService.sendMessage(principal.getName(), request));
    }

    @GetMapping("/{conversationId}")
    public ResponseEntity<List<MessageResponse>> getConversation(@PathVariable String conversationId) {
        return ResponseEntity.ok(messageService.getConversation(conversationId));
    }
}
