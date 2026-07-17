package A2;
import java.util.Scanner;
import java.util.Scanner;

import A2.availibility;

public class main {
    public static void main(String[] args) {
        
        
            
                // Initialize menu
                availibility menu = new availibility();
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
                        CompositeComponent customCombo = new CompositeComponent(comboName);
        
                        while (true) {
                            System.out.println("Available commands: Add [item], Remove [item], Free [item], Discount [percentage], Done");
                            String command = scanner.nextLine();
        
                            if (command.equalsIgnoreCase("Done")) {
                               
                                break;
                                
                            } else if (command.startsWith("Add ")) {
                                String itemName = command.substring(4);
                                Computer itemToAdd = menu.getItem(itemName);
                                if (itemToAdd != null) {
                                    customCombo.addComponent(itemToAdd);
                                    System.out.println(itemName + " has been added to " + customCombo.name);
                                } else {
                                    System.out.println("Item not found! Cannot add.");
                                }
                            } else if (command.startsWith("Remove ")) {
                                String itemName = command.substring(7);
                                Computer itemToRemove = menu.getItem(itemName);
                                if (itemToRemove != null) {
                                    customCombo.removeComponent(itemToRemove);
                                    
                                } else {
                                    System.out.println("Item not found! Cannot remove.");
                                }
                            }  
                        }
        
                        menu.addComputer(customCombo); // Add the newly created custom combo to the menu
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
    



