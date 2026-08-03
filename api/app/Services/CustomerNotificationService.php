<?php

namespace App\Services;

use App\Models\Customer;
use App\Models\CustomerNotification;

class CustomerNotificationService
{
    public function notify(Customer $customer, string $title, ?string $message = null, string $type = 'info', ?array $data = null): CustomerNotification
    {
        return CustomerNotification::create([
            'customer_id' => $customer->id,
            'title' => $title,
            'message' => $message,
            'type' => $type,
            'data' => $data,
        ]);
    }

    public function unreadCount(Customer $customer): int
    {
        return CustomerNotification::where('customer_id', $customer->id)
            ->whereNull('read_at')
            ->count();
    }
}
