package A2;

public class leafComponent extends Computer {
    leafComponent(String name,double price){
        super(name,price);
    }
    public double getPrice(){
        return price;
    }
    @Override
    public void showDetails(){
        System.out.println(name);
    }
}
