package proyectofinal.proyectofinal.Repository;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import proyectofinal.proyectofinal.Entity.Semilla;

@Repository
public interface SemillaRepository extends JpaRepository<Semilla, Integer> {

       //filtros
       @Query("SELECT s FROM Semilla s " +
           "WHERE (:apellido IS NULL OR LOWER(s.cliente.apellCli) LIKE LOWER(CONCAT('%', :apellido, '%'))) " +
           "AND (:tipo IS NULL OR LOWER(s.tipoSemilla.nomTipoSem) LIKE LOWER(CONCAT('%', :tipo, '%'))) " +
           "AND (:fechaInicio IS NULL OR s.fechaHora >= :fechaInicio) " +
           "AND (:fechaFin IS NULL OR s.fechaHora <= :fechaFin)")
       List<Semilla> buscarConFiltros(@Param("apellido") String apellido,
                                   @Param("tipo") String tipo,
                                   @Param("fechaInicio") LocalDateTime fechaInicio,
                                   @Param("fechaFin") LocalDateTime fechaFin);
}