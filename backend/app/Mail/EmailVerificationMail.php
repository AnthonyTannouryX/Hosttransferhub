<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class EmailVerificationMail extends Mailable
{
    use Queueable, SerializesModels;

    public $user;
    public $verificationToken;

    public function __construct(User $user, string $verificationToken)
    {
        $this->user = $user;
        $this->verificationToken = $verificationToken;
    }

    public function build()
    {
        $verificationUrl = config('transferhub.frontend_url') . '/verify-email?token=' . $this->verificationToken . '&email=' . urlencode($this->user->email);

        return $this->from(config('mail.from.address'), config('mail.from.name'))
            ->subject('Verify Your Email - TransferHub')
            ->view('emails.verify-email')
            ->with([
                'user' => $this->user,
                'verificationUrl' => $verificationUrl,
                'verificationToken' => $this->verificationToken
            ]);
    }
}
