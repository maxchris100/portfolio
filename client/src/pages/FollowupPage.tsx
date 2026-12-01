import { useState } from "react";
import { FaCopy, FaCheck, FaRegCommentDots } from "react-icons/fa";

type Category = "all" | "new" | "existing";
type Template = { id: string; group: Exclude<Category, "all">; title: string; intent: string; idText: string; enText: string };

const templates: Template[] = [
  { id: "intro", group: "new", title: "Kenalan pertama", intent: "Pembuka yang hangat", idText: "Halo [Nama], salam kenal! Saya [Nama Anda] dari [Perusahaan]. Saya sempat melihat [konteks/proyek] dan tertarik dengan apa yang sedang Anda bangun. Saat ini apakah Anda sedang terbuka untuk ngobrol singkat tentang [topik/solusi]?", enText: "Hi [Name], lovely to connect! I’m [Your Name] from [Company]. I came across [context/project] and was interested in what you’re building. Would you be open to a quick chat about [topic/solution]?" },
  { id: "value", group: "new", title: "Mulai dari insight", intent: "Buka percakapan tanpa hard selling", idText: "Hai [Nama], saya melihat [hal spesifik tentang bisnis mereka]. Biasanya, tim di tahap ini sedang mencari cara untuk [tantangan/relevansi]. Apakah ini juga jadi fokus tim Anda belakangan ini?", enText: "Hi [Name], I noticed [specific detail about their business]. Teams at this stage are often looking for ways to [relevant challenge]. Has that been a focus for your team lately?" },
  { id: "referral", group: "new", title: "Dari referensi", intent: "Perkenalan lewat koneksi", idText: "Halo [Nama], [Nama Referensi] menyarankan saya menghubungi Anda karena [alasan]. Saya membantu tim seperti [jenis tim] dalam [hasil yang relevan]. Kalau berkenan, saya ingin bertukar pikiran sebentar dan mendengar prioritas Anda saat ini.", enText: "Hi [Name], [Referrer] suggested I reach out because [reason]. I help teams like [team type] with [relevant outcome]. If you’re open to it, I’d love to compare notes and hear what your priorities are right now." },
  { id: "recap", group: "existing", title: "Lanjutan obrolan", intent: "Menghidupkan kembali percakapan", idText: "Hai [Nama], senang bisa ngobrol kemarin tentang [topik]. Saya kepikiran soal [poin spesifik] yang Anda ceritakan. Apakah masih jadi prioritas? Saya bisa kirim beberapa ide yang mungkin relevan.", enText: "Hi [Name], it was great speaking with you about [topic]. I’ve been thinking about [specific point] you mentioned. Is that still a priority? I’d be happy to share a few ideas that may be useful." },
  { id: "proposal", group: "existing", title: "Cek proposal", intent: "Follow-up setelah kirim proposal", idText: "Halo [Nama], saya ingin memastikan proposal tentang [topik] sudah sampai. Bagian [bagian spesifik] mungkin paling relevan dengan target [tujuan]. Ada pertanyaan atau hal yang ingin disesuaikan sebelum kita bahas langkah berikutnya?", enText: "Hi [Name], just checking that the proposal on [topic] came through. The [specific section] may be most relevant to your goal of [goal]. Do you have any questions or anything you’d like adjusted before we discuss next steps?" },
  { id: "quiet", group: "existing", title: "Setelah belum ada kabar", intent: "Follow-up sopan, tanpa menekan", idText: "Hai [Nama], saya tahu jadwal bisa padat, jadi saya ingin follow-up singkat soal [topik]. Apakah ini masih relevan untuk dibahas sekarang, atau lebih baik saya menghubungi Anda lagi di waktu lain?", enText: "Hi [Name], I know things get busy, so I wanted to briefly follow up on [topic]. Is this still relevant to discuss now, or would another time be better for me to reconnect?" },
  { id: "checkin", group: "existing", title: "Menjaga hubungan", intent: "Check-in tanpa langsung menjual", idText: "Hai [Nama], apa kabar? Saya teringat obrolan kita soal [topik] dan penasaran bagaimana perkembangannya. Ada perubahan atau tantangan baru sejak terakhir kita bicara?", enText: "Hi [Name], how have you been? I was thinking about our conversation on [topic] and wondered how things have been progressing. Any new developments or challenges since we last spoke?" },
  { id: "close", group: "existing", title: "Tutup dengan elegan", intent: "Memberi ruang dan menjaga relasi", idText: "Halo [Nama], sepertinya mungkin belum waktu yang tepat untuk membahas [topik], dan tidak apa-apa. Saya akan menutup follow-up ini dulu. Kalau prioritasnya berubah, saya akan senang melanjutkan obrolan kapan pun.", enText: "Hi [Name], it seems this may not be the right time to discuss [topic], and that’s completely okay. I’ll close the loop for now. If your priorities change, I’d be glad to pick up the conversation whenever it suits you." },
];

