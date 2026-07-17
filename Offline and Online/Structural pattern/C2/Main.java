interface DatabaseQuery {
    void executeQuery(String query);
}
class SQLDatabase implements DatabaseQuery {
    @Override
    public void executeQuery(String sqlQuery) {
        System.out.println("Executing SQL query: " + sqlQuery);
    }
}
    
class NoSQLDatabase {
    public void runQuery(String noSQLQuery) {
        System.out.println("Executing NoSQL query: " + noSQLQuery);
    }
}

class Adapter implements DatabaseQuery{
    private NoSQLDatabase noSQLDatabase;

    public Adapter(NoSQLDatabase nosqlDatabase){
        this.noSQLDatabase = nosqlDatabase;
    }
    public void executeQuery(String noSQLQuery){
       noSQLDatabase.runQuery(noSQLQuery);  
    }
}

public class Main {
    public static void main(String[] args) {
        SQLDatabase sqlDatabase = new SQLDatabase();
        sqlDatabase.executeQuery("SELECT * FROM users WHERE id =1");
        NoSQLDatabase noSQLDatabase = new NoSQLDatabase();
        DatabaseQuery adapter=new Adapter(noSQLDatabase);
        adapter.executeQuery("SQL equivalent: FIND user WHERE id = 1");


    }
}