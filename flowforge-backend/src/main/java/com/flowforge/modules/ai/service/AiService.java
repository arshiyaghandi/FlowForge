package com.flowforge.modules.ai.service;

import com.flowforge.modules.ai.dto.AiChatRequest;
import com.flowforge.modules.ai.dto.AiChatResponse;
import com.flowforge.modules.ai.dto.GenerateCommitMessageRequest;
import com.flowforge.modules.ai.dto.GenerateDocsRequest;

public interface AiService {
    AiChatResponse chat(AiChatRequest request);
    String generateCommitMessage(GenerateCommitMessageRequest request);
    String generateDocs(GenerateDocsRequest request);
    String explainCode(String code);
    String reviewCode(String code);
}
