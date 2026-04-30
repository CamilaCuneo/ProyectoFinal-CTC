package proyectofinal.proyectofinal.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import proyectofinal.proyectofinal.Entity.Encargado;

@Repository
public interface EncargadoRepository extends JpaRepository<Encargado, Integer> {

    Encargado findByCiEncargAndPassword(Long ciEncarg, String password);

}