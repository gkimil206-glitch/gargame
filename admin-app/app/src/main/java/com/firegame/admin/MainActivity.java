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
import java.io.PrintWriter;
import java.io.StringWriter;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;

/**
 * FireGame Admin: kirim event, maintenance on/off, dan lihat semua ID akun.
 * Data dibaca & ditulis ke Firebase Realtime Database lewat REST.
 * Catatan: kode ini sengaja tanpa lambda supaya kompatibel dengan semua build.
 */
public class MainActivity extends Activity {

    private static final String DB_URL =
            "https://app-vortex-default-rtdb.asia-southeast1.firebasedatabase.app";
    // PIN sederhana untuk membuka app admin. Ganti sebelum dipakai.
    private static final String ADMIN_PIN = "123456";

    private LinearLayout root;
    private TextView output;
    private EditText inEvent, inMaint;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            showLogin();
        } catch (Throwable e) {
            showError(e);
        }
    }

    /* tampilkan error di layar supaya penyebab crash bisa dilihat */
    private void showError(Throwable e) {
        ScrollView sv = new ScrollView(this);
        TextView t = new TextView(this);
        t.setTextColor(Color.parseColor("#FF4A4A"));
        t.setTextSize(13);
        t.setPadding(32, 64, 32, 32);
        t.setBackgroundColor(Color.parseColor("#10161C"));
        StringWriter sw = new StringWriter();
        e.printStackTrace(new PrintWriter(sw));
        t.setText("ERROR:\n" + sw.toString());
        sv.addView(t);
        setContentView(sv);
    }

    /* ---------- layar PIN ---------- */
    private void showLogin() {
        ScrollView sv = new ScrollView(this);
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(48, 120, 48, 48);
        root.setBackgroundColor(Color.parseColor("#10161C"));
        sv.addView(root);

        root.addView(title("FIRE GAME ADMIN"));

        final EditText pin = field("PIN admin");
        pin.setInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_VARIATION_PASSWORD);
        root.addView(pin);

        Button go = button("Masuk");
        go.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (ADMIN_PIN.equals(pin.getText().toString().trim())) {
                    showDashboard();
                } else {
                    toast("PIN salah");
                }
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
        sendEvent.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                String t = inEvent.getText().toString().trim();
                if (t.length() == 0) { toast("Tulis teks event dulu"); return; }
                patch("config.json", "{\"event\":" + jsonStr(t) + "}", "Event terkirim");
            }
        });
        root.addView(sendEvent);

        Button clearEvent = button("Hapus Event");
        clearEvent.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                patch("config.json", "{\"event\":null}", "Event dihapus");
            }
        });
        root.addView(clearEvent);

        root.addView(label("Maintenance"));
        inMaint = field("pesan maintenance");
        root.addView(inMaint);

        Button mOn = button("Maintenance ON");
        mOn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                String m = inMaint.getText().toString().trim();
                if (m.length() == 0) m = "Server sedang maintenance. Coba lagi nanti.";
                patch("config.json", "{\"maintenance\":true,\"maintMsg\":" + jsonStr(m) + "}",
                        "Maintenance aktif");
            }
        });
        root.addView(mOn);

        Button mOff = button("Maintenance OFF");
        mOff.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                patch("config.json", "{\"maintenance\":false}", "Maintenance mati");
            }
        });
        root.addView(mOff);

        root.addView(label("Akun"));
        Button list = button("Lihat ID Akun FireGame");
        list.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                loadUsers();
            }
        });
        root.addView(list);

        root.addView(label("Set Admin"));
        final EditText inId = field("ID akun, contoh gar16e72tdv");
        root.addView(inId);

        Button mkAdmin = button("Jadikan Admin");
        mkAdmin.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                setRole(inId.getText().toString().trim(), "admin");
            }
        });
        root.addView(mkAdmin);

        Button rmAdmin = button("Cabut Admin (jadi User)");
        rmAdmin.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                setRole(inId.getText().toString().trim(), "user");
            }
        });
        root.addView(rmAdmin);

        output = new TextView(this);
        output.setTextColor(Color.parseColor("#EAF1F5"));
        output.setTextSize(13);
        output.setPadding(0, 24, 0, 0);
        root.addView(output);

        setContentView(sv);
    }

    /* ---------- aksi ke Firebase ---------- */
    /* hanya ID format FireGame: gar + 8 karakter a-z/0-9 */
    private static boolean isFireGameId(String id) {
        return id.matches("gar[a-z0-9]{8}");
    }

    private void loadUsers() {
        log("Memuat akun...");
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    String body = request("GET", "users.json", null);
                    if (body == null || body.equals("null")) {
                        postLog("Belum ada akun FireGame.");
                        return;
                    }
                    JSONObject o = new JSONObject(body);
                    StringBuilder list = new StringBuilder();
                    int total = 0;
                    Iterator<String> keys = o.keys();
                    while (keys.hasNext()) {
                        String id = keys.next();
                        if (!isFireGameId(id)) continue;
                        JSONObject u = o.optJSONObject(id);
                        String name = u == null ? "-" : u.optString("name", "-");
                        String role = u == null ? "user" : u.optString("role", "user");
                        list.append(id).append("  |  ").append(name);
                        if (role.equals("admin")) list.append("  [ADMIN]");
                        list.append("\n");
                        total++;
                    }
                    if (total == 0) {
                        postLog("Belum ada akun FireGame.");
                    } else {
                        postLog("Total akun FireGame: " + total + "\n\n" + list.toString());
                    }
                } catch (Exception e) {
                    postLog("Gagal: " + e.getMessage());
                }
            }
        }).start();
    }

    /* ubah role akun: "admin" atau "user" */
    private void setRole(final String id, final String role) {
        if (!isFireGameId(id)) {
            toast("ID harus format gar + 8 karakter");
            return;
        }
        log("Memproses " + id + "...");
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    String cur = request("GET", "users/" + id + ".json", null);
                    if (cur == null || cur.equals("null")) {
                        postLog("ID tidak ditemukan: " + id);
                        return;
                    }
                    request("PATCH", "users/" + id + ".json",
                            "{\"role\":\"" + role + "\"}");
                    postLog((role.equals("admin") ? "Sekarang ADMIN: " : "Sekarang USER: ") + id);
                } catch (Exception e) {
                    postLog("Gagal: " + e.getMessage());
                }
            }
        }).start();
    }

    private void patch(final String path, final String json, final String okMsg) {
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    request("PATCH", path, json);
                    final String time = new SimpleDateFormat("HH:mm:ss").format(new Date());
                    runOnUiThread(new Runnable() {
                        @Override
                        public void run() {
                            toast(okMsg);
                            log(okMsg + " (" + time + ")");
                        }
                    });
                } catch (Exception e) {
                    postLog("Gagal: " + e.getMessage());
                }
            }
        }).start();
    }

    private String request(String method, String path, String json) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(DB_URL + "/" + path).openConnection();
        try {
            c.setRequestMethod(method);
            c.setConnectTimeout(10000);
            c.setReadTimeout(15000);
            if (json != null) {
                c.setDoOutput(true);
                c.setRequestProperty("Content-Type", "application/json; charset=utf-8");
                OutputStream os = c.getOutputStream();
                try {
                    os.write(json.getBytes("UTF-8"));
                } finally {
                    os.close();
                }
            }
            int code = c.getResponseCode();
            InputStream is = code >= 400 ? c.getErrorStream() : c.getInputStream();
            StringBuilder sb = new StringBuilder();
            if (is != null) {
                try {
                    byte[] buf = new byte[4096];
                    int n;
                    while ((n = is.read(buf)) > 0) sb.append(new String(buf, 0, n, "UTF-8"));
                } finally {
                    is.close();
                }
            }
            if (code >= 400) throw new Exception("HTTP " + code + " " + sb);
            return sb.toString();
        } finally {
            c.disconnect();
        }
    }

    /* ---------- util UI ---------- */
    private void postLog(final String s) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                log(s);
            }
        });
    }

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
