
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

    private final String sender;
    private final String receiver;

    public MailService(
            @Value("${app.resend.api-key}") String apiKey,
            @Value("${app.resend.from}") String sender,
            @Value("${app.resend.receiver}") String receiver
    ) {
        this.sender = sender;
        this.receiver = receiver;

        this.restClient = RestClient.builder()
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

        restClient.post()
                .uri("/emails")
                .contentType(MediaType.APPLICATION_JSON)
                .body(requestBody)
                .retrieve()
                .toBodilessEntity();

        return "Mail Sent Successfully";
    }
}
