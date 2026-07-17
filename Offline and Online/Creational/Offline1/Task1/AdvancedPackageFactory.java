package Task1;

// Advanced Package Factory
class AdvancedPackageFactory implements PackageFactory {
    @Override
    public MicroController addMicrocontroller() {
        return new RasperryPi();
    }

    @Override
    public Display addDisplay() {
        return new OLED();
    }
    @Override
    public Ticketing addTicketing(){
        return new NFC();
    }
    


    @Override
    public Storage addStorage() {
        return new RasperryPiStorage();
    }
    @Override
    public PaymentTerminal addPaymentTerminal(){
        return new normalPaymentTerminal();
    }
    @Override
    public Controller addController(){
        return new ExternalController();
    }
}

