package com.example.backend.controller;

import com.example.backend.dto.TransactionRequest;
import com.example.backend.model.Transaction;
import com.example.backend.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @PostMapping
    public ResponseEntity<Transaction> createTransaction(Principal principal,
                                                          @Valid @RequestBody TransactionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(transactionService.createTransaction(principal.getName(), request));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<Transaction> completeTransaction(@PathVariable Long id, Principal principal) {
        return ResponseEntity.ok(transactionService.completeTransaction(id, principal.getName()));
    }

    @GetMapping("/my/purchases")
    public ResponseEntity<List<Transaction>> myPurchases(Principal principal) {
        return ResponseEntity.ok(transactionService.getBuyerHistory(principal.getName()));
    }

    @GetMapping("/my/sales")
    public ResponseEntity<List<Transaction>> mySales(Principal principal) {
        return ResponseEntity.ok(transactionService.getSellerHistory(principal.getName()));
    }
}
