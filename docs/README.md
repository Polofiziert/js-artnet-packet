---
title: README.md
group: Documents
category: Guides
children:
    - ./core/ArtnetPacket.md
    - ./socket/ArtnetSocket.md
---


# js-artnet-packet

Test Lorem

Test Impsum

<iframe width="100%" height="1106"
srcdoc='
    <!doctype html>
    <html lang="de">
        <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
            <title>Art-Net 4 Port-Address</title>
            <style>
                :root {
                    --bg: #fafaf8;
                    --card: #fff;
                    --text: #1c1c1a;
                    --mute: #6b6b66;
                    --line: #dcdcd5;
                    --net: #2563eb;
                    --sub: #d97706;
                    --uni: #059669;
                    --err: #dc2626;
                    box-sizing: border-box;
                    padding-top: env(safe-area-inset-top, 0px);
                    padding-bottom: env(safe-area-inset-bottom, 0px);
                }
                @media (prefers-color-scheme: dark) {
                    :root:not([data-theme="light"]) {
                        --bg: #141413;
                        --card: #1e1e1c;
                        --text: #ecece8;
                        --mute: #9a9a92;
                        --line: #38382f;
                        --net: #60a5fa;
                        --sub: #fbbf24;
                        --uni: #34d399;
                        --err: #f87171;
                    }
                }
                :root[data-theme="dark"] {
                    --bg: #141413;
                    --card: #1e1e1c;
                    --text: #ecece8;
                    --mute: #9a9a92;
                    --line: #38382f;
                    --net: #60a5fa;
                    --sub: #fbbf24;
                    --uni: #34d399;
                    --err: #f87171;
                }
                * {
                    box-sizing: border-box;
                }
                html,
                body {
                    margin: 0;
                }
                body {
                    background: var(--bg);
                    color: var(--text);
                    font:
                        16px/1.55 system-ui,
                        -apple-system,
                        "Segoe UI",
                        sans-serif;
                    padding: 20px 16px 40px;
                }
                main {
                    max-width: 720px;
                    margin: 0 auto;
                }
                h1 {
                    font-size: 1.5rem;
                    margin: 0 0 4px;
                }
                h2 {
                    font-size: 1.05rem;
                    margin: 0 0 10px;
                }
                p {
                    margin: 0 0 10px;
                }
                .sub {
                    color: var(--mute);
                    margin-bottom: 20px;
                }
                .card {
                    background: var(--card);
                    border: 1px solid var(--line);
                    border-radius: 12px;
                    padding: 16px;
                    margin-bottom: 16px;
                }
                .bits {
                    display: flex;
                    gap: 3px;
                    overflow-x: auto;
                    padding-bottom: 4px;
                }
                .bit {
                    flex: 1 0 34px;
                    text-align: center;
                    border-radius: 6px;
                    padding: 4px 0;
                    border: 1.5px solid var(--line);
                }
                .bit small {
                    display: block;
                    font-size: 0.65rem;
                    color: var(--mute);
                }
                .bit b {
                    font:
                        600 1.1rem ui-monospace,
                        Menlo,
                        Consolas,
                        monospace;
                }
                .bit.n {
                    border-color: var(--net);
                }
                .bit.s {
                    border-color: var(--sub);
                }
                .bit.u {
                    border-color: var(--uni);
                }
                .bit.n b {
                    color: var(--net);
                }
                .bit.s b {
                    color: var(--sub);
                }
                .bit.u b {
                    color: var(--uni);
                }
                .bit.z {
                    opacity: 0.5;
                }
                .legend {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 14px;
                    margin-top: 10px;
                    font-size: 0.9rem;
                }
                .dot {
                    display: inline-block;
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    margin-right: 6px;
                }
                .grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
                    gap: 12px;
                }
                label {
                    display: block;
                    font-size: 0.85rem;
                    color: var(--mute);
                    margin-bottom: 3px;
                }
                input {
                    width: 100%;
                    font: inherit;
                    font-size: 1.1rem;
                    padding: 8px 10px;
                    border-radius: 8px;
                    border: 1.5px solid var(--line);
                    background: var(--bg);
                    color: var(--text);
                }
                input:focus {
                    outline: 2px solid var(--text);
                    outline-offset: 1px;
                }
                input.bad {
                    border-color: var(--err);
                }
                .n-l {
                    color: var(--net);
                }
                .s-l {
                    color: var(--sub);
                }
                .u-l {
                    color: var(--uni);
                }
                .pa {
                    margin-top: 14px;
                }
                .meta {
                    margin-top: 10px;
                    font:
                        0.9rem ui-monospace,
                        Menlo,
                        Consolas,
                        monospace;
                    color: var(--mute);
                    overflow-wrap: anywhere;
                }
                .err {
                    color: var(--err);
                    min-height: 1.3em;
                    font-size: 0.85rem;
                    margin-top: 8px;
                }
                code {
                    font:
                        0.9em ui-monospace,
                        Menlo,
                        Consolas,
                        monospace;
                    background: var(--bg);
                    border: 1px solid var(--line);
                    border-radius: 4px;
                    padding: 1px 5px;
                }
                table {
                    border-collapse: collapse;
                    width: 100%;
                    font-size: 0.9rem;
                }
                th,
                td {
                    text-align: left;
                    padding: 6px 8px;
                    border-bottom: 1px solid var(--line);
                }
                th {
                    color: var(--mute);
                    font-weight: 500;
                }
                .wrap {
                    overflow-x: auto;
                }
            </style>
        </head>
        <body>
            <main>
                <h1>Art-Net 4 Port-Address</h1>
                <p class="sub">
                    Aufbau erklärt und Konverter zwischen Net / Sub-Net / Universe und der 15-Bit
                    Port-Address.
                </p>
                <section class="card">
                    <h2>Aufbau</h2>
                    <p>
                        Die Port-Address ist eine <b>15-Bit-Zahl</b> (0 – 32767). Sie setzt sich aus
                        drei Feldern zusammen. Bit 15 ist immer 0.
                    </p>
                    <div class="bits" id="bits"></div>
                    <div class="legend">
                        <span
                            ><span class="dot" style="background: var(--net)"></span><b>Net</b> · Bit
                            14–8 · 7 Bit · 0–127</span
                        >
                        <span
                            ><span class="dot" style="background: var(--sub)"></span><b>Sub-Net</b> ·
                            Bit 7–4 · 4 Bit · 0–15</span
                        >
                        <span
                            ><span class="dot" style="background: var(--uni)"></span><b>Universe</b> ·
                            Bit 3–0 · 4 Bit · 0–15</span
                        >
                        <span
                            ><span
                                class="dot"
                                style="background: linear-gradient(90deg, var(--sub), var(--uni))"
                            ></span
                            ><b>SubUni</b> · Bit 7–0 · Sub-Net + Universe · 0–255</span
                        >
                    </div>
                    <div class="wrap" style="margin-top: 14px">
                        <table>
                            <tr>
                                <th>Richtung</th>
                                <th>Formel</th>
                            </tr>
                            <tr>
                                <td>Net, Sub-Net, Universe → Port-Address</td>
                                <td><code>(Net &lt;&lt; 8) | (Sub-Net &lt;&lt; 4) | Universe</code></td>
                            </tr>
                            <tr>
                                <td>Port-Address → Net</td>
                                <td><code>(PA &gt;&gt; 8) &amp; 0x7F</code></td>
                            </tr>
                            <tr>
                                <td>Port-Address → Sub-Net</td>
                                <td><code>(PA &gt;&gt; 4) &amp; 0x0F</code></td>
                            </tr>
                            <tr>
                                <td>Port-Address → Universe</td>
                                <td><code>PA &amp; 0x0F</code></td>
                            </tr>
                            <tr>
                                <td>Sub-Net, Universe → SubUni</td>
                                <td><code>(Sub-Net &lt;&lt; 4) | Universe</code></td>
                            </tr>
                            <tr>
                                <td>Net, SubUni → Port-Address</td>
                                <td><code>(Net &lt;&lt; 8) | SubUni</code></td>
                            </tr>
                            <tr>
                                <td>Port-Address → SubUni</td>
                                <td><code>PA &amp; 0xFF</code></td>
                            </tr>
                            <tr>
                                <td>SubUni → Sub-Net / Universe</td>
                                <td><code>SubUni &gt;&gt; 4</code> / <code>SubUni &amp; 0x0F</code></td>
                            </tr>
                        </table>
                    </div>
                    <p style="margin-top: 12px; color: var(--mute); font-size: 0.9rem">
                        Sub-Net und Universe zusammen bilden das untere Byte, genannt
                        <b>SubUni</b> (0–255). Im ArtDMX-Paket werden genau zwei Felder übertragen:
                        <b>SubUni</b> (niederwertiges Byte) und <b>Net</b> (höherwertiges Byte, 7 Bit).
                        In ArtPoll/ArtPollReply stehen Sub-Net und Universe dagegen getrennt (SubSwitch,
                        SwIn/SwOut). Insgesamt ergeben sich 128 × 256 = 32768 Universes. Manche Geräte
                        und Software zählen Universes ab 1 statt ab 0, dann ist der angezeigte Wert um 1
                        höher als die Port-Address.
                    </p>
                </section>
                <section class="card">
                    <h2>Konverter</h2>
                    <div class="grid">
                        <div>
                            <label class="n-l" for="net">Net (0–127)</label
                            ><input
                                id="net"
                                type="number"
                                inputmode="numeric"
                                min="0"
                                max="127"
                                value="0"
                            />
                        </div>
                        <div>
                            <label class="s-l" for="sub">Sub-Net (0–15)</label
                            ><input
                                id="sub"
                                type="number"
                                inputmode="numeric"
                                min="0"
                                max="15"
                                value="0"
                            />
                        </div>
                        <div>
                            <label class="u-l" for="uni">Universe (0–15)</label
                            ><input
                                id="uni"
                                type="number"
                                inputmode="numeric"
                                min="0"
                                max="15"
                                value="0"
                            />
                        </div>
                        <div>
                            <label for="subuni">SubUni (0–255)</label
                            ><input
                                id="subuni"
                                type="number"
                                inputmode="numeric"
                                min="0"
                                max="255"
                                value="0"
                            />
                        </div>
                    </div>
                    <div class="pa">
                        <label for="pa">Port-Address (0–32767)</label>
                        <input
                            id="pa"
                            type="number"
                            inputmode="numeric"
                            min="0"
                            max="32767"
                            value="0"
                        />
                    </div>
                    <div class="err" id="err"></div>
                    <div class="meta" id="meta"></div>
                </section>
            </main>
            <script>
                (function () {
                    var $ = function (i) {
                        return document.getElementById(i);
                    };
                    var net = $("net"),
                        sub = $("sub"),
                        uni = $("uni"),
                        subuni = $("subuni"),
                        pa = $("pa"),
                        err = $("err"),
                        meta = $("meta"),
                        bitsEl = $("bits");
                    function parse(el, max) {
                        var s = el.value.trim();
                        if (s === "") return null;
                        var v = Number(s);
                        if (!Number.isInteger(v) || v < 0 || v > max) return NaN;
                        return v;
                    }
                    function drawBits(v) {
                        var h = "";
                        for (var i = 15; i >= 0; i--) {
                            var c = i === 15 ? "z" : i >= 8 ? "n" : i >= 4 ? "s" : "u";
                            h +=
                                '<div class="bit ' +
                                c +
                                '"><small>' +
                                i +
                                "</small><b>" +
                                ((v >> i) & 1) +
                                "</b></div>";
                        }
                        bitsEl.innerHTML = h;
                    }
                    function showMeta(v) {
                        var hex = "0x" + v.toString(16).toUpperCase().padStart(4, "0");
                        var bin = v.toString(2).padStart(15, "0");
                        meta.textContent =
                            "Hex " +
                            hex +
                            " · Binär " +
                            bin.slice(0, 7) +
                            " " +
                            bin.slice(7, 11) +
                            " " +
                            bin.slice(11) +
                            " · SubUni " +
                            (v & 255) +
                            " · Net " +
                            (v >> 8);
                        drawBits(v);
                    }
                    function setBad(el, bad) {
                        el.classList.toggle("bad", bad);
                    }
                    function fromParts() {
                        var n = parse(net, 127),
                            s = parse(sub, 15),
                            u = parse(uni, 15);
                        [
                            [net, n],
                            [sub, s],
                            [uni, u],
                        ].forEach(function (p) {
                            setBad(p[0], Number.isNaN(p[1]));
                        });
                        setBad(pa, false);
                        setBad(subuni, false);
                        if (
                            [n, s, u].some(function (x) {
                                return x === null || Number.isNaN(x);
                            })
                        ) {
                            err.textContent =
                                "Bitte gültige Werte eingeben: Net 0–127, Sub-Net 0–15, Universe 0–15.";
                            return;
                        }
                        err.textContent = "";
                        var v = (n << 8) | (s << 4) | u;
                        pa.value = v;
                        subuni.value = v & 255;
                        showMeta(v);
                    }
                    function fromPA() {
                        var v = parse(pa, 32767);
                        setBad(net, false);
                        setBad(sub, false);
                        setBad(uni, false);
                        setBad(subuni, false);
                        setBad(pa, v === null || Number.isNaN(v));
                        if (v === null || Number.isNaN(v)) {
                            err.textContent = "Bitte eine ganze Zahl von 0 bis 32767 eingeben.";
                            return;
                        }
                        err.textContent = "";
                        net.value = (v >> 8) & 0x7f;
                        sub.value = (v >> 4) & 0x0f;
                        uni.value = v & 0x0f;
                        subuni.value = v & 0xff;
                        showMeta(v);
                    }
                    function fromSubUni() {
                        var n = parse(net, 127),
                            su = parse(subuni, 255);
                        setBad(net, Number.isNaN(n));
                        setBad(subuni, Number.isNaN(su));
                        setBad(sub, false);
                        setBad(uni, false);
                        setBad(pa, false);
                        if (
                            [n, su].some(function (x) {
                                return x === null || Number.isNaN(x);
                            })
                        ) {
                            err.textContent = "Bitte gültige Werte eingeben: Net 0–127, SubUni 0–255.";
                            return;
                        }
                        err.textContent = "";
                        sub.value = su >> 4;
                        uni.value = su & 0x0f;
                        var v = (n << 8) | su;
                        pa.value = v;
                        showMeta(v);
                    }
                    [net, sub, uni].forEach(function (e) {
                        e.addEventListener("input", fromParts);
                    });
                    subuni.addEventListener("input", fromSubUni);
                    pa.addEventListener("input", fromPA);
                    fromPA();
                })();
            </script>
        </body>
    </html>
'>
</iframe>
