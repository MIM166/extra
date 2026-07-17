package task_1;

import java.util.ArrayList;
import java.util.List;

public class Combo implements MenuItem {
    private final String name;
    public final List<MenuItem> items = new ArrayList<>();
    private double discountPercentage = 0;

    public Combo(String name) {
        this.name = name;
    }

    @Override
    public String getName() {
        return name;
    }

    @Override
    public double getPrice() {
        double total = 0;
        for (MenuItem item : items) {
            total += item.getPrice(); // Only add non-free items
        }
        return total* (100 - discountPercentage) / 100;
    }

    public double getTotalPrice() {
        double total = 0;
        for (MenuItem item : items) {
            total += item.getPrice(); // Only add non-free items
        }
        return total;
    }   

    @Override
    public void add(MenuItem item) {
        items.add(item);
    }

    @Override
    public void remove(MenuItem item) {
        items.remove(item);
    }

    @Override
    public void setFree(boolean isFree) { }

    @Override
    public boolean isFree() {
        return false;
    }

    @Override
    public void applyDiscount(double discountPercentage) {
        this.discountPercentage = discountPercentage;
    }
    public void showDetails() {
        System.out.println(getName());
        for (MenuItem item : items) {
            if (item instanceof Combo) {
                // For Combo items, show their details
                System.out.println("-"+item);
            } else {
                // For non-combo items, just show their name
                System.out.println("- " + item.getName() + (item.isFree() ? " (Free!!!)" : ""));
            }
        }
        System.out.println("Total - " + getTotalPrice() + "tk");
        if (discountPercentage > 0) {
            System.out.println("Discount - " + discountPercentage + "%");
            System.out.println("Discounted total - " + getPrice() + "tk");
        }
    }
    @Override
    public String toString() {
        String f=name ;
        if(items.isEmpty()) {
            return f;
        }
        f=f+"(";
         for( MenuItem item : items) {
            f = f+item+"+";
         }
            f=f.substring(0,f.length()-1);
        return f+")";

    }

}
