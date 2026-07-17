package B2;
import java.util.*;
// Component interface representing the basic hardware component
interface Component {
    double getPrice();
    String getDescription();
}

// Concrete Component representing individual hardware components
class HardwareComponent implements Component {
    private String name;
    private double price;

    public HardwareComponent(String name, double price) {
        this.name = name;
        this.price = price;
    }

    @Override
    public double getPrice() {
        return price;
    }

    @Override
    public String getDescription() {
        return name;
    }
}

abstract class Decorator implements Component{
    Component c;
    String Feature_name;
    double Feature_price;
    
    public Decorator(Component c, String feature_name, double feature_price) {
        this.c = c;
        Feature_name = feature_name;
        Feature_price = feature_price;
    }

    @Override
    public double getPrice() {
        return c.getPrice();
    }

    @Override
    public String getDescription() {
        return c.getDescription();
    }
}
 class extended_warrenty extends Decorator{
    public extended_warrenty(Component cm,String name ,double price ) {
        super(cm,name,price);
    }
    @Override
    public double getPrice() {
        return super.getPrice()+this.Feature_price;
    }

    @Override
    public String getDescription() {
        return c.getDescription()+" With "+this.Feature_name;
    }
 }
 class Installation_service extends Decorator{
    public Installation_service(Component cm,String name ,double price ) {
        super(cm,name,price);
    }
    @Override
    public double getPrice() {
        return super.getPrice()+this.Feature_price;
    }

    @Override
    public String getDescription() {
        return c.getDescription()+" With "+this.Feature_name;
    }
 }
 class Performance_boost extends Decorator{
    public Performance_boost(Component cm,String name ,double price ) {
        super(cm,name,price);
    }
    @Override
    public double getPrice() {
        return super.getPrice()+this.Feature_price;
    }

    @Override
    public String getDescription() {
        return c.getDescription()+" With "+this.Feature_name;
    }
 }
 
 

public class  main {
    public static void main(String[] args) {
        Component cpu = new HardwareComponent("CPU",100 );
        Component Gpu = new HardwareComponent("Gpu", 200);
    
        Component d = new Performance_boost(new extended_warrenty(cpu, "Extended_warrenty", 10000),"Performance_boost",10000);
       System.out.println(d.getDescription());
    }
}
