package com.backend.mail.Controller;


import com.backend.mail.Entity.EmailDetails;
import com.backend.mail.Services.MailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins =
                   "https://portfolio2-o-beta.vercel.app")
public class MailController {

    @Autowired
    private MailService mailService;


    @PostMapping("/send")
    public ResponseEntity<String> sendMail(@RequestBody EmailDetails details) {
        try {
            String response = mailService.sendSimpleMail(details);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError()
                    .body("Failed to send email");
        }

    }

}
