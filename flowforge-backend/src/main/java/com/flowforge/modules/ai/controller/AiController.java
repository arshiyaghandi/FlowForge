package com.flowforge.modules.ai.controller;

import com.flowforge.common.ApiResponse;
import com.flowforge.modules.ai.dto.AiChatRequest;
import com.flowforge.modules.ai.dto.AiChatResponse;
import com.flowforge.modules.ai.dto.GenerateCommitMessageRequest;
import com.flowforge.modules.ai.dto.GenerateDocsRequest;
import com.flowforge.modules.ai.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiService aiService;

    @PostMapping("/chat")
    public ResponseEntity<ApiResponse<AiChatResponse>> chat(@RequestBody AiChatRequest request) {
        return ResponseEntity.ok(ApiResponse.success(aiService.chat(request)));
    }

    @PostMapping("/generate-commit-message")
    public ResponseEntity<ApiResponse<String>> generateCommitMessage(@RequestBody GenerateCommitMessageRequest request) {
        return ResponseEntity.ok(ApiResponse.success(aiService.generateCommitMessage(request)));
    }

    @PostMapping("/generate-docs")
    public ResponseEntity<ApiResponse<String>> generateDocs(@RequestBody GenerateDocsRequest request) {
        return ResponseEntity.ok(ApiResponse.success(aiService.generateDocs(request)));
    }

    @PostMapping("/explain-code")
    public ResponseEntity<ApiResponse<String>> explainCode(@RequestBody String code) {
        return ResponseEntity.ok(ApiResponse.success(aiService.explainCode(code)));
    }

    @PostMapping("/review-code")
    public ResponseEntity<ApiResponse<String>> reviewCode(@RequestBody String code) {
        return ResponseEntity.ok(ApiResponse.success(aiService.reviewCode(code)));
    }
}
