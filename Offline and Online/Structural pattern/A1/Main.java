package A1;

public class Main {
    public static void main(String[] args) {
        // Legacy service instance
        LegacyWeatherService legacyWeatherService = new LegacyWeatherService();
         
        // Adapter instance
        WeatherProvider adapter = new WeatherProviderAdapter(legacyWeatherService);

        WeatherApp app = new WeatherApp(adapter);
        app.displayWeather();  // Output: Legacy weather data
    }
}
