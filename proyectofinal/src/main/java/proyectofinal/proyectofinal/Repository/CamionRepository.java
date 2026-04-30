package proyectofinal.proyectofinal.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import proyectofinal.proyectofinal.Entity.Camion;

@Repository
public interface CamionRepository extends JpaRepository<Camion, String> {
    
}