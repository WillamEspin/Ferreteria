<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

class ProcessOrderConfirmation implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, SerializesModels, Queueable;

    public function __construct(
        public string $customerEmail,
        public int $orderId
    ) {}

    public function handle(): void
    {
        $order = \App\Models\Order::with('items')->findOrFail($this->orderId);
        
        Mail::to($this->customerEmail)->send(new \App\Mail\OrderConfirmation($order));
    }

    public function failed(\Throwable $e): void
    {
        \Log::error('Failed to send order confirmation email', [
            'order_id' => $this->orderId,
            'email' => $this->customerEmail,
            'error' => $e->getMessage(),
        ]);
    }
}
