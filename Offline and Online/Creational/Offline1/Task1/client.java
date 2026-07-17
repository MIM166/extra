package Task1;
import java.util.Scanner;
public class client {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Create a TicketingSystemBuilder instance
        TicketingSystemBuilder builder = new TicketingSystemBuilder();

        // Choose the package using the appropriate factory
        System.out.println("Select Package: 1. Basic 2. Standard 3. Advanced 4. Premium");
        int packageChoice = scanner.nextInt();

        PackageFactory factory;
        switch (packageChoice) {
            case 1: factory = new BasicPackageFactory(); break;
            case 2: factory = new StandardPackageFactory(); break;
            case 3: factory = new AdvancedPackageFactory(); break;
            case 4: factory = new PremiumPackageFactory(); break;
            default: throw new IllegalArgumentException("Invalid package choice");
        }

        // Set the package in the builder
        builder.withPackage(factory);

        // Select Internet Connection
        int internetChoice;
        InternetConnection internetConnection;
        if(packageChoice == 3 || packageChoice==4 ){
        System.out.println("Select Internet Connection: 1. WiFi 2. Ethernet 3. GSM");
         internetChoice = scanner.nextInt();
         
        switch (internetChoice) {
            case 1: internetConnection = new Wifi(); break;
            case 2: internetConnection = new Ethernet(); break;
            case 3: internetConnection = new GSM(); break;
            default: throw new IllegalArgumentException("Invalid internet choice");
        }
        }
        else {
            System.out.println("Select Internet Connection: 1. WiFi 2. GSM");
              internetChoice = scanner.nextInt();
              
        switch (internetChoice) {
            case 1: internetConnection = new Wifi(); break;
            case 2: internetConnection = new GSM(); break;
            default: throw new IllegalArgumentException("Invalid internet choice");
        }
            }

        // Set the internet connection in the builder
        builder.withInternetConnection(internetConnection);

        // Select Web Framework
        System.out.println("Select Web Framework: 1. Django 2. NodeJS 3. Ruby");
        int frameworkChoice = scanner.nextInt();

        WebFramework webFramework;
        switch (frameworkChoice) {
            case 1: webFramework = new Django(); break;
            case 2: webFramework = new NodeJS(); break;
            case 3: webFramework = new Ruby(); break;
            default: throw new IllegalArgumentException("Invalid web framework choice");
        }

        // Set the web framework in the builder
        builder.withWebFramework(webFramework);
        
        //TicketingSystemDirector tsd = new TicketingSystemDirector(builder, factory, internetConnection, webFramework);
        tsd.construcTicketingSystemBuilder();
        // Build the system and display components
        system s=builder.build();
        
        scanner.close();
    }


}
