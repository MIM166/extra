public class vip_loan_account extends loan_account{
    public vip_loan_account(double p, double n){
        super(p, n);
    }
    @Override
    public double total_simple_interest() {
        return (p*n)*0.1;
    }
}
