package B1;

public class Seasonal_Discount extends PurchaseDecorator{
    public Seasonal_Discount(Purchase p){
         super(p);
    }
    public double calculatePrice(){
        return super.calculatePrice()-100;
    }

}
