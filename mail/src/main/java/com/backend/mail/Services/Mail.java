package com.backend.mail.Services;

import com.backend.mail.Entity.EmailDetails;

public interface Mail {

    String sendSimpleMail(EmailDetails details);

    String sendMailWithAttachement(EmailDetails details);
}
