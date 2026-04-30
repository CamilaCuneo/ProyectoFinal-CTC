package proyectofinal.proyectofinal.Service;

import java.util.List;

import proyectofinal.proyectofinal.Entity.Encargado;

public interface EncargadoService {

    Encargado agregar(Encargado en);
    void eliminar(int idEncarg);
    Encargado modificar(Encargado en);
    Encargado buscarPorId(int idEncarg);
    List<Encargado> listar(); 

    Encargado login(Long ciEncarg, String password);
}
