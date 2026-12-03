package com.example.javaapi.config;

import com.example.javaapi.model.AuthCredential;
import com.example.javaapi.repository.AuthCredentialRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final AuthCredentialRepository credentialRepository;

    public DataInitializer(AuthCredentialRepository credentialRepository) {
        this.credentialRepository = credentialRepository;
    }

    @Override
    public void run(String... args) {
        if (credentialRepository.findByUsername("admin").isEmpty()) {
            credentialRepository.save(new AuthCredential("admin", "admin123"));
        }
    }
}
