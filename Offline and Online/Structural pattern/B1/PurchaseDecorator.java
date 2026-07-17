package B1;

public abstract class PurchaseDecorator implements Purchase {
    Purchase p;
    
    public PurchaseDecorator(Purchase p) {
        this.p = p;
    }

    public double calculatePrice(){
        return p.calculatePrice();
    }
}
