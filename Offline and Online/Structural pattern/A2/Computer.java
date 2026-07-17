package A2;

abstract class  Computer {
    public String name;
    public double price ;
    public Computer(String name,double price) {
        this.name = name;
        this.price= price ;
    }

    public abstract void showDetails();
    public double getPrice(){
        return price;
    }
    public Computer(String name) {
        this.name = name;
    }
}
