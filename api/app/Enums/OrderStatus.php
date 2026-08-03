<?php

namespace App\Enums;

class OrderStatus
{
    const PENDING = 'pending';
    const PROCESSING = 'processing';
    const SHIPPED = 'shipped';
    const DELIVERED = 'delivered';
    const CANCELLED = 'cancelled';

    public static function validTransitions(): array
    {
        return [
            self::PENDING => [self::PROCESSING, self::CANCELLED],
            self::PROCESSING => [self::SHIPPED, self::CANCELLED],
            self::SHIPPED => [self::DELIVERED],
            self::DELIVERED => [],
            self::CANCELLED => [],
        ];
    }

    public static function isValidTransition(string $from, string $to): bool
    {
        $validTransitions = self::validTransitions();
        
        if (!isset($validTransitions[$from])) {
            return true;
        }
        
        return in_array($to, $validTransitions[$from], true);
    }

    public static function all(): array
    {
        return [self::PENDING, self::PROCESSING, self::SHIPPED, self::DELIVERED, self::CANCELLED];
    }
}
