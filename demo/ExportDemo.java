import java.util.*;

// Generate a small list of possible journeys for a static browser preview.
public class ExportDemo {
    public static void main(String[] args) {
        var planner = new Planner();
        Set<String> stops = new TreeSet<>();
        System.out.println("const demoRoads = [");
        for (var road : Planner.ROADS) {
            stops.add(road.a());
            stops.add(road.b());
            System.out.printf("  ['%s','%s'],%n", road.a(), road.b());
        }
        System.out.println("];\nconst demoTrips = [");
        for (String from : stops) {
            for (String to : stops) {
                for (var trip : planner.allTrips(from, to, Set.of())) {
                    System.out.printf("  [%d,%d,'%s'],%n", trip.minutes(), trip.fare(),
                        String.join("','", trip.stops()));
                }
            }
        }
        System.out.println("];");
    }
}
