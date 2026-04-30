package proyectofinal.proyectofinal.Entity;

import java.time.LocalDateTime;

import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Semilla {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_sem")
	private int idSem;

    @Column(name = "humedad")
    private Double humedad;
    
    @Column(name = "materia_ext")
    private Double materiaExt;

    @Column(name = "granos_q")
    private Double granosQ;

    @Column(name = "proteina")
    private Double proteina;

    @Column(name = "ph")
    private Double pH;

    @ManyToOne
    @JoinColumn(name = "id_cli")
    private Cliente cliente;

    @ManyToOne
    @JoinColumn(name = "matricula")
    private Camion camion;

    @ManyToOne
    @JoinColumn(name = "id_encarg")
    private Encargado encargado;

    @ManyToOne
    @JoinColumn(name = "id_tipoSem")
    private TipoSemilla tipoSemilla;
    
    @Column(name = "fecha_hora")
    @UpdateTimestamp
    private LocalDateTime fechaHora;

    @Column(name = "peso_bruto")
    private Double pesoBruto;

    @Column(name = "peso_tara")
    private Double pesoTara;

    @Column(name = "peso_neto")
    private Double pesoNeto;



    public int getIdSem() {
        return idSem;
    }
    public void setIdSem(int idSem) {
        this.idSem = idSem;
    }

    public Double getHumedad() {
        return humedad;
    }
    public void setHumedad(Double humedad) {
        this.humedad = humedad;
    }

    public Double getMateriaExt() {
        return materiaExt;
    }
    public void setMateriaExt(Double materiaExt) {
        this.materiaExt = materiaExt;
    }
    public Double getGranosQ() {
        return granosQ;
    }
    public void setGranosQ(Double granosQ) {
        this.granosQ = granosQ;
    }

    public Double getProteina() {
        return proteina;
    }
    public void setProteina(Double proteina) {
        this.proteina = proteina;
    }

    public Double getpH() {
        return pH;
    }
    public void setpH(Double pH) {
        this.pH = pH;
    }

    public Cliente getCliente() {
        return cliente;
    }
    public void setCliente(Cliente cliente) {
        this.cliente = cliente;
    }
    public Camion getCamion() {
        return camion;
    }
    public void setCamion(Camion camion) {
        this.camion = camion;
    }

    public Encargado getEncargado() {
        return encargado;
    }
    public void setEncargado(Encargado encargado) {
        this.encargado = encargado;
    }

    public TipoSemilla getTipoSemilla() {
        return tipoSemilla;
    }
    public void setTipoSemilla(TipoSemilla tipoSemilla) {
        this.tipoSemilla = tipoSemilla;
    }

    public LocalDateTime getFechaHora() {
        return fechaHora;
    }
    public void setFechaHora(LocalDateTime fechaHora) {
        this.fechaHora = fechaHora;
    }

    public Double getPesoBruto() {
        return pesoBruto;
    }
    public void setPesoBruto(Double pesoBruto) {
        this.pesoBruto = pesoBruto;
    }

    public Double getPesoTara() {
        return pesoTara;
    }
    public void setPesoTara(Double pesoTara) {
        this.pesoTara = pesoTara;
    }

    public Double getPesoNeto() {
        return pesoNeto;
    }
    public void setPesoNeto(Double pesoNeto) {
        this.pesoNeto = pesoNeto;
    }

    public void calcularPesoNeto() {
        if (pesoBruto != null && pesoTara != null) {
            this.pesoNeto = pesoBruto - pesoTara;
        }
    }


    
    public Semilla(int idSem, TipoSemilla tipoSemilla ,Double humedad, Double materiaExt, Double granosQ, Double proteina, Double pH,
            Cliente cliente, Camion camion, Encargado encargado, Double pesoBruto, Double pesoTara,Double pesoNeto ) {
        this.idSem = idSem;
        this.tipoSemilla = tipoSemilla;
        this.humedad = humedad;
        this.materiaExt = materiaExt;
        this.granosQ = granosQ;
        this.proteina = proteina;
        this.pH = pH;
        this.cliente = cliente;
        this.camion = camion;
        this.encargado = encargado;
        this.pesoBruto = pesoBruto;
        this.pesoTara = pesoTara;
        this.pesoNeto = pesoNeto;
    }
    
    public Semilla(){} //constructor vacio
}