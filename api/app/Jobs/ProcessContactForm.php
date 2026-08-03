<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueues;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

class ProcessContactForm implements ShouldQueue
{
    use Dispatchable, InteractsWithQueues, SerializesModels, Queueable;

    public function __construct(
        public string $name,
        public string $email,
        public string $subject,
        public string $message
    ) {}

    public function handle(): void
    {
        // Send notification to admin email
        Mail::to(config('mail.admin_email', 'admin@ferreteria.test'))
            ->send(new \App\Mail\ContactFormSubmitted(
                $this->name,
                $this->email,
                $this->subject,
                $this->message
            ));
    }

    public function failed(\Throwable $e): void
    {
        \Log::error('Failed to process contact form', [
            'name' => $this->name,
            'email' => $this->email,
            'error' => $e->getMessage(),
        ]);
    }
}
