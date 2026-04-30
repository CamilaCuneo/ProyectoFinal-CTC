package proyectofinal.proyectofinal.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import proyectofinal.proyectofinal.Entity.TipoSemilla;
import proyectofinal.proyectofinal.Repository.TipoSemillaRepository;

@Service
public class TipoServiceImpl implements TipoSemillaService {
    
@Autowired
    private TipoSemillaRepository tipoSemillaRepository;

     @Override
    public TipoSemilla agregar(TipoSemilla ts) {
        return tipoSemillaRepository.save(ts);
    }

    @Override
    public void eliminar(int idTipoSem){
        tipoSemillaRepository.deleteById(idTipoSem);
    }

    @Override
    public TipoSemilla modificar(TipoSemilla ts){
        if(tipoSemillaRepository.findById(ts.getIdTipoSem()).isPresent()){
            return tipoSemillaRepository.save(ts);
        }
        else {
            return null;
        }
    }

    @Override
    public TipoSemilla buscarPorId(int idTipoSem){
        Optional<TipoSemilla> optTipoSemilla = tipoSemillaRepository.findById(idTipoSem);

        if(optTipoSemilla.isPresent()){
            TipoSemilla ts = optTipoSemilla.get();
            return ts;
        }
        return null;
    }

    @Override
    public List<TipoSemilla> listar(){
        return tipoSemillaRepository.findAll();
    } 
}