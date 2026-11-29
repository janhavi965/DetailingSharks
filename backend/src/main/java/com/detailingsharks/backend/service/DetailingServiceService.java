package com.detailingsharks.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.detailingsharks.backend.entity.DetailingService;
import com.detailingsharks.backend.repository.DetailingServiceRepository;

import jakarta.persistence.EntityNotFoundException;
import org.springframework.transaction.annotation.Transactional;

@Service 
public class DetailingServiceService {
  private final DetailingServiceRepository repository;

  //Constructor injection
  public DetailingServiceService(DetailingServiceRepository repository){
    this.repository=repository;
  }

  //Get all services
  @Transactional(readOnly = true)
  public List<DetailingService>getAllServices(){
    return repository.findAll();
  }

   // Get service by ID
  @Transactional(readOnly=true)
  public DetailingService getServiceById(Long id){
    return repository.findById(id)
                .orElseThrow(()->
                    new EntityNotFoundException("Service not found with ID: " + id));
  } 

   // Add a new service
   @Transactional 
   public DetailingService createService(DetailingService service){
      return repository.save(service);
   }

   //Update an existing service
    @Transactional
    public DetailingService updateService(
            Long id, DetailingService updatedService) {

        DetailingService existingService = getServiceById(id);

        existingService.setServiceName(updatedService.getServiceName());
        existingService.setCategory(updatedService.getCategory());
        existingService.setDescription(updatedService.getDescription());
        existingService.setImagePath(updatedService.getImagePath());
        existingService.setActive(updatedService.isActive());

        return repository.save(existingService);
    }

    // Delete a service
    @Transactional
    public void deleteService(Long id) {
        DetailingService existingService = getServiceById(id);
        repository.delete(existingService);
    }

}
