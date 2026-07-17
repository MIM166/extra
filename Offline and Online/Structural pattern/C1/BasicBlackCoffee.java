package C1;

public class BasicBlackCoffee implements Coffee {
    @Override
    public String getIngredients() {
        return "Water , Grinded Coffee Beans";
    }
    public int getCost(){
        return 100+30;
    }
}
