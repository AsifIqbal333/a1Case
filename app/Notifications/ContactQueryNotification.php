<?php

namespace App\Notifications;

use App\Models\ContactQuery;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\HtmlString;

class ContactQueryNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public ContactQuery $query)
    {
        //
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('New Contact Us Query')
            ->greeting("Hello $notifiable->name")
            ->line('You have received a new contact us query. Please check the details below.')
            ->line(new HtmlString('<b>Name: </b>' . $this->query->name))
            ->line(new HtmlString('<b>Email: </b>' . $this->query->email))
            ->line(new HtmlString('<b>Subject: </b>' . $this->query->subject))
            ->line(new HtmlString('<b>Message: </b>' . $this->query->message))
            ->line('To view the query, please click the below button.')
            ->action('View Query', route('admin.contact.show', $this->query->id))
            ->line('Thank you for using our application!');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