export default function FollowupPage() {
  const [language, setLanguage] = useState<"id" | "en">("id");
  const [category, setCategory] = useState<Category>("all");
  const [toast, setToast] = useState("");
  const shown = category === "all" ? templates : templates.filter((item) => item.group === category);

  async function copy(text: string) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else {
        const input = document.createElement("textarea");
        input.value = text;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        input.remove();
        if (!ok) throw new Error("Copy failed");
      }
      setToast(language === "id" ? "Template berhasil disalin" : "Template copied to clipboard");
    } catch {
      setToast(language === "id" ? "Gagal menyalin. Coba pilih teksnya." : "Could not copy. Please select the text.");
    }
    window.setTimeout(() => setToast(""), 2600);
  }

  return <div className="fu-page">
    <div className="fu-shell">
      <header className="fu-top"><a className="fu-brand" href="/">CM <span>Christian Maximillian</span></a><div className="fu-lang" aria-label="Pilih bahasa">
        <button className={language === "id" ? "active" : ""} onClick={() => setLanguage("id")}>ID</button><button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
      </div></header>
      <section className="fu-hero"><div className="fu-eyebrow">CONVERSATION STARTERS · FOLLOW-UP</div><h1>{language === "id" ? <>Mulai obrolan.<br/><em>Buka peluang.</em></> : <>Start a conversation.<br/><em>Open opportunity.</em></>}</h1><p>{language === "id" ? "Template pesan yang natural untuk membangun koneksi dan menjaga percakapan tetap berjalan." : "Natural message templates to build connections and keep meaningful conversations going."}</p><div className="fu-hero-mark"><FaRegCommentDots/><span>LET’S<br/>TALK</span></div></section>
      <section className="fu-content"><div className="fu-heading"><div><span className="fu-kicker">{language === "id" ? "PILIH MOMENNYA" : "FIND YOUR MOMENT"}</span><h2>{language === "id" ? "Pesan yang terasa personal" : "Messages that feel personal"}</h2><p>{language === "id" ? "Sesuaikan bagian [dalam kurung] dengan konteks calon klien." : "Personalize the [bracketed] parts to fit your prospect."}</p></div></div>
        <div className="fu-filters" role="group" aria-label={language === "id" ? "Kategori klien" : "Client category"}>
          {([["all", language === "id" ? "Semua template" : "All templates"], ["new", language === "id" ? "Klien baru" : "New prospects"], ["existing", language === "id" ? "Klien lama" : "Existing clients"]] as [Category, string][]).map(([key, label]) => <button key={key} className={category === key ? "selected" : ""} onClick={() => setCategory(key)}>{label}</button>)}
        </div>
        <div className="fu-grid">{shown.map((item) => <article className="fu-card" key={item.id}><div className="fu-card-meta"><span className={`fu-badge ${item.group}`}>{item.group === "new" ? (language === "id" ? "KLIEN BARU" : "NEW PROSPECT") : (language === "id" ? "KLIEN LAMA" : "EXISTING CLIENT")}</span><span>{item.intent}</span></div><h3>{item.title}</h3><p className="fu-message">{language === "id" ? item.idText : item.enText}</p><button className="fu-copy" onClick={() => copy(language === "id" ? item.idText : item.enText)}><FaCopy/> {language === "id" ? "Salin template" : "Copy template"}</button></article>)}</div>
        <div className="fu-tip">✦ &nbsp;{language === "id" ? "Tips: sebutkan detail yang spesifik agar pesan terasa tulus, bukan seperti pesan massal." : "Tip: mention something specific to make your message feel thoughtful, not mass-produced."}</div>
      </section>
    </div>
    <div className={`fu-toast ${toast ? "show" : ""}`} role="status" aria-live="polite"><FaCheck/> {toast}</div>
  </div>;
}
