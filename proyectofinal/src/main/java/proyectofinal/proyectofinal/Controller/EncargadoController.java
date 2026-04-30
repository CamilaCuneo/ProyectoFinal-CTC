package proyectofinal.proyectofinal.Controller;

//import java.util.List;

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

import proyectofinal.proyectofinal.Entity.Encargado;
import proyectofinal.proyectofinal.Service.EncargadoService;

@RestController
@RequestMapping("/Encargado")
@CrossOrigin(origins = "http://localhost:3000")
public class EncargadoController {
     @Autowired //maneja la gestión de dependencias internamente
    private EncargadoService encargadoService;

    @PostMapping
    public ResponseEntity<?> alta(@RequestBody Encargado encargado){
        return ResponseEntity.status(HttpStatus.OK).body(encargadoService.agregar(encargado));
    }

     @DeleteMapping("/{idEncarg}")
    public ResponseEntity<?> eliminar(@PathVariable int idEncarg){
        encargadoService.eliminar(idEncarg);
        return ResponseEntity.status(HttpStatus.OK).body("El encargado fue eliminado");
    }

    @PutMapping
    public ResponseEntity<?> modificar(@RequestBody Encargado encargado){
        Encargado en2 = encargadoService.modificar(encargado);
        return ResponseEntity.status(HttpStatus.OK).body(en2!=null?en2:"No se encontró");
    }

    @GetMapping("/{idEncarg}")
    public ResponseEntity<?> buscarPorId(@PathVariable int idEncarg){
        return ResponseEntity.status(HttpStatus.OK).body(encargadoService.buscarPorId(idEncarg));
    }

    @GetMapping
    public ResponseEntity<?> listar(){
        return ResponseEntity.status(HttpStatus.OK).body(encargadoService.listar());
    }  

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Encargado loginRequest) {

    Encargado enc = encargadoService.login(
        loginRequest.getCiEncarg(),
        loginRequest.getPassword()
    );

    if (enc != null) {
        return ResponseEntity.ok(enc);
    } else {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("Credenciales incorrectas");
    }
}

}
