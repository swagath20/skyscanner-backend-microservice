package com.skyscanner.hoenscanner;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.dropwizard.core.Application;
import io.dropwizard.core.Configuration;
import io.dropwizard.core.setup.Environment;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

public class HoenScannerApplication extends Application<Configuration> {

    public static void main(final String[] args) throws Exception {
        new HoenScannerApplication().run(args);
    }

    @Override
    public void run(final Configuration configuration, final Environment environment) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        List<SearchResult> allResults = new ArrayList<>();

        try (InputStream carsStream = getClass().getClassLoader().getResourceAsStream("rental_cars.json")) {
            if (carsStream != null) {
                List<SearchResult> rentalCars = mapper.readValue(carsStream, new TypeReference<List<SearchResult>>() {});
                allResults.addAll(rentalCars);
            }
        }

        try (InputStream hotelsStream = getClass().getClassLoader().getResourceAsStream("hotels.json")) {
            if (hotelsStream != null) {
                List<SearchResult> hotels = mapper.readValue(hotelsStream, new TypeReference<List<SearchResult>>() {});
                allResults.addAll(hotels);
            }
        }

        SearchResource searchResource = new SearchResource(allResults);
        environment.jersey().register(searchResource);
    }
}