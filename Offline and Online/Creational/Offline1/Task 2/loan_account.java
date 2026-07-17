public abstract class loan_account {
    protected double p;
    protected double n;
    public loan_account(double p , double n){
        this.p=p;
        this.n=n;
    }
    public abstract double total_simple_interest();
}
