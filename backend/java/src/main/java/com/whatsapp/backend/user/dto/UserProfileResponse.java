package com.whatsapp.backend.user.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Builder
public class UserProfileResponse {
    private UUID id;
    private String phone;
    private String email;
    private String name;
    private String about;
    private String avatarUrl;
    private boolean online;
    private LocalDateTime lastSeen;
    private LocalDateTime createdAt;
}
