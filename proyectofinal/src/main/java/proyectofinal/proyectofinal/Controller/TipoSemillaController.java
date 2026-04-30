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

import proyectofinal.proyectofinal.Entity.TipoSemilla;
import proyectofinal.proyectofinal.Service.TipoSemillaService;

@RestController
@RequestMapping("/TipoSemilla")
@CrossOrigin(origins = "http://localhost:3000")
public class TipoSemillaController {
    @Autowired //maneja la gestión de dependencias internamente
    private TipoSemillaService tipoSemillaService;

    @PostMapping
    public ResponseEntity<?> alta(@RequestBody TipoSemilla tipoSemilla){
        return ResponseEntity.status(HttpStatus.OK).body(tipoSemillaService.agregar(tipoSemilla));
    }

     @DeleteMapping("/{idTipoSem}")
    public ResponseEntity<?> eliminar(@PathVariable int idTipoSem){
        tipoSemillaService.eliminar(idTipoSem);
        return ResponseEntity.status(HttpStatus.OK).body("El tipo de semilla fue eliminado");
    }

    @PutMapping
    public ResponseEntity<?> modificar(@RequestBody TipoSemilla tipoSemilla){
        TipoSemilla ts2 = tipoSemillaService.modificar(tipoSemilla);
        return ResponseEntity.status(HttpStatus.OK).body(ts2!=null?ts2:"No se encontró");
    }

    @GetMapping("/{idTipoSem}")
    public ResponseEntity<?> buscarPorId(@PathVariable int idTipoSem){
        return ResponseEntity.status(HttpStatus.OK).body(tipoSemillaService.buscarPorId(idTipoSem));
    }

    @GetMapping
    public ResponseEntity<?> listar(){
        return ResponseEntity.status(HttpStatus.OK).body(tipoSemillaService.listar());
    } 
}
