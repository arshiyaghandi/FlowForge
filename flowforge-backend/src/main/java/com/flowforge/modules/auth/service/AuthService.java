package com.flowforge.modules.auth.service;

import com.flowforge.modules.auth.dto.AuthResponse;
import com.flowforge.modules.auth.dto.LoginRequest;
import com.flowforge.modules.auth.dto.RegisterRequest;
import com.flowforge.modules.auth.dto.RefreshTokenRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    AuthResponse refresh(RefreshTokenRequest request);
    void logout(String token);
}
