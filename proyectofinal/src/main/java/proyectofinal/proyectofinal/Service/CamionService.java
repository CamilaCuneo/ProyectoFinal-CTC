package proyectofinal.proyectofinal.Service;

import java.util.List;

import proyectofinal.proyectofinal.Entity.Camion;

public interface CamionService {

    Camion agregar(Camion cm);
    void eliminar(String matricula);
    Camion modificar(Camion cm);
    Camion buscarPorId(String matricula);
    List<Camion> listar();
}