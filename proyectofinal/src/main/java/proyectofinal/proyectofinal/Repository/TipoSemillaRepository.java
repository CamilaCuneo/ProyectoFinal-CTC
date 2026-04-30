package proyectofinal.proyectofinal.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import proyectofinal.proyectofinal.Entity.TipoSemilla;

@Repository
public interface TipoSemillaRepository extends JpaRepository<TipoSemilla, Integer>{

}