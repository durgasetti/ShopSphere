package com.shopsphere.controller;

import com.shopsphere.dto.AIRequest;
import com.shopsphere.dto.AIResponse;
import com.shopsphere.service.AIService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/chat")
    public ResponseEntity<AIResponse> chat(
            @RequestBody AIRequest request) {

        AIResponse response =
                aiService.processQuery(request.getMessage());

        return ResponseEntity.ok(response);
    }

}