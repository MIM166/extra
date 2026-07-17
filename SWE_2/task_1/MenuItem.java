package task_1;
interface MenuItem {
    String getName();
    double getPrice();
    void add(MenuItem item);
    void remove(MenuItem item);
    void setFree(boolean isFree);
    boolean isFree();
    void applyDiscount(double discountPercentage);
    void showDetails();
}
