package com.example.javaapi.service;

import com.example.javaapi.model.AuthCredential;
import com.example.javaapi.model.AuthLog;
import com.example.javaapi.repository.AuthCredentialRepository;
import com.example.javaapi.repository.AuthLogRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthCredentialRepository credentialRepository;
    private final AuthLogRepository logRepository;

    public AuthService(AuthCredentialRepository credentialRepository, AuthLogRepository logRepository) {
        this.credentialRepository = credentialRepository;
        this.logRepository = logRepository;
    }

    public AuthCredential register(String username, String password) {
        if (credentialRepository.findByUsername(username).isPresent()) {
            return null;
        }
        return credentialRepository.save(new AuthCredential(username, password));
    }

    public boolean login(String username, String password) {
        Optional<AuthCredential> credential = credentialRepository.findByUsername(username);
        boolean valid = credential.isPresent() && credential.get().getPassword().equals(password);
        logRepository.save(new AuthLog(username, valid));
        return valid;
    }

    public List<AuthLog> getLogs() {
        return logRepository.findAll();
    }
}
