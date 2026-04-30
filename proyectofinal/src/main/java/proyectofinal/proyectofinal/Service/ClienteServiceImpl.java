package proyectofinal.proyectofinal.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import proyectofinal.proyectofinal.Entity.Cliente;
import proyectofinal.proyectofinal.Repository.ClienteRepository;

@Service
public class ClienteServiceImpl implements ClienteService {
    
@Autowired
    private ClienteRepository clienteRepository;

     @Override
    public Cliente agregar(Cliente cl) {
        return clienteRepository.save(cl);
    }

    @Override
    public void eliminar(int idCli){
        clienteRepository.deleteById(idCli);
    }

    @Override
    public Cliente modificar(Cliente cl){
        if(clienteRepository.findById(cl.getIdCli()).isPresent()){
            return clienteRepository.save(cl);
        }
        else {
            return null;
        }
    }

    @Override
    public Cliente buscarPorId(int idCli){
        Optional<Cliente> optCliente = clienteRepository.findById(idCli);

        if(optCliente.isPresent()){
            Cliente cl = optCliente.get();
            return cl;
        }
        return null;
    }

    @Override
    public List<Cliente> listar(){
        return clienteRepository.findAll();
    } 
}
