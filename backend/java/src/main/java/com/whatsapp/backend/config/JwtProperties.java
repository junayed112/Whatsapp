package com.whatsapp.backend.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.jwt")
@Getter
@Setter
public class JwtProperties {

    /** Must be at least 32 characters (256-bit) for HMAC-SHA256 */
    private String secret;

    /** Access token expiry in milliseconds — default 15 minutes */
    private long accessTokenExpiry = 900_000L;

    /** Refresh token expiry in milliseconds — default 7 days */
    private long refreshTokenExpiry = 604_800_000L;
}
