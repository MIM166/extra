package task_1;
public class FoodItem implements MenuItem {
    private String name;
    private double price;
    private boolean isFree = false;

    public FoodItem(String name, double price) {
        this.name = name;
        this.price = price;
    }

    @Override
    public String getName() { return name; }

    @Override
    public double getPrice() { return isFree ? 0 : price; }

    @Override
    public void add(MenuItem item) { throw new UnsupportedOperationException(); }

    @Override
    public void remove(MenuItem item) { throw new UnsupportedOperationException(); }

    @Override
    public void setFree(boolean isFree) { this.isFree = isFree; }

    @Override
    public boolean isFree() { return isFree; }

    @Override
    public void applyDiscount(double discountPercentage) { /* No-op for single item */ }

    @Override
    public void showDetails() {
        System.out.println("- " + name + (isFree ? " (Free!!!)" : " - " + price + "tk"));
    }
    @Override
    public String toString() {
        return name;
    }
}
