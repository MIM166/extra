package B1;
public class Loyality_Discount extends PurchaseDecorator{
    public Loyality_Discount(Purchase p){
         super(p);
    }
    public double calculatePrice(){
        return super.calculatePrice()*0.9;
    }
}