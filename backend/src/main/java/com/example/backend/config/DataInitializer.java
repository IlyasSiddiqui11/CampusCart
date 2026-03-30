package com.example.backend.config;

import com.example.backend.model.*;
import com.example.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ItemRepository itemRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        // Create Sample Users
        User admin = User.builder()
                .name("Campus Admin")
                .email("admin@college.edu")
                .password(passwordEncoder.encode("admin123"))
                .role(Role.ADMIN)
                .build();

        User student1 = User.builder()
                .name("Alex Smith")
                .email("alex@college.edu")
                .password(passwordEncoder.encode("password123"))
                .role(Role.USER)
                .build();

        User student2 = User.builder()
                .name("Maya Jordan")
                .email("maya@college.edu")
                .password(passwordEncoder.encode("password123"))
                .role(Role.USER)
                .build();

        userRepository.saveAll(Arrays.asList(admin, student1, student2));

        // Create Sample Items
        itemRepository.saveAll(Arrays.asList(
                Item.builder()
                        .title("MacBook Pro 2021 (M1)")
                        .description("Excellent condition, perfect for coding and design. 16GB RAM, 512GB SSD.")
                        .category("Electronics")
                        .price(new BigDecimal("950.00"))
                        .imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000")
                        .seller(student1)
                        .build(),
                Item.builder()
                        .title("Calculus: Early Transcendentals")
                        .description("Barely used, 9th Edition by James Stewart. No highlights.")
                        .category("Books")
                        .price(new BigDecimal("45.00"))
                        .imageUrl("https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000")
                        .seller(student2)
                        .build(),
                Item.builder()
                        .title("Scientific Calculator (TI-84 Plus)")
                        .description("Standard graphing calculator for math and science courses.")
                        .category("Electronics")
                        .price(new BigDecimal("60.00"))
                        .imageUrl("https://images.unsplash.com/photo-1574607383476-f517f220d398?auto=format&fit=crop&q=80&w=1000")
                        .seller(student1)
                        .build(),
                Item.builder()
                        .title("Dorm Desk Lamp")
                        .description("Flexible LED lamp with multiple brightness settings and USB charging.")
                        .category("Gear")
                        .price(new BigDecimal("15.00"))
                        .imageUrl("https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1000")
                        .seller(student2)
                        .build(),
                Item.builder()
                        .title("Noise Cancelling Headphones")
                        .description("Sony WH-1000XM4, amazing sound quality and isolation.")
                        .category("Electronics")
                        .price(new BigDecimal("210.00"))
                        .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000")
                        .seller(student1)
                        .build()
        ));

        System.out.println("--- Sample Database Initialized ---");
    }
}
