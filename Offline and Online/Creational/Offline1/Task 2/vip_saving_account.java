public class vip_saving_account extends saving_account {
    public vip_saving_account(double p, double n){
        super(p, n);
    }
    @Override
    public double total_simple_interest() {
        return (p*n)*0.05;
    }
    
}
