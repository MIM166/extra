package c1;
import java.util.*;
class Stock {
    public String name;
    public double price;
    public List<observer> obs;
    public Stock(String name, double price) {
        this.name = name;
        this.price = price;
        obs=new ArrayList<observer>();
    }
    public void addSubscriber(observer o){
        obs.add(o);
    }
    public void removeSubscriber(observer o){
        if(obs.contains(o)){
            obs.remove(o);
        }
    }
    public void setPrice(double price){
        this.price = price;
        notifyall();
    }
    public void notifyall(){
        for (observer observer : obs) {
            observer.getNotified(this);
        }
    }
}
interface  observer{
   public void getNotified(Stock sto);
   public void add_Stock(Stock s);
   public void remove_Stock(Stock s);
}
class User implements observer{
   List<Stock> st;
   String name;
   User(String name){
    this.name=name;
    st= new ArrayList<Stock>();
   }
    @Override
    public void getNotified(Stock sto) {
        System.out.println(name+" has been notified: The price of "+sto.name+" is now "+sto.price);
    }

    @Override
    public void add_Stock(Stock s) {
        st.add(s);
        s.addSubscriber(this);
    }

    @Override
    public void remove_Stock(Stock s) {
        if(st.contains(s)){
            st.remove(s);
            s.removeSubscriber(this);
        }
        
    }
    
}


public class Main {
    public static void main(String[] args) {
        // Create stocks
        Stock googleStock = new Stock("Google", 1500);
        Stock appleStock = new Stock("Apple", 1200);
        // Create users
        User user1 = new User("Alice");
        User user2 = new User("Bob");
        // Code for following stocks
        user1.add_Stock(googleStock);
        user2.add_Stock(googleStock);
        user1.add_Stock(appleStock);
        // Simulate price changes
        System.out.println("Updating Google stock price...");
        googleStock.setPrice(1550);
        System.out.println("\nUpdating Apple stock price...");
        appleStock.setPrice(1250);
        // Code for unfollowing stocks
        user1.remove_Stock(googleStock);
        // Simulate price changes again
        System.out.println("Updating Google stock price...");
        googleStock.setPrice(1600);
    }
    
}
