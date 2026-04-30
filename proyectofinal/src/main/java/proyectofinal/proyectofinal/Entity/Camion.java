package proyectofinal.proyectofinal.Entity;

import java.util.HashSet;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class Camion {
    
    @Id
    @Column(name = "matricula", length = 20)
	private String matricula;

    @Column(name = "Empresa", length = 40)
    private String empresa;

    @JsonIgnore
    @OneToMany(mappedBy = "camion")
    private Set<Semilla> semilla = new HashSet<>();
    
   
    
    public String getMatricula() {
        return matricula;
    }
    public void setMatricula(String matricula) {
        this.matricula = matricula;
    }

    public String getEmpresa() {
        return empresa;
    }
    public void setEmpresa(String empresa) {
        this.empresa = empresa;
    }

    public Set<Semilla> getSemilla() {
        return semilla;
    }
    public void setSemilla(Set<Semilla> semilla) {
        this.semilla = semilla;
    }



    public Camion(String matricula, String empresa, Set<Semilla> semilla) {
        this.matricula = matricula;
        this.empresa = empresa;
        this.semilla = semilla;
    }

    public Camion(){} //constructor vacio
}
