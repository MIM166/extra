package Task1;

// Standard Package Factory
class StandardPackageFactory implements PackageFactory {
    @Override
    public MicroController addMicrocontroller() {
        return new AudinMega();
    }

    @Override
    public Display addDisplay() {
        return new LED();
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

