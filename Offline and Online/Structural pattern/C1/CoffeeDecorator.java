package C1;

public abstract class CoffeeDecorator implements Coffee {
    private Coffee coffee;  
    public CoffeeDecorator(Coffee coffee){
        this.coffee = coffee;
    }
    public String getIngredients(){
        return coffee.getIngredients();
    }
    public int getCost(){
        return coffee.getCost();
    }
}
