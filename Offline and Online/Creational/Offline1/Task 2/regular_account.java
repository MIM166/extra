public class regular_account implements account {
    @Override
    public  loan_account create_loan_acc(double p , double n) {
       return new regular_loan_account(p, n);
    }
    @Override
    public  saving_account create_saving_acc(double p, double n){
        return new regular_saving_account(p, n);
    }
}
