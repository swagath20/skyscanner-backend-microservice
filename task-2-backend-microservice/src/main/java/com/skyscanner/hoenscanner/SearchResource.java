package com.skyscanner.hoenscanner;

import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import java.util.ArrayList;
import java.util.List;

@Path("/search")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class SearchResource {
    private final List<SearchResult> searchResults;

    public SearchResource(List<SearchResult> searchResults) {
        this.searchResults = searchResults;
    }

    @POST
    public List<SearchResult> search(Search search) {
        List<SearchResult> results = new ArrayList<>();
        if (search != null && search.getCity() != null) {
            String queryCity = search.getCity().trim();
            for (SearchResult result : searchResults) {
                if (result.getCity().equalsIgnoreCase(queryCity)) {
                    results.add(result);
                }
            }
        }
        return results;
    }
}