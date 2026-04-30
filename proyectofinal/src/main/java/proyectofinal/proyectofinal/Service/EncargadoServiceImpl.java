package proyectofinal.proyectofinal.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import proyectofinal.proyectofinal.Entity.Encargado;
import proyectofinal.proyectofinal.Repository.EncargadoRepository;

@Service
public class EncargadoServiceImpl implements EncargadoService {
    
    @Autowired
    private EncargadoRepository encargadoRepository;

     @Override
    public Encargado agregar(Encargado en) {
        return encargadoRepository.save(en);
    }

    @Override
    public void eliminar(int idEncarg){
        encargadoRepository.deleteById(idEncarg);
    }

    @Override
    public Encargado modificar(Encargado en){
        if(encargadoRepository.findById(en.getIdEncarg()).isPresent()){
            return encargadoRepository.save(en);
        }
        else {
            return null;
        }
    }

    @Override
    public Encargado buscarPorId(int idEncarg){
        Optional<Encargado> optEncargado = encargadoRepository.findById(idEncarg);

        if(optEncargado.isPresent()){
            Encargado en = optEncargado.get();
            return en;
        }
        return null;
    }

    @Override
    public List<Encargado> listar(){
        return encargadoRepository.findAll();
    } 

    @Override
public Encargado login(Long ciEncarg, String password) {
    return encargadoRepository.findByCiEncargAndPassword(ciEncarg, password);
}
}
