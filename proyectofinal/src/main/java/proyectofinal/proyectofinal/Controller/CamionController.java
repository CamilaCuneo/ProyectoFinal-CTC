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

import proyectofinal.proyectofinal.Entity.Camion;
import proyectofinal.proyectofinal.Service.CamionService;

@RestController
@RequestMapping("/Camion")
@CrossOrigin(origins = "http://localhost:3000")
public class CamionController {
    @Autowired //maneja la gestión de dependencias internamente
    private CamionService camionService;

    @PostMapping
    public ResponseEntity<?> alta(@RequestBody Camion camion){
        return ResponseEntity.status(HttpStatus.OK).body(camionService.agregar(camion));
    }

     @DeleteMapping("/{matricula}")
    public ResponseEntity<?> eliminar(@PathVariable String matricula){
        camionService.eliminar(matricula);
        return ResponseEntity.status(HttpStatus.OK).body("El camion fue eliminado");
    }

    @PutMapping
    public ResponseEntity<?> modificar(@RequestBody Camion camion){
        Camion cm2 = camionService.modificar(camion);
        return ResponseEntity.status(HttpStatus.OK).body(cm2!=null?cm2:"No se encontró");
    }

    @GetMapping("/{matricula}")
    public ResponseEntity<?> buscarPorId(@PathVariable String matricula){
        return ResponseEntity.status(HttpStatus.OK).body(camionService.buscarPorId(matricula));
    }

    @GetMapping
    public ResponseEntity<?> listar(){
        return ResponseEntity.status(HttpStatus.OK).body(camionService.listar());
    } 
}
