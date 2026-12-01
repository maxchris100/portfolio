import { useMemo, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaCheck, FaClipboard, FaLightbulb } from "react-icons/fa";

type FormState = {
  name: string; role: string; stage: string; idea: string; product: string; location: string;
  audience: string; price: string; budget: string; income: string; timeline: string;
  skills: string[]; resources: string[]; challenge: string; evidence: string;
};

const initial: FormState = {
  name: "", role: "", stage: "Belum mulai", idea: "", product: "", location: "", audience: "",
  price: "", budget: "", income: "", timeline: "12 bulan", skills: [], resources: [], challenge: "", evidence: "",
};
const steps = ["Profil", "Konteks", "Ide bisnis", "Kemampuan", "Bekal", "Hasil"];
const skillOptions = ["Riset", "Jualan", "Komunikasi", "Operasional", "Keuangan", "Membuat konten", "Teknologi", "Negosiasi", "Belajar mandiri", "Lainnya"];
const resourceOptions = ["Waktu luang", "Modal awal", "Peralatan", "Tim atau mentor", "Calon pelanggan", "Pengalaman", "Jaringan", "Belum yakin"];

export default function BusinessAnalyzePage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initial);
  const [copied, setCopied] = useState(false);
  const update = (key: keyof FormState, value: string | string[]) => setForm((old) => ({ ...old, [key]: value }));
  const prompt = useMemo(() => {
    const value = (v: string) => v.trim() || "Belum ditentukan; jangan mengarang, nyatakan asumsi yang dipakai.";
    return `Bertindaklah sebagai analis bisnis yang skeptis, objektif, dan berbasis bukti. Bantu saya menilai kelayakan ide bisnis berikut; jangan mengiyakan ide saya hanya untuk menyenangkan saya.\n\nPROFIL & KONTEKS\nNama: ${value(form.name)}. Peran/pengalaman: ${value(form.role)}. Tahap bisnis: ${form.stage}.\nIde bisnis: ${value(form.idea)}. Produk atau layanan: ${value(form.product)}.\nLokasi/pasar: ${value(form.location)}. Target pelanggan: ${value(form.audience)}. Harga yang diperkirakan: ${value(form.price)}.\nModal yang tersedia: ${value(form.budget)}. Target pendapatan bersih bulanan: ${value(form.income)}. Horizon: ${form.timeline}.\nKeterampilan: ${form.skills.join(", ") || "belum diisi"}. Sumber daya: ${form.resources.join(", ") || "belum diisi"}.\nTantangan yang saya khawatirkan: ${value(form.challenge)}. Bukti/validasi yang sudah ada: ${value(form.evidence)}.\n\nCARA ANALISIS\nJika akses web tersedia, lakukan riset pasar terkini. Cantumkan tautan sumber, tanggal publikasi/akses, wilayah dan definisi angka. Utamakan data primer atau sumber tepercaya. Jangan membuat angka atau sumber. Jika data tidak tersedia, katakan demikian dan beri cara mendapatkannya. Pisahkan fakta terverifikasi, estimasi, asumsi, dan opini. Tunjukkan ketidakpastian dan hindari presisi palsu.\n\nHASIL YANG SAYA BUTUHKAN\n1. Ringkasan keputusan: lanjutkan, uji kecil dulu, ubah arah, atau hentikan; sertakan alasan dan tingkat keyakinan.\n2. Pelanggan, masalah, alternatif yang dipakai sekarang, ukuran/indikator pasar yang relevan, tren dan bukti permintaan. Hindari angka TAM/SAM/SOM tanpa metode dan sumber.\n3. Pesaing langsung dan tidak langsung, pembeda yang bisa dibuktikan, serta alasan pelanggan mungkin memilih atau menolak produk ini.\n4. Model pendapatan dan unit economics sederhana: harga, biaya variabel, margin kotor, biaya akuisisi, titik impas. Tandai input yang belum diketahui dan tampilkan rumus, bukan angka rekaan.\n5. Tiga skenario (konservatif, dasar, optimistis) dengan asumsi eksplisit, kebutuhan modal/waktu, dan kondisi yang membuat tiap skenario masuk akal.\n6. Risiko utama: permintaan, persaingan, arus kas, operasional, regulasi, ketergantungan platform/pemasok, dan dampak AI bila relevan. Nilai kemungkinan dan dampaknya, lalu usulkan mitigasi dan tanda peringatan dini.\n7. Tantangan dan kemampuan/sumber daya yang perlu disiapkan, urutkan berdasarkan urgensi; bedakan yang wajib dari yang bisa dipelajari atau dialihdayakan.\n8. Rencana validasi 30 hari dengan eksperimen murah, jumlah calon pelanggan yang perlu diwawancarai bila masuk akal, metrik, ambang sukses/gagal, dan keputusan berikutnya.\n9. Pertanyaan kritis yang masih perlu saya jawab.\n\nGunakan bahasa Indonesia yang jelas, angka Rupiah bila relevan, dan format ringkas dengan tabel bila membantu. Jangan menyajikan analisis ini sebagai kepastian atau nasihat profesional. Mulai dengan menyebutkan keterbatasan data penting.`;
  }, [form]);

  const toggle = (key: "skills" | "resources", item: string) => update(key, form[key].includes(item) ? form[key].filter((x) => x !== item) : [...form[key], item]);
  const copyPrompt = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true); window.setTimeout(() => setCopied(false), 1800);
  };
  const field = (label: string, key: keyof FormState, placeholder: string, type = "text") => (
    <label className="ba-field"><span>{label}</span><input type={type} value={form[key] as string} placeholder={placeholder} onChange={(e) => update(key, e.target.value)} /></label>
  );
  const choiceField = (label: string, key: keyof FormState, options: string[]) => (
    <label className="ba-field"><span>{label}</span><select value={form[key] as string} onChange={(e) => update(key, e.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>
  );

  return <div className="ba-page">
    <div className="ba-shell">
      <header className="ba-brand"><a href="/" className="ba-logo"><span>W</span> Winnersquad</a><span className="ba-session">Business Idea Check</span></header>
      <section className="ba-hero"><div><div className="ba-eyebrow">BUSINESS IDEA CHECK</div><h1>Uji ide. <em>Kenali risikonya.</em></h1><p>Susun konteks bisnismu jadi prompt riset yang membantu melihat pasar, angka, tantangan, dan langkah validasi dengan lebih objektif.</p></div><div className="ba-ticket"><FaLightbulb/><span>IDE<br/>PASS</span></div></section>
      <section className="ba-card">
        <div className="ba-progress" aria-label={`Langkah ${step + 1} dari ${steps.length}`}>{steps.map((_, i) => <span key={i} className={i <= step ? "active" : ""}/>)}</div>
        <div className="ba-step-meta"><span>{steps[step]}</span><span>{step < 5 ? `Langkah ${step + 1}` : "Selesai"}</span></div>
        {step === 0 && <><h2>Mulai dari situasi lu.</h2><p className="ba-lead">Konteks pribadi membantu analisis memberi saran yang realistis.</p><div className="ba-fields">{field("Nama atau panggilan (opsional)", "name", "Misalnya David")}{field("Pengalaman atau peran yang relevan", "role", "Misalnya mengelola toko online")}{choiceField("Tahap bisnis", "stage", ["Belum mulai", "Sedang riset", "Sudah uji coba", "Sudah berjalan", "Ingin mengembangkan"] )}</div></>}
        {step === 1 && <><h2>Ceritakan konteks pasarnya.</h2><p className="ba-lead">Tulis siapa calon pelanggan dan di mana mereka akan membeli.</p><div className="ba-fields">{field("Lokasi atau wilayah target", "location", "Misalnya Bandung, Indonesia")}{field("Target pelanggan", "audience", "Misalnya pemilik kafe kecil")}{field("Bukti atau validasi yang sudah ada", "evidence", "Misalnya 8 wawancara, pre-order, atau belum ada")}</div></>}
        {step === 2 && <><h2>Apa ide yang ingin diuji?</h2><p className="ba-lead">Sebutkan solusi, perkiraan harga, dan hasil yang kamu harapkan.</p><div className="ba-fields">{field("Ide bisnis", "idea", "Misalnya katering sehat berlangganan")}{field("Produk atau layanan", "product", "Apa yang akan pelanggan dapatkan?")}{field("Perkiraan harga", "price", "Misalnya Rp35.000 per porsi")}{field("Target pendapatan bersih per bulan (opsional)", "income", "Misalnya Rp10.000.000", "text")}{choiceField("Kapan ingin mencapai target?", "timeline", ["3 bulan", "6 bulan", "12 bulan", "2 tahun", "3 tahun", "Belum ditentukan"])}</div><div className="ba-divider"/><div className="ba-fields">{field("Modal yang siap digunakan (opsional)", "budget", "Misalnya Rp5.000.000")}{field("Tantangan yang paling dikhawatirkan (opsional)", "challenge", "Misalnya mendapatkan pelanggan pertama")}</div></>}
        {step === 3 && <><h2>Kemampuan apa yang sudah kamu punya?</h2><p className="ba-lead">Pilih semua yang sesuai. Ini membantu memetakan celah kemampuan, bukan memberi nilai pada dirimu.</p><div className="ba-chip-list">{skillOptions.map((item) => <button type="button" key={item} className={`ba-chip ${form.skills.includes(item) ? "selected" : ""}`} onClick={() => toggle("skills", item)}><span className="ba-check">{form.skills.includes(item) && <FaCheck/>}</span>{item}</button>)}</div></>}
        {step === 4 && <><h2>Bekal apa yang sudah tersedia?</h2><p className="ba-lead">Bekal bisa berupa waktu, akses ke calon pelanggan, alat, pengalaman, atau modal.</p><div className="ba-chip-list">{resourceOptions.map((item) => <button type="button" key={item} className={`ba-chip ${form.resources.includes(item) ? "selected" : ""}`} onClick={() => toggle("resources", item)}><span className="ba-check">{form.resources.includes(item) && <FaCheck/>}</span>{item}</button>)}</div><div className="ba-callout">Analisis akan meminta AI menandai data yang belum diketahui dan menyarankan eksperimen untuk mengujinya.</div></>}
        {step === 5 && <><h2>Prompt risetmu siap.</h2><p className="ba-lead">Salin ke ChatGPT atau asisten AI lain. Prompt meminta sumber terkini, asumsi yang jelas, skenario bisnis, risiko, serta rencana validasi.</p><label className="ba-field"><span>Prompt pribadi{form.name.trim() ? ` ${form.name.trim()}` : ""}</span><textarea className="ba-prompt" readOnly value={prompt}/></label><div className="ba-actions ba-result-actions"><button type="button" className="ba-button primary" onClick={copyPrompt}><FaClipboard/>{copied ? "Tersalin" : "Salin prompt"}</button><a className="ba-button secondary" href="https://chatgpt.com/" target="_blank" rel="noreferrer">Buka ChatGPT <FaArrowRight/></a></div><div className="ba-divider"/><div className="ba-result-note"><span>YANG AKAN DIBAHAS</span><h3>Keputusan yang bisa diuji, bukan janji sukses.</h3><p>Riset pasar, pesaing, unit economics, skenario, risiko, tantangan yang perlu disiapkan, dan eksperimen awal dengan metrik keberhasilan.</p><small>Hasil AI tetap bergantung pada kualitas sumber dan data. Verifikasi angka penting sebelum mengambil keputusan.</small></div></>}
        {step < 5 && <><div className="ba-divider"/><div className="ba-actions">{step > 0 ? <button type="button" className="ba-button secondary" onClick={() => setStep(step - 1)}><FaArrowLeft/> Kembali</button> : <span className="ba-privacy">Isian disimpan di perangkatmu selama sesi ini.</span>}<button type="button" className="ba-button primary" onClick={() => setStep(step + 1)}>Lanjut <FaArrowRight/></button></div></>}
        {step === 5 && <div className="ba-actions ba-end"><button type="button" className="ba-button secondary" onClick={() => setStep(4)}><FaArrowLeft/> Kembali</button><button type="button" className="ba-button primary" onClick={() => { setStep(0); setForm(initial); }}>Mulai lagi</button></div>}
      </section>
      <footer className="ba-footer">Winnersquad · Business Idea Check</footer>
    </div>
  </div>;
}
