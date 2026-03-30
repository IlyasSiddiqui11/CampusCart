package com.example.backend.controller;

import com.example.backend.dto.*;
import com.example.backend.service.ItemService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.security.Principal;

@RestController
@RequestMapping("/items")
@RequiredArgsConstructor
public class ItemController {

    private final ItemService itemService;

    @PostMapping
    public ResponseEntity<ItemResponse> createItem(Principal principal,
                                                    @Valid @RequestBody ItemRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(itemService.createItem(principal.getName(), request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ItemResponse> updateItem(Principal principal,
                                                    @PathVariable Long id,
                                                    @Valid @RequestBody ItemRequest request) {
        return ResponseEntity.ok(itemService.updateItem(principal.getName(), id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(Principal principal, @PathVariable Long id) {
        itemService.deleteItem(principal.getName(), id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<Page<ItemResponse>> getAllItems(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return ResponseEntity.ok(itemService.getAllItems(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ItemResponse> getItemById(@PathVariable Long id) {
        return ResponseEntity.ok(itemService.getItemById(id));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<Page<ItemResponse>> getItemsByUser(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return ResponseEntity.ok(itemService.getItemsByUser(userId, page, size));
    }

    @GetMapping("/search")
    public ResponseEntity<Page<ItemResponse>> search(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return ResponseEntity.ok(itemService.searchItems(keyword, page, size));
    }

    @GetMapping("/filter")
    public ResponseEntity<Page<ItemResponse>> filter(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return ResponseEntity.ok(itemService.filterItems(category, minPrice, maxPrice, page, size));
    }
}
