package com.whatsapp.backend.repository;

import com.whatsapp.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {

    Optional<User> findByPhone(String phone);

    Optional<User> findByEmail(String email);

    boolean existsByPhone(String phone);

    boolean existsByEmail(String email);

    @Query("""
            SELECT u FROM User u
            WHERE u.id != :currentUserId
              AND u.active = true
              AND (
                LOWER(u.name) LIKE LOWER(CONCAT('%', :query, '%'))
                OR u.phone LIKE CONCAT('%', :query, '%')
              )
            ORDER BY u.name ASC
            LIMIT 20
            """)
    List<User> searchUsers(@Param("query") String query, @Param("currentUserId") UUID currentUserId);
}
