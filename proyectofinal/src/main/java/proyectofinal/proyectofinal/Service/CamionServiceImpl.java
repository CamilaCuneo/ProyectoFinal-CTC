package proyectofinal.proyectofinal.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import proyectofinal.proyectofinal.Entity.Camion;
import proyectofinal.proyectofinal.Repository.CamionRepository;

@Service
public class CamionServiceImpl implements CamionService {
    
@Autowired
    private CamionRepository camionRepository;

     @Override
    public Camion agregar(Camion cm) {
        return camionRepository.save(cm);
    }

    @Override
    public void eliminar(String matricula){
        camionRepository.deleteById(matricula);
    }

    @Override
    public Camion modificar(Camion cm){
        if(camionRepository.findById(cm.getMatricula()).isPresent()){
            return camionRepository.save(cm);
        }
        else {
            return null;
        }
    }

    @Override
    public Camion buscarPorId(String matricula){
        Optional<Camion> optCamion = camionRepository.findById(matricula);

        if(optCamion.isPresent()){
            Camion cm = optCamion.get();
            return cm;
        }
        return null;
    }

    @Override
    public List<Camion> listar(){
        return camionRepository.findAll();
    } 
}
