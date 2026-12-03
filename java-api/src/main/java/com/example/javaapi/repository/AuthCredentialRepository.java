package com.example.javaapi.repository;

import com.example.javaapi.model.AuthCredential;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthCredentialRepository extends JpaRepository<AuthCredential, Long> {
    Optional<AuthCredential> findByUsername(String username);
}
