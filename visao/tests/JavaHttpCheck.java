// Repete as chamadas Java usadas em YoloBridge.js (HTTP sem proxy, JPEG com qualidade, Scanner)
// e confere a resposta do servidor. Uso: java JavaHttpCheck.java http://127.0.0.1:8000
import java.awt.image.BufferedImage; import java.awt.*; import java.io.*; import java.net.*; import java.util.*;
import javax.imageio.*; import javax.imageio.stream.*;

public class JavaHttpCheck {
    static byte[] toJpeg(BufferedImage img) throws Exception {
        BufferedImage rgb = img;
        if (img.getType() != BufferedImage.TYPE_3BYTE_BGR && img.getType() != BufferedImage.TYPE_INT_RGB) {
            rgb = new BufferedImage(img.getWidth(), img.getHeight(), BufferedImage.TYPE_INT_RGB);
            Graphics2D g = rgb.createGraphics(); g.drawImage(img, 0, 0, null); g.dispose();
        }
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        ImageWriter w = ImageIO.getImageWritersByFormatName("jpg").next();
        ImageWriteParam p = w.getDefaultWriteParam();
        p.setCompressionMode(ImageWriteParam.MODE_EXPLICIT); p.setCompressionQuality(0.9f);
        ImageOutputStream ios = ImageIO.createImageOutputStream(baos);
        w.setOutput(ios); w.write(null, new IIOImage(rgb, null, null), p); ios.close(); w.dispose();
        return baos.toByteArray();
    }
    static String[] http(String base, String method, String path, byte[] body, String ct) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(base + path).openConnection(Proxy.NO_PROXY);
        c.setConnectTimeout(3000); c.setReadTimeout(10000); c.setRequestMethod(method);
        if (body != null) { c.setDoOutput(true); c.setRequestProperty("Content-Type", ct); c.setFixedLengthStreamingMode(body.length);
            OutputStream os = c.getOutputStream(); os.write(body); os.flush(); os.close(); }
        int code = c.getResponseCode();
        InputStream st = code >= 400 ? c.getErrorStream() : c.getInputStream();
        Scanner sc = new Scanner(st, "UTF-8").useDelimiter("\\A");
        String s = sc.hasNext() ? sc.next() : ""; st.close();
        return new String[]{String.valueOf(code), s};
    }
    public static void main(String[] a) throws Exception {
        String base = a[0];
        System.out.println("health: " + http(base, "GET", "/health", null, null)[1]);
        for (int type : new int[]{BufferedImage.TYPE_3BYTE_BGR, BufferedImage.TYPE_INT_ARGB}) {
            BufferedImage img = new BufferedImage(1280, 720, type);
            Graphics2D g = img.createGraphics(); g.setColor(new Color(200,200,200)); g.fillRect(0,0,1280,720);
            g.rotate(Math.toRadians(20), 680, 335); g.setColor(new Color(30,30,30)); g.fillRect(620, 310, 120, 50); g.dispose();
            String[] r = http(base, "POST", "/detect?mode=component", toJpeg(img), "image/jpeg");
            System.out.println("type " + type + " -> " + r[0] + " " + r[1].substring(0, Math.min(170, r[1].length())));
        }
        String[] bad = http(base, "POST", "/detect?mode=nope", new byte[]{1}, "image/jpeg");
        System.out.println("bad mode -> " + bad[0] + " " + bad[1]);
        String[] jpg = http(base, "GET", "/last.jpg", null, null);
        System.out.println("last.jpg code " + jpg[0]);
    }
}
