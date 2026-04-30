package proyectofinal.proyectofinal.Controller;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import proyectofinal.proyectofinal.Entity.Semilla;
import proyectofinal.proyectofinal.Service.SemillaService;

@RestController
@RequestMapping("/Semilla")
@CrossOrigin(origins ="http://localhost:3000")
public class SemillaController {
    
    @Autowired //maneja la gestión de dependencias internamente
    private SemillaService semillaService;

    @PostMapping
    public ResponseEntity<String> agregar(@RequestBody Semilla s) {
        String resultado = semillaService.agregarConParametros(s);

        if (resultado.contains("negada")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(resultado);
        } else {
            return ResponseEntity.ok(resultado);
        }
    }

    @DeleteMapping("/{idSem}")
    public ResponseEntity<?> eliminar(@PathVariable int idSem){
        semillaService.eliminar(idSem);
        return ResponseEntity.status(HttpStatus.OK).body("La semilla fue eliminada");
    }

    @PutMapping
    public ResponseEntity<?> modificar(@RequestBody Semilla semilla){
        Semilla s2 = semillaService.modificar(semilla);
        return ResponseEntity.status(HttpStatus.OK).body(s2!=null?s2:"No se encontró");
    }

    @GetMapping("/{idSem}")
    public ResponseEntity<?> buscarPorId(@PathVariable int idSem){
        return ResponseEntity.status(HttpStatus.OK).body(semillaService.buscarPorId(idSem));
    }

    @GetMapping
    public ResponseEntity<?> listar(){
        return ResponseEntity.status(HttpStatus.OK).body(semillaService.listar());
    }

    @GetMapping("/buscar")
    public ResponseEntity<?> buscarConFiltros(
        @RequestParam(required = false) String apellido,
        @RequestParam(required = false) String tipo,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fechaInicio,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fechaFin) {
        try {
            return ResponseEntity.ok(semillaService.buscarConFiltros(apellido, tipo, fechaInicio, fechaFin));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error al buscar semillas: " + e.getMessage());
        }
    }
}
