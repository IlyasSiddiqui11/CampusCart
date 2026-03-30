package com.example.backend.service;

import com.example.backend.dto.ReportRequest;
import com.example.backend.model.*;
import com.example.backend.repository.*;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportRepository reportRepository;
    private final UserRepository userRepository;
    private final ItemRepository itemRepository;

    public Report createReport(String reporterEmail, ReportRequest request) {
        User reporter = userRepository.findByEmail(reporterEmail)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));

        if (request.getReportedItemId() == null && request.getReportedUserId() == null) {
            throw new IllegalArgumentException("Must specify either reportedItemId or reportedUserId");
        }

        Report.ReportBuilder builder = Report.builder()
                .reporter(reporter)
                .reason(request.getReason());

        if (request.getReportedItemId() != null) {
            Item item = itemRepository.findById(request.getReportedItemId())
                    .orElseThrow(() -> new EntityNotFoundException("Item not found"));
            builder.reportedItem(item);
        }

        if (request.getReportedUserId() != null) {
            User reported = userRepository.findById(request.getReportedUserId())
                    .orElseThrow(() -> new EntityNotFoundException("Reported user not found"));
            builder.reportedUser(reported);
        }

        return reportRepository.save(builder.build());
    }

    public List<Report> getAllReports() {
        return reportRepository.findAll();
    }

    public Report reviewReport(Long reportId) {
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new EntityNotFoundException("Report not found"));
        report.setStatus(ReportStatus.REVIEWED);
        return reportRepository.save(report);
    }
}
