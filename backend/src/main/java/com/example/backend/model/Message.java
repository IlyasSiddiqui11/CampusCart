package com.example.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id", nullable = false)
    @ToString.Exclude
    private User sender;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "receiver_id", nullable = false)
    @ToString.Exclude
    private User receiver;

    @NotBlank
    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    /** A conversation is identified by a sorted pair of user IDs e.g. "3_7" */
    @Column(name = "conversation_id", nullable = false)
    private String conversationId;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime timestamp;
}
