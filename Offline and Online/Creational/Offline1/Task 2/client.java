import java.text.DecimalFormat;

public class client {
    public static void main(String[] args) {
        account a1 = new regular_account();
        account a2 = new premium_account();
        account a3 = new vip_account();
        loan_account rla = a1.create_loan_acc(15000, 5);
        loan_account pla = a2.create_loan_acc(87000, 10);
        loan_account vla = a3.create_loan_acc(16700, 8);
        saving_account rsa = a1.create_saving_acc(50000, 14);
        saving_account psa = a2.create_saving_acc(90000, 10);
        saving_account vsa = a3.create_saving_acc(12400.625, 10);
        DecimalFormat df = new DecimalFormat("#.##");
        System.out.println("My simple interest for regular loan account will be "+df.format(rla.total_simple_interest()));
        System.out.println("My simple interest for premimum loan account will be "+df.format(pla.total_simple_interest()));
        System.out.println("My simple interest for vip loan account will be "+df.format(vla.total_simple_interest()));
        System.out.println("My simple interest for regular saving account will be "+df.format(rsa.total_simple_interest()));
        System.out.println("My simple interest for premium saving account will be "+df.format(psa.total_simple_interest()));
        System.out.println("My simple interest for vip saving account will be "+df.format(vsa.total_simple_interest()));
    
    
    
    
    
    }
}
