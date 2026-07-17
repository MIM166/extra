package B1;
abstract class state{
    abstract public void handle(context con);
}
class RedState extends state{

    @Override
    public void handle(context con) {
        System.out.println("In Red State");
        try {
            Thread.sleep(5000); // Wait for 1 seconds
            } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            }
        con.setState(new YellowState());

    }
    
}
class YellowState extends state{

    @Override
    public void handle(context con) {
        System.out.println("In Yellow State");
        try {
            Thread.sleep(2000); // Wait for 1 seconds
            } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            }
        con.setState(new GreenState());

    }
    
}
class GreenState extends state{

    @Override
    public void handle(context con) {
        System.out.println("In Green State");
        try {
            Thread.sleep(10000); // Wait for 1 seconds
            } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            }
        con.setState(new RedState());

    }
    
}
class context{
    state s;
    context(){
        this.s = new RedState();
    }
    public void setState(state st){
        this.s=st;
    }
    public void changeState(){
        s.handle(this);
    }
}

public class Main {
    public static void main(String[] args) {
        context c = new context();
        while(true){
            c.changeState();

   }
    }
    

}
