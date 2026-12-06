
package com.backend.mail.Services;

import com.backend.mail.Entity.EmailDetails;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class MailService {

    private final RestClient restClient;

    @Value("${app.resend.from}")
    private String sender;

    @Value("${app.resend.receiver}")
    private String receiver;

    public MailService(
            RestClient.Builder builder,
            @Value("${app.resend.api-key}") String apiKey
    ) {
        this.restClient = builder
                .baseUrl("https://api.resend.com")
                .defaultHeader("Authorization", "Bearer " + apiKey)
                .defaultHeader(
                        "Content-Type",
                        MediaType.APPLICATION_JSON_VALUE
                )
                .build();
    }

    public String sendSimpleMail(EmailDetails details) {

        Map<String, Object> requestBody = Map.of(
                "from", sender,
                "to", List.of(receiver),
                "reply_to", details.getRecipient(),
                "subject", details.getSubject(),
                "text", details.getMsgBody()
        );

        Map response = restClient.post()
                .uri("/emails")
                .contentType(MediaType.APPLICATION_JSON)
                .body(requestBody)
                .retrieve()
                .body(Map.class);

        return "Mail Sent Successfully";
    }
}
