package proyectofinal.proyectofinal.Service;

import java.util.List;

import proyectofinal.proyectofinal.Entity.Cliente;

public interface ClienteService {

    Cliente agregar(Cliente cl);
    void eliminar(int idCli);
    Cliente modificar(Cliente cl);
    Cliente buscarPorId(int idCli);
    List<Cliente> listar();
}
