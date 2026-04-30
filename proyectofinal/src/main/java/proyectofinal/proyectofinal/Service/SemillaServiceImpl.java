package proyectofinal.proyectofinal.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import proyectofinal.proyectofinal.Entity.Semilla;
import proyectofinal.proyectofinal.Entity.TipoSemilla;
import proyectofinal.proyectofinal.Repository.SemillaRepository;
import proyectofinal.proyectofinal.Repository.TipoSemillaRepository;

@Service
public class SemillaServiceImpl implements SemillaService {
    
    @Autowired
    private SemillaRepository semillaRepository;
    @Autowired
    private TipoSemillaRepository tipoSemillaRepository;

    //guarda una nueva semilla, calculando primero su peso neto
    @Override
    public Semilla agregar(Semilla s) {
        s.calcularPesoNeto();
        return semillaRepository.save(s);
    }

    //agrega una semilla con validaciones, evaluación y generación de mensaje de resultado
    @Override
    public String agregarConParametros(Semilla s) {
        s.calcularPesoNeto();
        int idTipo = s.getTipoSemilla() != null ? s.getTipoSemilla().getIdTipoSem() : 0;
        if (idTipo == 0) {
            throw new RuntimeException("Debe seleccionar un tipo de semilla válido.");
        }

        //verifica que el tipo de semilla esté definido
        TipoSemilla tipo = tipoSemillaRepository.findById(idTipo)
            .orElseThrow(() -> new RuntimeException("Tipo de semilla no encontrado"));
        s.setTipoSemilla(tipo);

        String resultadoEvaluacion = evaluarSemilla(s);

        //genera mensaje
        String mensaje = generarMensaje(s, resultadoEvaluacion);

        if ("RECHAZADO".equals(resultadoEvaluacion)) {
            //muestra el mensaje en consola (temporalmente, hasta que se reactive la API de WhatsApp)
            System.out.println(">>> " + mensaje);
            return " Parámetros muy alejados. Descarga negada.";
        } else {
            //se guarda la semilla solo si fue bonificada o penalizada
            semillaRepository.save(s);
            System.out.println(">>> " + mensaje);
            return resultadoEvaluacion.equals("BONIFICADO") ?
                " Semilla bonificada. Camión apto para despachar." :
                " Semilla penalizada. Puede despachar, pero con penalización económica.";
        }
    }

    //evalúa los parámetros de la semilla y determina su resultado (BONIFICADO, PENALIZADO o RECHAZADO)
    private String evaluarSemilla(Semilla s) {
        boolean apto = true;
        boolean penalizado = false;

        if (s.getTipoSemilla() == null || s.getTipoSemilla().getNomTipoSem() == null) {
            return "RECHAZADO";
        }

        String tipo = s.getTipoSemilla().getNomTipoSem().toLowerCase();

        // HUMEDAD
        if (tipo.equals("soja") || tipo.equals("maiz")) {
            if (s.getHumedad() > 14) {
                if (s.getHumedad() <= 16) penalizado = true;
                else apto = false;
            }
        } else if (tipo.equals("trigo") || tipo.equals("cebada")) {
            if (s.getHumedad() > 12) {
                if (s.getHumedad() <= 14) penalizado = true;
                else apto = false;
            }
        }

        // MATERIA EXTRAÑA
        if (s.getMateriaExt() > 2) {
            if (s.getMateriaExt() <= 4) penalizado = true;
            else apto = false;
        }

        // GRANOS QUEBRADOS
        if (s.getGranosQ() > 5) {
            if (s.getGranosQ() <= 8) penalizado = true;
            else apto = false;
        }

        // PROTEÍNA 
        if (s.getProteina() < 38) {
            if (s.getProteina() >= 35) penalizado = true;
            else apto = false;
        }

        // PH
        if (s.getpH() < 6.0 || s.getpH() > 7.5) {
            if ((s.getpH() >= 5.5 && s.getpH() < 6.0) || (s.getpH() > 7.5 && s.getpH() <= 8.0)) {
                penalizado = true;
            } else {
                apto = false;
            }
        }

        //devuelve el resultado final de la evaluación
        if (!apto) return "RECHAZADO";
        if (penalizado) return "PENALIZADO";
        return "BONIFICADO";
    }

    //mensaje con detalles de la evaluación
    private String generarMensaje(Semilla s, String resultado) {
        return "El camión con matrícula " + s.getCamion().getMatricula() + " fue "
        + (resultado.equals("BONIFICADO") ? "APROBADO (Bonificado)" :
           resultado.equals("PENALIZADO") ? "APROBADO (Penalizado)" :
           "RECHAZADO") + ".\n\n"
        + "Detalles del análisis:\n"
        + "- Tipo: " + s.getTipoSemilla().getNomTipoSem() + "\n"
        + "- Humedad: " + s.getHumedad() + "%\n"
        + "- Materia Extraña: " + s.getMateriaExt() + "%\n"
        + "- Granos quebrados: " + s.getGranosQ() + "%\n"
        + "- Proteína: " + s.getProteina() + "%\n"
        + "- pH: " + s.getpH() + "\n\n"
        + "- Fecha: " + s.getFechaHora();
    }

    @Override
    public void eliminar(int idSem){
        semillaRepository.deleteById(idSem);
    }

    @Override
    public Semilla modificar(Semilla s){
        if(semillaRepository.findById(s.getIdSem()).isPresent()){
             s.calcularPesoNeto();
            return semillaRepository.save(s);
        } else {
            return null;
        }
    }

    @Override
    public Semilla buscarPorId(int idSem){
        Optional<Semilla> optSemilla = semillaRepository.findById(idSem);
        return optSemilla.orElse(null);
    }

    @Override
    public List<Semilla> listar(){
        return semillaRepository.findAll();
    } 

    //filtros
    @Override
    public List<Semilla> buscarConFiltros(String apellido, String tipo, LocalDateTime fechaInicio, LocalDateTime fechaFin) {
        return semillaRepository.buscarConFiltros(
            (apellido != null && !apellido.isBlank()) ? apellido : null,
            (tipo != null && !tipo.isBlank()) ? tipo : null,
            fechaInicio,
            fechaFin
        );
    }
}
