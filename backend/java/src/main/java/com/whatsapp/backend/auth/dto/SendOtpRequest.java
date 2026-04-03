package com.whatsapp.backend.auth.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SendOtpRequest {

    /**
     * Phone number (e.g. +919876543210) or email address.
     * If it contains '@' it is treated as email; otherwise phone.
     */
    @NotBlank(message = "Phone number or email is required")
    private String identifier;
}
