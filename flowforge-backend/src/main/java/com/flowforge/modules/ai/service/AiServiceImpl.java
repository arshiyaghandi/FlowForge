package com.flowforge.modules.ai.service;

import com.flowforge.modules.ai.dto.AiChatRequest;
import com.flowforge.modules.ai.dto.AiChatResponse;
import com.flowforge.modules.ai.dto.GenerateCommitMessageRequest;
import com.flowforge.modules.ai.dto.GenerateDocsRequest;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class AiServiceImpl implements AiService {

    @Override
    public AiChatResponse chat(AiChatRequest request) {
        return AiChatResponse.builder()
                .message("This is a mock AI response for: " + request.getMessage())
                .conversationId(request.getConversationId() != null ? request.getConversationId() : UUID.randomUUID().toString())
                .tokens(10)
                .build();
    }

    @Override
    public String generateCommitMessage(GenerateCommitMessageRequest request) {
        return "feat: Mock commit message generated";
    }

    @Override
    public String generateDocs(GenerateDocsRequest request) {
        return "/** Mock documentation for " + request.getType() + " */";
    }

    @Override
    public String explainCode(String code) {
        return "This code appears to be a mock explanation.";
    }

    @Override
    public String reviewCode(String code) {
        return "Looks good to me!";
    }
}
