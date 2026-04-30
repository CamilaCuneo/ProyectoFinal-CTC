package proyectofinal.proyectofinal.Service;

import java.util.List;

import proyectofinal.proyectofinal.Entity.TipoSemilla;

public interface TipoSemillaService {

    TipoSemilla agregar(TipoSemilla ts);
    void eliminar(int idTipoSem);
    TipoSemilla modificar(TipoSemilla ts);
    TipoSemilla buscarPorId(int idTipoSem);
    List<TipoSemilla> listar();
}