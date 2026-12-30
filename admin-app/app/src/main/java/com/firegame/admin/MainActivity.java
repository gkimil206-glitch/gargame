package com.firegame.admin;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Iterator;

/**
 * FireGame Admin: kirim event, maintenance on/off, dan lihat semua ID akun.
 * Data dibaca & ditulis ke Firebase Realtime Database lewat REST.
 * Pastikan aturan (rules) database mengizinkan path yang dipakai, lihat README.
 */
public class MainActivity extends Activity {

    private static final String DB_URL =
            "https://app-vortex-default-rtdb.asia-southeast1.firebasedatabase.app";
    // PIN sederhana untuk membuka app admin. Ganti sebelum dipakai.
    private static final String ADMIN_PIN = "123456";

    private LinearLayout root;
    private TextView output;
    private EditText inEvent, inMaint;
    private boolean unlocked = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        showLogin();
    }

    /* ---------- layar PIN ---------- */
    private void showLogin() {
        ScrollView sv = new ScrollView(this);
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(48, 120, 48, 48);
        root.setBackgroundColor(Color.parseColor("#10161C"));
        sv.addView(root);

        TextView t = title("FIRE GAME ADMIN");
        root.addView(t);

        EditText pin = new EditText(this);
        pin.setHint("PIN admin");
        pin.setTextColor(Color.WHITE);
        pin.setHintTextColor(Color.GRAY);
        pin.setInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_VARIATION_PASSWORD);
        root.addView(pin);

        Button go = button("Masuk");
        go.setOnClickListener(v -> {
            if (ADMIN_PIN.equals(pin.getText().toString().trim())) {
                unlocked = true;
                showDashboard();
            } else {
                toast("PIN salah");
            }
        });
        root.addView(go);
        setContentView(sv);
    }

    /* ---------- dashboard ---------- */
    private void showDashboard() {
        ScrollView sv = new ScrollView(this);
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(32, 48, 32, 32);
        root.setBackgroundColor(Color.parseColor("#10161C"));
        sv.addView(root);

        root.addView(title("FIRE GAME ADMIN"));

        root.addView(label("Event (teks banner di game)"));
        inEvent = field("contoh: Double XP 2 jam");
        root.addView(inEvent);
        Button sendEvent = button("Kirim Event");
        sendEvent.setOnClickListener(v -> {
            String t = inEvent.getText().toString().trim();
            if (t.isEmpty()) { toast("Tulis teks event dulu"); return; }
            patch("config.json", "{\"event\":" + jsonStr(t) + "}", "Event terkirim");
        });
        root.addView(sendEvent);
        Button clearEvent = button("Hapus Event");
        clearEvent.setOnClickListener(v ->
                patch("config.json", "{\"event\":null}", "Event dihapus"));
        root.addView(clearEvent);

        root.addView(label("Maintenance"));
        inMaint = field("pesan maintenance");
        root.addView(inMaint);
        Button mOn = button("Maintenance ON");
        mOn.setOnClickListener(v -> {
            String m = inMaint.getText().toString().trim();
            if (m.isEmpty()) m = "Server sedang maintenance. Coba lagi nanti.";
            patch("config.json", "{\"maintenance\":true,\"maintMsg\":" + jsonStr(m) + "}",
                    "Maintenance aktif");
        });
        root.addView(mOn);
        Button mOff = button("Maintenance OFF");
        mOff.setOnClickListener(v ->
                patch("config.json", "{\"maintenance\":false}", "Maintenance mati"));
        root.addView(mOff);

        root.addView(label("Akun"));
        Button list = button("Lihat Semua ID Akun");
        list.setOnClickListener(v -> loadUsers());
        root.addView(list);

        output = new TextView(this);
        output.setTextColor(Color.parseColor("#EAF1F5"));
        output.setTextSize(13);
        output.setPadding(0, 24, 0, 0);
        root.addView(output);

        setContentView(sv);
    }

    /* ---------- aksi ke Firebase ---------- */
    private void loadUsers() {
        log("Memuat akun...");
        new Thread(() -> {
            try {
                String body = request("GET", "users.json", null);
                if (body == null || body.equals("null")) {
                    runOnUiThread(() -> log("Belum ada akun."));
                    return;
                }
                JSONObject o = new JSONObject(body);
                StringBuilder sb = new StringBuilder();
                sb.append("Total akun: ").append(o.length()).append("\n\n");
                Iterator<String> keys = o.keys();
                while (keys.hasNext()) {
                    String id = keys.next();
                    JSONObject u = o.optJSONObject(id);
                    String name = u == null ? "-" : u.optString("name", "-");
                    sb.append(id).append("  |  ").append(name).append("\n");
                }
                String result = sb.toString();
                runOnUiThread(() -> log(result));
            } catch (Exception e) {
                runOnUiThread(() -> log("Gagal: " + e.getMessage()));
            }
        }).start();
    }

    private void patch(String path, String json, String okMsg) {
        new Thread(() -> {
            try {
                request("PATCH", path, json);
                runOnUiThread(() -> { toast(okMsg); log(okMsg + " (" + java.time.LocalTime.now() + ")"); });
            } catch (Exception e) {
                runOnUiThread(() -> log("Gagal: " + e.getMessage()));
            }
        }).start();
    }

    private String request(String method, String path, String json) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(DB_URL + "/" + path).openConnection();
        c.setRequestMethod(method);
        c.setConnectTimeout(10000);
        c.setReadTimeout(15000);
        if (json != null) {
            c.setDoOutput(true);
            c.setRequestProperty("Content-Type", "application/json; charset=utf-8");
            try (OutputStream os = c.getOutputStream()) {
                os.write(json.getBytes("UTF-8"));
            }
        }
        int code = c.getResponseCode();
        InputStream is = code >= 400 ? c.getErrorStream() : c.getInputStream();
        StringBuilder sb = new StringBuilder();
        if (is != null) {
            byte[] buf = new byte[4096];
            int n;
            while ((n = is.read(buf)) > 0) sb.append(new String(buf, 0, n, "UTF-8"));
            is.close();
        }
        if (code >= 400) throw new Exception("HTTP " + code + " " + sb);
        c.disconnect();
        return sb.toString();
    }

    /* ---------- util UI ---------- */
    private String jsonStr(String s) {
        return "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"") + "\"";
    }
    private void log(String s) { if (output != null) output.setText(s); }
    private void toast(String s) { Toast.makeText(this, s, Toast.LENGTH_SHORT).show(); }
    private TextView title(String s) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextColor(Color.parseColor("#FF7A1A"));
        t.setTextSize(24);
        t.setGravity(Gravity.CENTER);
        t.setPadding(0, 0, 0, 24);
        return t;
    }
    private TextView label(String s) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextColor(Color.parseColor("#8FA3B3"));
        t.setPadding(0, 28, 0, 8);
        return t;
    }
    private EditText field(String hint) {
        EditText e = new EditText(this);
        e.setHint(hint);
        e.setTextColor(Color.WHITE);
        e.setHintTextColor(Color.GRAY);
        return e;
    }
    private Button button(String s) {
        Button b = new Button(this);
        b.setText(s);
        return b;
    }
}
