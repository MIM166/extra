package task_1;

import java.util.Scanner;

public class KhaidaiBistro {
    public static void main(String[] args) {
        // Initialize menu
        Menu menu = new Menu();
        menu.initializeMenu();  // Call the method to initialize the menu with items and combos

        Scanner scanner = new Scanner(System.in);
        menu.viewMenu();
        while (true) {
            
            System.out.println("Press 1 to create a combo, 2 to view menu, and 0 to exit:");
            int choice = scanner.nextInt();
            scanner.nextLine();  // Consume newline

            if (choice == 1) {
                System.out.println("Enter the name of the combo:");
                String comboName = scanner.nextLine();
                Combo customCombo = new Combo(comboName);

                while (true) {
                    System.out.println("Available commands: Add [item], Remove [item], Free [item], Discount [percentage], Done");
                    String command = scanner.nextLine();

                    if (command.equalsIgnoreCase("Done")) {
                        for (MenuItem item : customCombo.items) {
                            item.setFree(false); // Resetting each item's free status
                        }
                        break;
                        
                    } else if (command.startsWith("Add ")) {
                        String itemName = command.substring(4);
                        MenuItem itemToAdd = menu.getItem(itemName);
                        if (itemToAdd != null) {
                            customCombo.add(itemToAdd);
                            System.out.println(itemName + " has been added to " + customCombo.getName());
                        } else {
                            System.out.println("Item not found! Cannot add.");
                        }
                    } else if (command.startsWith("Remove ")) {
                        String itemName = command.substring(7);
                        MenuItem itemToRemove = menu.getItem(itemName);
                        if (itemToRemove != null) {
                            customCombo.remove(itemToRemove);
                            System.out.println(itemName + " has been removed from " + customCombo.getName());
                        } else {
                            System.out.println("Item not found! Cannot remove.");
                        }
                    } else if (command.startsWith("Free ")) {
                        String itemName = command.substring(5);
                        MenuItem item = menu.getItem(itemName);
                        if (item != null) {
                            item.setFree(true); 
                            customCombo.add(item);// Mark the item as free if it exists
                        } else {
                            System.out.println("Item not found! Cannot set as free.");
                        }
                    } else if (command.startsWith("Discount ")) {
                        int discount = Integer.parseInt(command.substring(9));
                        customCombo.applyDiscount(discount);
                    }
                }

                menu.addMenuItem(customCombo); // Add the newly created custom combo to the menu
                System.out.println("Your combo:");
                customCombo.showDetails(); 

                System.out.println("---------------------------------");// Show details of the newly created combo
            } else if (choice == 2) {
                menu.viewMenu(); // Show menu items
            } else if (choice == 0) {
                break;
            }
        }
        scanner.close();
    }
}
