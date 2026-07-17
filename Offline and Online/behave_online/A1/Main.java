package A1;
interface banking{
    void checkout();
    void process_payment();
}
class credit_card implements banking{
    public void checkout(){
        System.out.println("Checkout using credit card");
    }
    public void process_payment(){
        System.out.println("Processing payment using credit card");
    }
}
class Bkash implements banking{
    public void checkout(){
        System.out.println("Checkout using Bkash");
    }
    public void process_payment(){
        System.out.println("Processing payment using Bkash");
    }
}
class cryptocurrency implements banking{
    public void checkout(){
        System.out.println("Checkout using cryptocurrency");
    }
    public void process_payment(){
        System.out.println("Processing payment using cryptocurrency");
    }
}
class context {
    public banking bank ;
    context(banking bank){
        this.bank = bank;
    }
    public void checkout(){
        bank.checkout();
    }
    public void process_payment(){
        bank.process_payment();
    }
}
public class Main{
    public static void main(String[] args) {
        banking bank = new credit_card();
        context c = new context(bank);
        c.checkout();
        c.process_payment();
            }
}