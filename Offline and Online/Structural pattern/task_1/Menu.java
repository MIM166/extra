package task_1;
import task_1.foods.*;
import java.util.ArrayList;
import java.util.List;

public class Menu {
    private List<MenuItem> items = new ArrayList<>();

    public void addMenuItem(MenuItem item) {
        items.add(item);
    }

    public void viewMenu() {
        for (MenuItem item : items) {
            // Print each item with name and price
            System.out.println(item.getName() + " - " + item.getPrice() + "tk");
        }
    }

    // Function to initialize the menu with items and combos
    public void initializeMenu() {
        // Create initial items and combos, then add to the menu
        MenuItem burger = new Burger();
        MenuItem fries = new Fries();
        MenuItem wedges = new Wedges();
        MenuItem shawarma = new Shawarma();
        MenuItem drink = new Drink();

        Combo combo1 = new Combo("Combo1");
        combo1.add(burger);
        combo1.add(fries);
        combo1.add(drink);

        Combo combo2 = new Combo("Combo2");
        combo2.add(shawarma);
        combo2.add(drink);

        addMenuItem(burger);
        addMenuItem(fries);
        addMenuItem(wedges);
        addMenuItem(shawarma);
        addMenuItem(drink);
        addMenuItem(combo1);
        addMenuItem(combo2);
    }
    public MenuItem getItem(String name) {
        for (MenuItem item : items) {
            if (item.getName().equalsIgnoreCase(name)) {
                return item;
            }
        }
        return null; // or throw an exception
    }
    
    public Combo getCombo(String name) {
        for (MenuItem item :items) {
            if (item instanceof Combo && item.getName().equalsIgnoreCase(name)) {
                return (Combo) item;
            }
        }
        return null; // or throw an exception
    }
    
}
