package Task1;

class PremiumPackageFactory implements PackageFactory {
    @Override
    public MicroController addMicrocontroller() {
        return new RasperryPi();
    }
    @Override
    public Ticketing addTicketing(){
        return new NFC();
    }

    @Override
    public Display addDisplay() {
        return new TouchScreenDisplay();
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
        return new InternalController();
    }
}
