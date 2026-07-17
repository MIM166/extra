package A2;

// NotificationChannel Interface
interface NotificationChannel {
    void sendNotification(String message);
}

// Email Notification Implementation
class EmailNotification implements NotificationChannel {
    @Override
    public void sendNotification(String message) {
        System.out.println("Sending Email Notification: " + message);
    }
}

// SMS Notification Implementation
class SMSNotification implements NotificationChannel {
    @Override
    public void sendNotification(String message) {
        System.out.println("Sending SMS Notification: " + message);
    }
}

// Mobile App Notification Implementation
class MobileAppNotification implements NotificationChannel {
    @Override
    public void sendNotification(String message) {
        System.out.println("Sending Mobile App Notification: " + message);
    }
}

// NotificationSystem Context
class NotificationSystem {
    private NotificationChannel currentChannel;

    public NotificationSystem(NotificationChannel initialChannel) {
        this.currentChannel = initialChannel;
    }

    public void setNotificationChannel(NotificationChannel channel) {
        this.currentChannel = channel;
    }

    public void notifyCustomer(String message) {
        if (currentChannel == null) {
            throw new IllegalStateException("Notification channel is not set.");
        }
        currentChannel.sendNotification(message);
    }
}

// Main Class
public class Main2 {
    public static void main(String[] args) {
        // Initialize the notification system with an initial channel
        NotificationSystem notificationSystem = new NotificationSystem(new EmailNotification());

        // Send a notification via Email
        notificationSystem.notifyCustomer("Your account balance is low.");

        // Switch to SMS and send another notification
        notificationSystem.setNotificationChannel(new SMSNotification());
        notificationSystem.notifyCustomer("You have a new transaction alert.");

        // Switch to Mobile App and send another notification
        notificationSystem.setNotificationChannel(new MobileAppNotification());
        notificationSystem.notifyCustomer("Check out our latest promotional offers.");
    }
}
