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
public class Cliente {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_cli")
	private int idCli;

    @Column(name = "nom_cli", length = 50)
    private String nomCli;

    @Column(name = "apell_cli", length = 50)
    private String apellCli;

    @Column(name = "telef_cli")
	private Long telefCli;

    @Column(name = "mail_cli", length = 60)
    private String mailCli;

    @JsonIgnore
    @OneToMany(mappedBy = "cliente")
    private Set<Semilla> semilla = new HashSet<>();



    public int getIdCli() {
        return idCli;
    }
    public void setIdCli(int idCli) {
        this.idCli = idCli;
    }

    public String getNomCli() {
        return nomCli;
    }
    public void setNomCli(String nomCli) {
        this.nomCli = nomCli;
    }

    public String getApellCli() {
        return apellCli;
    }
    public void setApellCli(String apellCli) {
        this.apellCli = apellCli;
    }

    public Long getTelefCli() {
        return telefCli;
    }
    public void setTelefCli(Long telefCli) {
        this.telefCli = telefCli;
    }

    public String getMailCli() {
        return mailCli;
    }
    public void setMailCli(String mailCli) {
        this.mailCli = mailCli;
    }

    public Set<Semilla> getSemilla() {
        return semilla;
    }
    public void setSemilla(Set<Semilla> semilla) {
        this.semilla = semilla;
    }

    

    public Cliente(int idCli, String nomCli, String apellCli, Long telefCli, String mailCli, Set<Semilla> semilla) {
        this.idCli = idCli;
        this.nomCli = nomCli;
        this.apellCli = apellCli;
        this.telefCli = telefCli;
        this.mailCli = mailCli;
        this.semilla = semilla;
    }

    public Cliente(){} //constructor vacio
}
