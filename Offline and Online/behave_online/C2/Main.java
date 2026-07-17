package C2;
interface OrderProcessing{
    
    void confirmed(context c);
    void shipped(context c);
    void delivered(context c);
    void cancelled(context c);
}
class context {
    public OrderProcessing order ;
    context(OrderProcessing order){
        this.order = order;
    }
    public void confirmed(){
        order.confirmed(this);
    }
    public void shipped(){
        order.shipped(this);
    }
    public void delivered(){
        order.delivered(this);
    }
    public void cancelled(){
        order.cancelled(this);
    }
    public void setState(OrderProcessing order){
        this.order = order;
    }
    
}
class placedState implements OrderProcessing{
    @Override
    public void confirmed(context c) {
        c.setState(new confirmedState());
        System.out.println("Order has been confirmed thank you");
    }
    @Override
    public void shipped(context c) {
        System.out.println("Order needs to be Confirmed first");
    }
    @Override
    public void delivered(context c) {
        System.out.println("Order needs to be shipped first");
    }
    @Override
    public void cancelled(context c) {
        c.setState(new cancelledState());
        System.out.println("Order has been cancelled");
    }
}
class confirmedState implements OrderProcessing{
    @Override
    public void confirmed(context c) {
        System.out.println("Order has already been confirmed");
    }
    @Override
    public void shipped(context c) {
        c.setState(new shippedState());
        System.out.println("Order has been shipped");
    }
    @Override
    public void delivered(context c) {
        System.out.println("Order needs to be shipped first");
    }
    @Override
    public void cancelled(context c) {
        c.setState(new cancelledState());
        System.out.println("Order has been cancelled");
    }
}
class shippedState implements OrderProcessing{
    @Override
    public void confirmed(context c) {
        System.out.println("Order has already been confirmed");
    }
    @Override
    public void shipped(context c) {
        System.out.println("Order has already been shipped");
    }
    @Override
    public void delivered(context c) {
        c.setState(new deliveredState());
        System.out.println("Order has been delivered");
    }
    @Override
    public void cancelled(context c) {
        System.out.println("Order can not be cancelled now");
    }
}
class deliveredState implements OrderProcessing{
    @Override
    public void confirmed(context c) {
        System.out.println("Order is already confirmed");
    }
    @Override
    public void shipped(context c) {
        System.out.println("Order is already shipped");
    }
    @Override
    public void delivered(context c) {
        System.out.println("Order is already delivered");
    }
    @Override
    public void cancelled(context c) {
        System.out.println("Order can not be cancelled now");
    }
}
class cancelledState implements OrderProcessing{
    @Override
    public void confirmed(context c) {
        System.out.println("can not confirm a cancelled order");
    }
    @Override
    public void shipped(context c) {
        System.out.println("can not ship a cancelled order");
    }
    @Override
    public void delivered(context c) {
        System.out.println("can not deliver a cancelled order");
    }
    @Override
    public void cancelled(context c) {
        System.out.println("Order is already cancelled");
    }
}
public class Main{
    public static void main(String[] args) {
        OrderProcessing order = new placedState();
        context c = new context(order);
        c.confirmed();
        c.cancelled();
        c.shipped();
        c.shipped();
        c.delivered();
        c.cancelled();
    }

}