package com.detailingsharks.backend.controller;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.detailingsharks.backend.entity.DetailingService;
import com.detailingsharks.backend.service.DetailingServiceService;

import jakarta.persistence.EntityNotFoundException;

@RestController 
@RequestMapping ("/api/services")
@CrossOrigin (origins = "http://localhost:5173")
public class DetailingServiceController {
  
   private final DetailingServiceService service;

   // Constructor injection
    public DetailingServiceController(DetailingServiceService service) {
        this.service = service;
    }

    // 1. GET: Retrieve all services
    @GetMapping 
    public ResponseEntity<List<DetailingService>> getAllServices(){
      return ResponseEntity.ok(service.getAllServices());
    }    

     // 2. GET: Retrieve service by ID
     @GetMapping ("/{id}")
     public ResponseEntity<DetailingService>getServiceById(
              @PathVariable Long id){
                return ResponseEntity.ok(service.getServiceById(id));
              }

     // 3. POST: Add a new service
      @PostMapping 
      public ResponseEntity<DetailingService>createService(
                  @RequestBody DetailingService detailingService ){

            DetailingService savedService = service.createService(detailingService);
            
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(savedService);
             }

       // 4. PUT: Update an existing service
       @PutMapping("/{id}")      
       public ResponseEntity<DetailingService> updateService(
        @PathVariable Long id,
        @RequestBody DetailingService detailingService){

          return ResponseEntity.ok(
                  service.updateService(id, detailingService));
        }
       
        // 5. DELETE: Delete a service
        @DeleteMapping ("/{id}")
        public ResponseEntity<Void>deleteService(@PathVariable Long id){

          service.deleteService(id);

          return ResponseEntity.noContent().build();
        }

        // // Handle service not found 
        @ExceptionHandler (EntityNotFoundException.class)
        public ResponseEntity<Map<String, String>> handleNotFound(
          EntityNotFoundException exception){

            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                      .body(Map.of("error",exception.getMessage()));
          }
        

}
