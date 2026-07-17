package Task1;

class BasicPackageFactory implements PackageFactory {
    @Override
    public MicroController addMicrocontroller() {
        return new ATMEGA32();
    }

    @Override
    public Display addDisplay() {
        return new LCD();
    }
    @Override
    public Ticketing addTicketing(){
        return new RFID();
    }
    @Override
    public Storage addStorage() {
        return new SDcard();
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
