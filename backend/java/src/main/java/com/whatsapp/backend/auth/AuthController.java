package com.whatsapp.backend.auth;

import com.whatsapp.backend.auth.dto.AuthResponse;
import com.whatsapp.backend.auth.dto.RefreshTokenRequest;
import com.whatsapp.backend.auth.dto.SendOtpRequest;
import com.whatsapp.backend.auth.dto.VerifyOtpRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /**
     * Step 1 — request an OTP.
     * Body: { "identifier": "+919876543210" }  OR  { "identifier": "user@example.com" }
     */
    @PostMapping("/send-otp")
    public ResponseEntity<Void> sendOtp(@Valid @RequestBody SendOtpRequest request) {
        authService.sendOtp(request);
        return ResponseEntity.ok().build();
    }

    /**
     * Step 2 — verify OTP and receive JWT tokens.
     * Body: { "identifier": "...", "otp": "123456", "name": "John" }
     * 'name' is optional; used only when registering a new user.
     */
    @PostMapping("/verify-otp")
    public ResponseEntity<AuthResponse> verifyOtp(@Valid @RequestBody VerifyOtpRequest request) {
        return ResponseEntity.ok(authService.verifyOtp(request));
    }

    /**
     * Step 3 (when access token expires) — get a new token pair using the refresh token.
     */
    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return ResponseEntity.ok(authService.refreshToken(request));
    }

    /**
     * Invalidate the current refresh token (logout).
     */
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@AuthenticationPrincipal UserDetails userDetails) {
        authService.logout(UUID.fromString(userDetails.getUsername()));
        return ResponseEntity.ok().build();
    }
}
