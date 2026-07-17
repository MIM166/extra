package C1;

public class Americano extends CoffeeDecorator{
    public Americano(Coffee coffee){
        super(coffee);
    }
    @Override 
   public  String getIngredients(){
        return super.getIngredients()+" ,Extra Coffee Beans ";
    }
    @Override
    public int getCost()
        return 30+super.getCost();
    }
    
}
