package com.whatsapp.backend.user.dto;

import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProfileRequest {

    @Size(min = 1, max = 50, message = "Name must be 1–50 characters")
    private String name;

    @Size(max = 139, message = "About must not exceed 139 characters")
    private String about;

    private String avatarUrl;
}
