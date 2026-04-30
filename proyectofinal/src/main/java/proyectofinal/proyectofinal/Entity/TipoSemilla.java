package proyectofinal.proyectofinal.Entity;

import java.util.HashSet;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class TipoSemilla {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_tipo_Sem")
	private int idTipoSem;

    @Column(name = "nom_tipo_Sem", length = 50)
    private String nomTipoSem;

    @JsonIgnore
    @OneToMany(mappedBy = "tipoSemilla")
    private Set<Semilla> semilla = new HashSet<>();
    
   
    
    public int getIdTipoSem() {
        return idTipoSem;
    }
    public void setIdTipoSem(int idTipoSem) {
        this.idTipoSem = idTipoSem;
    }

    public String getNomTipoSem() {
        return nomTipoSem;
    }
    public void setNomTipoSem(String nomTipoSem) {
        this.nomTipoSem = nomTipoSem;
    }

    public Set<Semilla> getSemilla() {
        return semilla;
    }
    public void setSemilla(Set<Semilla> semilla) {
        this.semilla = semilla;
    }



    public TipoSemilla(int idTipoSem, String nomTipoSem, Set<Semilla> semilla) {
        this.idTipoSem = idTipoSem;
        this.nomTipoSem = nomTipoSem;
        this.semilla = semilla;
    }
    
    public TipoSemilla(){} //constructor vacio
}
