public class regular_loan_account extends loan_account {
    public regular_loan_account(double p, double n){
        super(p, n);
    }
    @Override
    public double total_simple_interest() {
        return (p*n)*0.14;
    }
    
}
