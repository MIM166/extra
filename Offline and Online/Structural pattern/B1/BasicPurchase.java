package B1;

public class BasicPurchase implements Purchase {
    double price ;

    public BasicPurchase(double price) {
        this.price = price;
    }
    @Override
    public double calculatePrice(){
        return price;
    }
}
