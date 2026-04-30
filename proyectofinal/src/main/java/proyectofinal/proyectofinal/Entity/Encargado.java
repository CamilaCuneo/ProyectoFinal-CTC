package proyectofinal.proyectofinal.Entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Encargado {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_encarg")
	private int idEncarg;

    @Column(name = "nom_encarg", length = 50)
    private String nomEncarg;

    @Column(name = "apell_encarg",length = 50)
    private String apellEncarg;

    @Column(name = "ci_encarg")
	private Long ciEncarg;

    @Column(name = "password", length = 100)
    private String password;



    public int getIdEncarg() {
        return idEncarg;
    }
    public void setIdEncarg(int idEncarg) {
        this.idEncarg = idEncarg;
    }

    public String getNomEncarg() {
        return nomEncarg;
    }
    public void setNomEncarg(String nomEncarg) {
        this.nomEncarg = nomEncarg;
    }

    public String getApellEncarg() {
        return apellEncarg;
    }
    public void setApellEncarg(String apellEncarg) {
        this.apellEncarg = apellEncarg;
    }

    public Long getCiEncarg() {
    return ciEncarg;
    }

    public void setCiEncarg(Long ciEncarg) {
    this.ciEncarg = ciEncarg;
    }

    public String getPassword() {
     return password; 
    }
    
    public void setPassword(String password) { 
    this.password = password; 
    }


    
    public Encargado(int idEncarg, String nomEncarg, String apellEncarg, Long ciEncarg, String password) {
        this.idEncarg = idEncarg;
        this.nomEncarg = nomEncarg;
        this.apellEncarg = apellEncarg;
        this.ciEncarg = ciEncarg;
        this.password = password;
    }

    public Encargado(){} //constructor vacio
}
