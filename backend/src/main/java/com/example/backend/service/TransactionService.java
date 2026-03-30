package com.example.backend.service;

import com.example.backend.dto.TransactionRequest;
import com.example.backend.model.*;
import com.example.backend.repository.*;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;
    private final ItemRepository itemRepository;

    public Transaction createTransaction(String buyerEmail, TransactionRequest request) {
        User buyer = userRepository.findByEmail(buyerEmail)
                .orElseThrow(() -> new EntityNotFoundException("Buyer not found"));
        User seller = userRepository.findById(request.getSellerId())
                .orElseThrow(() -> new EntityNotFoundException("Seller not found"));
        Item item = itemRepository.findById(request.getItemId())
                .orElseThrow(() -> new EntityNotFoundException("Item not found"));

        Transaction tx = Transaction.builder()
                .buyer(buyer)
                .seller(seller)
                .item(item)
                .status(TransactionStatus.PENDING)
                .build();
        return transactionRepository.save(tx);
    }

    public Transaction completeTransaction(Long txId, String sellerEmail) {
        Transaction tx = transactionRepository.findById(txId)
                .orElseThrow(() -> new EntityNotFoundException("Transaction not found"));
        if (!tx.getSeller().getEmail().equals(sellerEmail)) {
            throw new IllegalArgumentException("Only the seller can complete this transaction");
        }
        tx.setStatus(TransactionStatus.COMPLETED);
        return transactionRepository.save(tx);
    }

    public List<Transaction> getBuyerHistory(String email) {
        User buyer = userRepository.findByEmail(email)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));
        return transactionRepository.findByBuyerId(buyer.getId());
    }

    public List<Transaction> getSellerHistory(String email) {
        User seller = userRepository.findByEmail(email)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));
        return transactionRepository.findBySellerId(seller.getId());
    }
}
