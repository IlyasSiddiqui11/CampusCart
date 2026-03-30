package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.model.*;
import com.example.backend.repository.*;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class ItemService {

    private final ItemRepository itemRepository;
    private final UserRepository userRepository;

    public ItemResponse createItem(String email, ItemRequest request) {
        User seller = userRepository.findByEmail(email)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));
        Item item = Item.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .price(request.getPrice())
                .imageUrl(request.getImageUrl())
                .seller(seller)
                .build();
        return toDto(itemRepository.save(item));
    }

    public ItemResponse updateItem(String email, Long itemId, ItemRequest request) {
        Item item = getOwnedItem(email, itemId);
        item.setTitle(request.getTitle());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setPrice(request.getPrice());
        item.setImageUrl(request.getImageUrl());
        return toDto(itemRepository.save(item));
    }

    public void deleteItem(String email, Long itemId) {
        Item item = getOwnedItem(email, itemId);
        itemRepository.delete(item);
    }

    public Page<ItemResponse> getAllItems(int page, int size) {
        return itemRepository.findAll(PageRequest.of(page, size, Sort.by("createdAt").descending()))
                .map(this::toDto);
    }

    public ItemResponse getItemById(Long id) {
        return toDto(itemRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Item not found")));
    }

    public Page<ItemResponse> getItemsByUser(Long userId, int page, int size) {
        return itemRepository.findBySellerId(userId, PageRequest.of(page, size, Sort.by("createdAt").descending()))
                .map(this::toDto);
    }

    public Page<ItemResponse> searchItems(String keyword, int page, int size) {
        return itemRepository.searchByKeyword(keyword,
                PageRequest.of(page, size, Sort.by("createdAt").descending()))
                .map(this::toDto);
    }

    public Page<ItemResponse> filterItems(String category, BigDecimal minPrice,
                                          BigDecimal maxPrice, int page, int size) {
        return itemRepository.filter(
                (category == null || category.isBlank()) ? null : category,
                minPrice, maxPrice,
                PageRequest.of(page, size, Sort.by("createdAt").descending()))
                .map(this::toDto);
    }

    private Item getOwnedItem(String email, Long itemId) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new EntityNotFoundException("Item not found"));
        if (!item.getSeller().getEmail().equals(email)) {
            throw new IllegalArgumentException("You are not the owner of this item");
        }
        return item;
    }

    private ItemResponse toDto(Item item) {
        return ItemResponse.builder()
                .id(item.getId())
                .title(item.getTitle())
                .description(item.getDescription())
                .category(item.getCategory())
                .price(item.getPrice())
                .imageUrl(item.getImageUrl())
                .sellerId(item.getSeller().getId())
                .sellerName(item.getSeller().getName())
                .createdAt(item.getCreatedAt())
                .build();
    }
}
