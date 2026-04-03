package com.whatsapp.backend.auth;

import com.whatsapp.backend.auth.dto.AuthResponse;
import com.whatsapp.backend.auth.dto.RefreshTokenRequest;
import com.whatsapp.backend.auth.dto.SendOtpRequest;
import com.whatsapp.backend.auth.dto.VerifyOtpRequest;
import com.whatsapp.backend.entity.User;
import com.whatsapp.backend.exception.AppException;
import com.whatsapp.backend.repository.UserRepository;
import com.whatsapp.backend.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final String REFRESH_PREFIX = "refresh:";
    private static final Duration REFRESH_TTL = Duration.ofDays(7);

    private final OtpService otpService;
    private final JwtTokenProvider jwtTokenProvider;
    private final UserRepository userRepository;
    private final RedisTemplate<String, String> redisTemplate;

    public void sendOtp(SendOtpRequest request) {
        otpService.sendOtp(request.getIdentifier());
    }

    @Transactional
    public AuthResponse verifyOtp(VerifyOtpRequest request) {
        if (!otpService.verify(request.getIdentifier(), request.getOtp())) {
            throw new AppException("Invalid or expired OTP", HttpStatus.BAD_REQUEST);
        }

        boolean[] isNew = {false};
        User user = findOrCreate(request.getIdentifier(), request.getName(), isNew);

        return issueTokens(user, isNew[0]);
    }

    public AuthResponse refreshToken(RefreshTokenRequest request) {
        String token = request.getRefreshToken();

        if (!jwtTokenProvider.isValid(token)) {
            throw new AppException("Invalid refresh token", HttpStatus.UNAUTHORIZED);
        }

        UUID userId = jwtTokenProvider.extractUserId(token);
        String stored = redisTemplate.opsForValue().get(REFRESH_PREFIX + userId);

        if (!token.equals(stored)) {
            throw new AppException("Refresh token expired or already used", HttpStatus.UNAUTHORIZED);
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException("User not found", HttpStatus.UNAUTHORIZED));

        // Rotate: delete old, issue new pair
        redisTemplate.delete(REFRESH_PREFIX + userId);
        return issueTokens(user, false);
    }

    public void logout(UUID userId) {
        redisTemplate.delete(REFRESH_PREFIX + userId);
    }

    // -------------------------------------------------------------------------

    private User findOrCreate(String identifier, String name, boolean[] isNew) {
        Optional<User> existing = identifier.contains("@")
                ? userRepository.findByEmail(identifier)
                : userRepository.findByPhone(identifier);

        return existing.orElseGet(() -> {
            isNew[0] = true;
            return userRepository.save(buildNewUser(identifier, name));
        });
    }

    private User buildNewUser(String identifier, String displayName) {
        String resolvedName = (displayName != null && !displayName.isBlank()) ? displayName : "User";
        User.UserBuilder builder = User.builder().name(resolvedName);

        if (identifier.contains("@")) {
            builder.email(identifier);
        } else {
            builder.phone(identifier);
        }
        return builder.build();
    }

    private AuthResponse issueTokens(User user, boolean isNew) {
        String identifier = user.getPhone() != null ? user.getPhone() : user.getEmail();

        String accessToken  = jwtTokenProvider.generateAccessToken(user.getId(), identifier);
        String refreshToken = jwtTokenProvider.generateRefreshToken(user.getId());

        redisTemplate.opsForValue().set(REFRESH_PREFIX + user.getId(), refreshToken, REFRESH_TTL);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .userId(user.getId())
                .name(user.getName())
                .newUser(isNew)
                .build();
    }
}
