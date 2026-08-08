package com.flowforge.modules.notification.service;

import com.flowforge.modules.notification.dto.NotificationResponse;
import java.util.List;
import java.util.UUID;

public interface NotificationService {
    List<NotificationResponse> getNotifications(UUID userId);
    void markAsRead(UUID id);
    void markAllAsRead(UUID userId);
    void deleteNotification(UUID id);
}
