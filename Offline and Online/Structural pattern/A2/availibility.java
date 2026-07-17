package A2;

import java.util.ArrayList;
import java.util.List;
public class availibility {
    



    private List<Computer> items = new ArrayList<>();

    public void addComputer(Computer item) {
        items.add(item);
    }

    public void viewMenu() {
        for (Computer item : items) {
            // Print each item with name and price
            System.out.println(item.name + " - " + item.getPrice() + "tk");
        }
    }

    // Function to initialize the menu with items and combos
    public void initializeMenu() {
        // Create initial items and combos, then add to the menu
        Computer Cpu = new leafComponent("cpu", 1000);
        Computer Gpu = new leafComponent("gpu", 2000);
        Computer Ram = new leafComponent("ram", 3000);
        Computer Storage = new leafComponent("storage", 4000);
        CompositeComponent BasicGamingSetUP = new CompositeComponent("Basic Gaming Set  UP");
        BasicGamingSetUP.addComponent(Cpu);
        BasicGamingSetUP.addComponent(Gpu);
        BasicGamingSetUP.addComponent(Ram);

        CompositeComponent UltimateGamingSetUp = new CompositeComponent("Ultimate Gaming Set Up");
        UltimateGamingSetUp.addComponent(Cpu);
        UltimateGamingSetUp.addComponent(Gpu);
        UltimateGamingSetUp.addComponent(BasicGamingSetUP);

        addComputer(Cpu);
        addComputer(Gpu);
        addComputer(Ram);
        addComputer(Storage);
        addComputer(BasicGamingSetUP);
        addComputer(UltimateGamingSetUp);
        
    }
    public Computer getItem(String name) {
        for (Computer item : items) {
            if (item.name.equalsIgnoreCase(name)) {
                return item;
            }
        }
        return null; // or throw an exception
    }
    
    public CompositeComponent getCombo(String name) {
        for (Computer item :items) {
            if (item instanceof CompositeComponent && item.name.equalsIgnoreCase(name)) {
                return (CompositeComponent) item;
            }
        }
        return null; // or throw an exception
    }
    
}


