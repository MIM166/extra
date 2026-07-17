package A2;
import java.util.*;
public class CompositeComponent extends Computer {
    List<Computer> c = new ArrayList<Computer>();
     CompositeComponent(String name){
        super(name);
     }
    public void addComponent(Computer l){
        c.add(l);
    }
    public void removeComponent(Computer l){
         c.remove(l);
         System.out.println(l.name + " has been removed from " );
    }
    public double CalculatePrice(){
        double total = 0;
        for(Computer cs :c){
            total += cs.getPrice();
        }
        return total;
    }
    public double getPrice(){
        return CalculatePrice();
    }
    @Override
    public void showDetails() {
        System.out.println(name);
        for(Computer cs :c){
            cs.showDetails();
        }
    }
    
}
