package org.example.controller;

import org.example.service.QRCodeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/qr")
@CrossOrigin(origins = "*")
public class QRCodeController {

    @Autowired
    private QRCodeService qrCodeService;

    @GetMapping("/generate")
    public String generateQRCode(@RequestParam String email, @RequestParam String classroom) {
        return qrCodeService.generateQRCode(email, classroom);
    }
}
