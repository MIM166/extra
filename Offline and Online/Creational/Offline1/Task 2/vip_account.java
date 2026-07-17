public class vip_account implements account{
    @Override
    public loan_account create_loan_acc(double p , double n) {
       return new vip_loan_account(p, n);
    }
    @Override
    public saving_account create_saving_acc(double p, double n){
        return new vip_saving_account(p, n);
    }
    
}
