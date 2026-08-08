package com.flowforge.modules.user.service;

import com.flowforge.modules.user.dto.UpdateProfileRequest;
import com.flowforge.modules.user.dto.UserProfileResponse;

import java.util.UUID;

public interface UserService {
    UserProfileResponse getProfile(UUID userId);
    UserProfileResponse updateProfile(UUID userId, UpdateProfileRequest request);
}
