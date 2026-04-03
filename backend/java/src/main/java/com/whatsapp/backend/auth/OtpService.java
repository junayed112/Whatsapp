package com.whatsapp.backend.auth;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Duration;

@Service
@RequiredArgsConstructor
@Slf4j
public class OtpService {

    private static final String OTP_PREFIX = "otp:";
    private static final Duration OTP_TTL = Duration.ofMinutes(5);
    private static final SecureRandom RANDOM = new SecureRandom();

    private final RedisTemplate<String, String> redisTemplate;
    private final JavaMailSender mailSender;

    /**
     * Generates a 6-digit OTP, stores it in Redis for 5 minutes,
     * then dispatches it via email or logs it for phone (SMS integration pending).
     */
    public void sendOtp(String identifier) {
        String otp = generateOtp();
        redisTemplate.opsForValue().set(OTP_PREFIX + identifier, otp, OTP_TTL);

        if (isEmail(identifier)) {
            sendByEmail(identifier, otp);
        } else {
            // TODO: Integrate Twilio or similar SMS gateway
            log.info("📲 OTP for {} → {} (replace with SMS provider in production)", identifier, otp);
        }
    }

    /**
     * Returns true if the OTP matches and deletes it from Redis (single-use).
     */
    public boolean verify(String identifier, String otp) {
        String stored = redisTemplate.opsForValue().get(OTP_PREFIX + identifier);
        if (stored != null && stored.equals(otp)) {
            redisTemplate.delete(OTP_PREFIX + identifier);
            return true;
        }
        return false;
    }

    private String generateOtp() {
        return String.valueOf(100_000 + RANDOM.nextInt(900_000));
    }

    private boolean isEmail(String identifier) {
        return identifier.contains("@");
    }

    private void sendByEmail(String email, String otp) {
        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setTo(email);
        msg.setSubject("Your WhatsApp Verification Code");
        msg.setText("""
                Your verification code is: %s

                This code expires in 5 minutes. Do not share it with anyone.
                """.formatted(otp));
        mailSender.send(msg);
        log.info("OTP email sent to {}", email);
    }
}
