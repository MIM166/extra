package C1;

public class BasicMilkCoffee implements Coffee {
    @Override
    public String getIngredients() {
        return " Milk , Grinded Coffee Beans";
    }
    @Override
    public int getCost(){
        return 100+50;
    }
}
