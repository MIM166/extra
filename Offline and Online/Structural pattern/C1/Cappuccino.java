package C1;

public class Cappuccino extends CoffeeDecorator {
    public Cappuccino (Coffee coffee){
        super(coffee);
    }
    @Override
    public String getIngredients(){
        return super.getIngredients()+", Cinnamon powder";
    }
    @Override
    public int getCost(){
        return 50+super.getCost();
    }
}
