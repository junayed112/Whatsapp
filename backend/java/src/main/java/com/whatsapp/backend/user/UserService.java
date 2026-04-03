package com.whatsapp.backend.user;

import com.whatsapp.backend.entity.User;
import com.whatsapp.backend.exception.AppException;
import com.whatsapp.backend.repository.UserRepository;
import com.whatsapp.backend.user.dto.UpdateProfileRequest;
import com.whatsapp.backend.user.dto.UserProfileResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserProfileResponse getProfile(UUID userId) {
        return toResponse(findById(userId));
    }

    @Transactional
    public UserProfileResponse updateProfile(UUID userId, UpdateProfileRequest request) {
        User user = findById(userId);

        if (request.getName() != null)      user.setName(request.getName());
        if (request.getAbout() != null)     user.setAbout(request.getAbout());
        if (request.getAvatarUrl() != null) user.setAvatarUrl(request.getAvatarUrl());

        return toResponse(userRepository.save(user));
    }

    public List<UserProfileResponse> searchUsers(String query, UUID currentUserId) {
        return userRepository.searchUsers(query, currentUserId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // -------------------------------------------------------------------------

    private User findById(UUID id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new AppException("User not found", HttpStatus.NOT_FOUND));
    }

    private UserProfileResponse toResponse(User user) {
        return UserProfileResponse.builder()
                .id(user.getId())
                .phone(user.getPhone())
                .email(user.getEmail())
                .name(user.getName())
                .about(user.getAbout())
                .avatarUrl(user.getAvatarUrl())
                .online(user.isOnline())
                .lastSeen(user.getLastSeen())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
