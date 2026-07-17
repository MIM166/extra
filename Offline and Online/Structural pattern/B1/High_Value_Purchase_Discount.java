package B1;

public class High_Value_Purchase_Discount extends PurchaseDecorator{
    public High_Value_Purchase_Discount(Purchase p){
        super(p);
   }
   public double calculatePrice(){
    return super.calculatePrice()*0.98;
}
     
}
