package B1;

public class Main {
    public static void main(String[] args) {
        double basePrice = 12000; // Initial price of the product

        // Create a base purchase
        Purchase purchase = new BasicPurchase(basePrice);
       // PurchaseDecorator pd = new PurchaseDecorator(purchase);
        // Apply discounts conditionally
        Purchase discountedPurchase = new Loyality_Discount(new Seasonal_Discount(purchase));

        // Calculate final price after all applicable discounts

        double finalPrice = discountedPurchase.calculatePrice();
        System.out.println("Final price after all discounts: " + finalPrice);
    }
}
