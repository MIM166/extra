package Task1;

public class TicketingSystemBuilder {
    public MicroController microcontroller;
    public Display display;
    public Storage storage;
    public InternetConnection internetConnection;
    public Ticketing ticketing;
    public WebFramework webFramework;
    public PaymentTerminal paymentTerminal;
    public Controller controller;

     public TicketingSystemBuilder withPackage(PackageFactory factory) {

        this.microcontroller = factory.addMicrocontroller();
        System.out.println(microcontroller.createMicrocontroller());

        this.display = factory.addDisplay();
        System.out.println(display.createDisplay());

        this.storage = factory.addStorage();
        System.out.println(storage.createStorage());

        this.ticketing = factory.addTicketing();
        System.out.println(ticketing.createTicktingCard());

        this.paymentTerminal = factory.addPaymentTerminal();
        System.out.println(paymentTerminal.createPaymentTerminal());

        this.controller = factory.addController();
        System.out.println(controller.createController());

        return this;
    }

    
    public TicketingSystemBuilder withInternetConnection(InternetConnection connection) {
        this.internetConnection = connection;
        System.out.println(internetConnection.createInternetConnection());
        return this;
    }

    
    public TicketingSystemBuilder withWebFramework(WebFramework framework) {
        this.webFramework = framework;
        System.out.println(webFramework.createFramework());
        return this;
    }
    
    // Build and display the system components
    public system build() {
         return new system(this);
    }
}
