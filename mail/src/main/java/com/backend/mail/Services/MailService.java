package com.backend.mail.Services;


import com.backend.mail.Entity.EmailDetails;



import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class MailService {

    @Autowired
    private JavaMailSender javaMailSender;


    @Value("${spring.mail.username}")
    private String sender;

    @Value("${app.mail.receiver}")
    private String receiver;


    public String sendSimpleMail(EmailDetails details){
        try{
            SimpleMailMessage mailMessage = new SimpleMailMessage();

            mailMessage.setFrom(sender);
            mailMessage.setTo(receiver);
            mailMessage.setReplyTo(details.getRecipient());
            mailMessage.setSubject(details.getSubject());
            mailMessage.setText(details.getMsgBody());

            javaMailSender.send(mailMessage);



            return "Mail Sent Successfully";

        }catch (Exception e){

                e.printStackTrace();
                throw new RuntimeException("Error while sending mail", e);

        }
    }
}



