abstract class saving_account{
    protected double p;
    protected double n;
    public saving_account(double p , double n){
        this.p=p;
        this.n=n;
    }
    public abstract double total_simple_interest();
}