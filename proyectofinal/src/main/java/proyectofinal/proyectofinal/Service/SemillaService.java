package proyectofinal.proyectofinal.Service;

import java.time.LocalDateTime;
import java.util.List;

import proyectofinal.proyectofinal.Entity.Semilla;

public interface SemillaService {

    Semilla agregar(Semilla s);
    String agregarConParametros(Semilla s);
    void eliminar(int idSem);
    Semilla modificar(Semilla s);
    Semilla buscarPorId(int idSem);
    List<Semilla> listar(); 
    List<Semilla> buscarConFiltros(String apellido, String tipo, LocalDateTime fechaInicio, LocalDateTime fechaFin);
}
