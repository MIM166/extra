package Task1;

/**
 * system
 */
public class system {

    public MicroController microcontroller;
    public Display display;
    public Storage storage;
    public InternetConnection internetConnection;
    public Ticketing ticketing;
    public WebFramework webFramework;
    public PaymentTerminal paymentTerminal;
    public Controller controller;

    public system(TicketingSystemBuilder tsb) {
        this.microcontroller = tsb.microcontroller;
        this.display = tsb.display;
        this.storage = tsb.storage;
        this.internetConnection = tsb.internetConnection;
        this.ticketing = tsb.ticketing;
        this.webFramework = tsb.webFramework;
        this.paymentTerminal = tsb.paymentTerminal;
        this.controller = tsb.controller;
    }

    @Override
    public String toString() {
        return "Overall System:\n" +
               "MicroController: " + (microcontroller != null ? microcontroller.createMicrocontroller() : "Not defined") + "\n" +
               "Display: " + (display != null ? display.createDisplay() : "Not defined") + "\n" +
               "Storage: " + (storage != null ? storage.createStorage() : "Not defined") + "\n" +
               "InternetConnection: " + (internetConnection != null ? internetConnection.createInternetConnection() : "Not defined") + "\n" +
               "Ticketing: " + (ticketing != null ? ticketing.createTicktingCard() : "Not defined") + "\n" +
               "WebFramework: " + (webFramework != null ? webFramework.createFramework() : "Not defined") + "\n" +
               "PaymentTerminal: " + (paymentTerminal != null ? paymentTerminal.createPaymentTerminal() : "Not defined") + "\n" +
               "Controller: " + (controller != null ? controller.createController() : "Not defined");
    }

    // Create method to initialize all components (optional if you want a separate method)
    
}
