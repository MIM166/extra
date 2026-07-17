package Task1;

public class TicketingSystemDirector {
    public TicketingSystemBuilder tSystemBuilder;
    public PackageFactory pFactory;
    public InternetConnection iConnection;
    public WebFramework wFramework;
    public TicketingSystemDirector(TicketingSystemBuilder tSystemBuilder, PackageFactory pFactory,
            InternetConnection iConnection, WebFramework wFramework) {
        this.tSystemBuilder = tSystemBuilder;
        this.pFactory = pFactory;
        this.iConnection = iConnection;
        this.wFramework = wFramework;
    }
    public void construcTicketingSystemBuilder(){
          tSystemBuilder.withPackage(pFactory)
                              .withInternetConnection(iConnection)
                              .withWebFramework(wFramework);

    }
}
