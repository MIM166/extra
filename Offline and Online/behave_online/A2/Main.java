package A2;
import java.util.ArrayList;
import java.util.List;

interface Medium {
    void update();
}

class Email implements Medium{
    private final String email;
    
    public Email(String email) {
        this.email = email;
    }
    
    @Override
    public void update() {
        System.out.println("Email updated: " + email);
    }
}

class SMS implements Medium{
    private final String name;
    public SMS(String name) {
        this.name = name;
    }
    
    @Override
    public void update() {
        System.out.println("SMS updated: " + name);
    }
}

class MobileApp implements Medium{
    private final String username;
    
    public MobileApp(String username) {
        this.username = username;
    }
    
    @Override
    public void update() {
        System.out.println("Mobile app updated: " + username);
    }
}

class NotificationCenter{
    private final List<Medium> customers;
    public NotificationCenter(){
        customers = new ArrayList<>();
    }
    
    public void addCustomer(Medium medium){
        customers.add(medium);
    }
    public void removeCustomer(Medium medium){
        customers.remove(medium);
    }
    public void notifyCustomers(){
        for(Medium customer : customers){
            customer.update();
        }
    }
}



public class Main{
    public static void main(String[] args) {
        NotificationCenter nc = new NotificationCenter();
        
        nc.addCustomer(new Email("john@example.com"));
        SMS sms = new SMS("Jane Doe");
        nc.addCustomer(sms);
        nc.addCustomer(new MobileApp("jdoe"));
        
        nc.notifyCustomers();
        
        nc.removeCustomer(sms);
        
        nc.notifyCustomers();
    }
}
