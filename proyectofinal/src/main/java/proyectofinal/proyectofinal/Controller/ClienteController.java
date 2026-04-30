package proyectofinal.proyectofinal.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import proyectofinal.proyectofinal.Entity.Cliente;
import proyectofinal.proyectofinal.Service.ClienteService;

@RestController
@RequestMapping("/Cliente")
@CrossOrigin(origins = "http://localhost:3000")
public class ClienteController {
    @Autowired //maneja la gestión de dependencias internamente
    private ClienteService clienteService;

    @PostMapping
    public ResponseEntity<?> alta(@RequestBody Cliente cliente){
        return ResponseEntity.status(HttpStatus.OK).body(clienteService.agregar(cliente));
    }

     @DeleteMapping("/{idCli}")
    public ResponseEntity<?> eliminar(@PathVariable int idCli){
        clienteService.eliminar(idCli);
        return ResponseEntity.status(HttpStatus.OK).body("El cliente fue eliminado");
    }

    @PutMapping
    public ResponseEntity<?> modificar(@RequestBody Cliente cliente){
        Cliente cl2 = clienteService.modificar(cliente);
        return ResponseEntity.status(HttpStatus.OK).body(cl2!=null?cl2:"No se encontró");
    }

    @GetMapping("/{idCli}")
    public ResponseEntity<?> buscarPorId(@PathVariable int idCli){
        return ResponseEntity.status(HttpStatus.OK).body(clienteService.buscarPorId(idCli));
    }

    @GetMapping
    public ResponseEntity<?> listar(){
        return ResponseEntity.status(HttpStatus.OK).body(clienteService.listar());
    } 
}
