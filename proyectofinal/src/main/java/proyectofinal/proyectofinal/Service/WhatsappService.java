package proyectofinal.proyectofinal.Service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class WhatsappService {

    private final String URL = "https://graph.facebook.com/v18.0/5551442698/messages"; //URL del endpoint de la API de WhatsApp Business
    private final String TOKEN = "Bearer EAAT0WLGtrQgBPLX2f1G5cxash38n7ixOZC6D907pZAGLPb7RqvomZCL9aNz9XeRqyNzGw0u9ZCqFS1zB9UQFWDT1mLG6FyrUddPkGMT5YJG0ZBcvtbbu4okF5bn8aUpLgJqZC64TfOL6lT0hBtd7xoOZAZCBhz2OOgwsTv2fKilqUDIRZAzNXgOuZAlcHGDZA7D5g1yCed5lSRGQxUPGoB86XhZAPJYOXcWAnQWrP9KSd4bavAZDZD"; //Token de autenticación (Bearer Token generado desde Meta)
    private final RestTemplate restTemplate = new RestTemplate(); //cliente HTTP de Spring para hacer peticiones REST

    public void enviarMensaje(String numeroDestino, String mensajeTexto) {
        //encabezados HTTP (tipo de contenido y autorización con token)
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Authorization", TOKEN);

        //cuerpo del mensaje (estructura requerida por la API de WhatsApp)
        Map<String, Object> mensaje = new HashMap<>();
        mensaje.put("messaging_product", "whatsapp"); //indica que el producto usado es WhatsApp
        mensaje.put("to", numeroDestino); //número del destinatario
        mensaje.put("type", "text"); //tipo de mensaje (texto plano)

        //contenido del mensaje dentro del campo "text"
        Map<String, String> text = new HashMap<>();
        text.put("body", mensajeTexto);
        mensaje.put("text", text);

        //combina el cuerpo del mensaje y los encabezados en un sólo HTTP
        HttpEntity<Map<String, Object>> request = new HttpEntity<>(mensaje, headers);
        
        //envía la solicitud POST a la API de WhatsApp
        //si la API responde con error (401, 403, etc), lanzará una excepción HttpClientErrorException
        restTemplate.postForEntity(URL, request, String.class);
    }
}