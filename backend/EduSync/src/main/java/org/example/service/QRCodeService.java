package org.example.service;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.qrcode.QRCodeWriter;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

@Service
public class QRCodeService {

    public String generateQRCode(String email, String classroom) {
        try {
            String data = email + "-" + classroom; // Encode email & classroom in the QR code

            Map<EncodeHintType, Object> hints = new HashMap<>();
            hints.put(EncodeHintType.CHARACTER_SET, "UTF-8");

            QRCodeWriter qrCodeWriter = new QRCodeWriter();
            com.google.zxing.common.BitMatrix bitMatrix = qrCodeWriter.encode(data, BarcodeFormat.QR_CODE, 200, 200, hints);

            // Convert the BitMatrix to an image (base64 encoded for front-end use)
            String qrCodeBase64 = encodeQRCodeToBase64(bitMatrix);

            return qrCodeBase64; // Send this to the frontend to display the QR code
        } catch (Exception e) {
            throw new RuntimeException("Error generating QR code", e);
        }
    }

    private String encodeQRCodeToBase64(com.google.zxing.common.BitMatrix bitMatrix) throws IOException {
        // Convert the BitMatrix to BufferedImage
        BufferedImage bufferedImage = new BufferedImage(bitMatrix.getWidth(), bitMatrix.getHeight(), BufferedImage.TYPE_INT_RGB);
        for (int i = 0; i < bitMatrix.getWidth(); i++) {
            for (int j = 0; j < bitMatrix.getHeight(); j++) {
                bufferedImage.setRGB(i, j, (bitMatrix.get(i, j) ? 0x000000 : 0xFFFFFF)); // Black or white pixel
            }
        }

        // Convert BufferedImage to byte array
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        ImageIO.write(bufferedImage, "PNG", byteArrayOutputStream);

        // Encode byte array to Base64
        byte[] imageBytes = byteArrayOutputStream.toByteArray();
        return "data:image/png;base64," + Base64.getEncoder().encodeToString(imageBytes); // Return base64 string
    }
}
