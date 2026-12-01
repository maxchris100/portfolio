import { useRef, useState } from "react";
import { FaCopy, FaCheck, FaRegCommentDots } from "react-icons/fa";

type Category = "all" | "new" | "existing";
type Template = { id: string; group: Exclude<Category, "all">; title: string; intent: string; idText: string; enText: string };

const templates: Template[] = [
  { id: "curiosity-1", group: "new", title: "Kepikiran sesuatu", intent: "Singkat dan bikin penasaran", idText: "Hai [Nama], tadi aku kepikiran satu hal soal [topik] yang sempat kita obrolin. Boleh aku cerita?", enText: "Hey [Name], something about [topic] we discussed popped into my head. Can I tell you about it?" },
  { id: "curiosity-2", group: "new", title: "Punya rekomendasi?", intent: "Mulai dari pertanyaan ringan", idText: "Om/Tante [Nama], boleh minta rekomendasi sebentar? Aku lagi cari [hal] dan ingat Om/Tante pernah cerita soal itu.", enText: "Hey [Name], could I ask for a quick recommendation? I’m looking for [thing] and remembered you mentioned it." },
  { id: "curiosity-3", group: "new", title: "Lihat yang mirip", intent: "Mengundang cerita tanpa tekanan", idText: "Barusan lihat [sesuatu] yang mirip sama cerita kamu. Jadi penasaran, akhirnya gimana kelanjutannya?", enText: "I just saw something like what you told me about. Now I’m curious—how did it turn out?" },
  { id: "curiosity-4", group: "new", title: "Ada kabar seru?", intent: "Check-in yang ringan", idText: "Hai [Nama], apa ada kabar seru soal [proyek/hobi] belakangan ini? Cerita dong kalau sempat!", enText: "Hey [Name], any fun updates on [project/hobby] lately? Tell me about it when you get a chance!" },
  { id: "curiosity-5", group: "new", title: "Jadi nyobain?", intent: "Menindaklanjuti obrolan lama", idText: "Eh, jadi nyobain [makanan/tempat/game] yang kamu ceritain waktu itu? Penasaran, sebagus apa?", enText: "Hey, did you end up trying [food/place/game] you told me about? I’m curious—was it as good as it sounded?" },
  { id: "curiosity-6", group: "new", title: "Foto si gemas", intent: "Pembuka tentang hewan peliharaan", idText: "Aku masih ingat foto [nama anjing/kucing] yang kamu kirim—lucu banget 😄 Ada cerita baru tentang dia?", enText: "I still remember that photo of [pet’s name]—so cute 😄 Any new stories about them?" },
  { id: "curiosity-7", group: "new", title: "Minta satu lagu", intent: "Pembuka dari musik dan selera", idText: "Lagi butuh lagu baru nih. Kalau cuma boleh rekomendasiin satu lagu, kamu pilih apa?", enText: "I need some new music. If you could recommend just one song, what would you pick?" },
  { id: "curiosity-8", group: "new", title: "Pilih yang mana?", intent: "Pertanyaan singkat yang mengundang opini", idText: "Butuh pendapat jujurmu: kamu pilih [opsi A] atau [opsi B]? Kenapa?", enText: "I need your honest opinion: would you pick [option A] or [option B]? Why?" },
  { id: "curiosity-9", group: "new", title: "Ada trik rahasia?", intent: "Mengajak berbagi pengalaman", idText: "Kamu kelihatan jago soal [hobi/topik]. Ada trik kecil yang baru kamu pelajari belakangan ini?", enText: "You seem to know your way around [hobby/topic]. Picked up any little tricks lately?" },
  { id: "curiosity-10", group: "new", title: "Mau tebak?", intent: "Pembuka playful untuk orang akrab", idText: "Aku punya tebakan soal [topik] yang kemarin kita bahas. Mau dengar? 😄", enText: "I have a guess about [topic] we talked about. Want to hear it? 😄" },
  { id: "family", group: "new", title: "Menyapa tante, om, atau ayah", intent: "Akrab dan sopan untuk keluarga", idText: "Halo Tante [Nama], apa kabar? Semoga Tante sehat-sehat ya. Aku jadi ingat obrolan kita soal [topik] kemarin. Gimana kabarnya sekarang? Kalau Tante lagi senggang, kapan-kapan cerita lagi yuk 😊", enText: "Hi Auntie [Name], how have you been? I hope you’re doing well. I was thinking about our chat about [topic] the other day. How’s that going? Let’s catch up again when you have a little time 😊" },
  { id: "pets", group: "new", title: "Ngobrol soal anjing atau kucing", intent: "Pembuka ringan dari hal yang disukai", idText: "Eh, aku lihat [nama anjing/kucing] lucu banget di [foto/cerita]! Itu lagi ngapain? Aku juga suka banget sama [anjing/kucing]. Btw, gimana kabar [topik yang pernah dibahas] kemarin?", enText: "I saw [dog/cat’s name] in your [photo/story]—so cute! What were they up to? I’m a big [dog/cat] person too. By the way, how did [previously discussed topic] go?" },
  { id: "food", group: "new", title: "Bahas makanan kesukaan", intent: "Menyambung obrolan santai", idText: "Aku lewat [tempat/makanan] tadi, terus jadi ingat kamu pernah bilang suka [makanan]. Ada rekomendasi tempat [makanan] yang enak nggak? Kapan-kapan cobain bareng, yuk. Oh iya, gimana kabar [topik] yang kemarin?", enText: "I passed by [place/food] earlier and remembered you said you like [food]. Do you know a good spot for it? We should try one sometime. Also, how did [topic] we talked about go?" },
  { id: "hobbies", group: "new", title: "Tanya hobi atau game favorit", intent: "Mulai dari kesamaan minat", idText: "Lagi sibuk apa belakangan ini? Masih sempat [hobi/main game] nggak? Aku lagi [hobi/game] juga, seru ternyata. Kalau ada rekomendasi atau tips, kabarin ya! Btw, aku juga mau lanjut ngobrol soal [topik] kapan-kapan.", enText: "What have you been up to lately? Do you still get time for [hobby/game]? I’ve been getting into [hobby/game] too, and it’s fun. Let me know if you have any recommendations! I’d also love to pick up our chat about [topic] sometime." },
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
  const holdTimer = useRef<number | undefined>(undefined);
  const holdStart = useRef<{ x: number; y: number } | null>(null);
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
      <section className="fu-content"><div className="fu-tip">✦ &nbsp;{language === "id" ? "Tips: sebutkan detail yang spesifik agar pesan terasa tulus, bukan seperti pesan massal. Sesuaikan sapaan dan gaya bicara dengan kedekatan kalian." : "Tip: mention something specific so your message feels thoughtful, not mass-produced. Match your greeting and tone to how well you know each other."}</div><div className="fu-heading"><div><span className="fu-kicker">{language === "id" ? "PILIH MOMENNYA" : "FIND YOUR MOMENT"}</span><h2>{language === "id" ? "Pesan yang terasa personal" : "Messages that feel personal"}</h2><p>{language === "id" ? "Sesuaikan bagian [dalam kurung] dengan konteks calon klien." : "Personalize the [bracketed] parts to fit your prospect."}</p></div></div>
        <div className="fu-filters" role="group" aria-label={language === "id" ? "Kategori klien" : "Client category"}>
          {([["all", language === "id" ? "Semua template" : "All templates"], ["new", language === "id" ? "Klien baru" : "New prospects"], ["existing", language === "id" ? "Klien lama" : "Existing clients"]] as [Category, string][]).map(([key, label]) => <button key={key} className={category === key ? "selected" : ""} onClick={() => setCategory(key)}>{label}</button>)}
        </div>
        <div className="fu-grid">{shown.map((item) => { const message = language === "id" ? item.idText : item.enText; return <article className="fu-card" key={item.id} onPointerDown={(event) => { holdStart.current = { x: event.clientX, y: event.clientY }; holdTimer.current = window.setTimeout(() => { holdTimer.current = undefined; holdStart.current = null; void copy(message); }, 500); }} onPointerMove={(event) => { if (holdStart.current && Math.hypot(event.clientX - holdStart.current.x, event.clientY - holdStart.current.y) > 10) { window.clearTimeout(holdTimer.current); holdTimer.current = undefined; holdStart.current = null; } }} onPointerUp={() => { window.clearTimeout(holdTimer.current); holdTimer.current = undefined; holdStart.current = null; }} onPointerCancel={() => { window.clearTimeout(holdTimer.current); holdTimer.current = undefined; holdStart.current = null; }} onContextMenu={(event) => event.preventDefault()}><div className="fu-card-meta"><span className={`fu-badge ${item.group}`}>{item.group === "new" ? (language === "id" ? "KLIEN BARU" : "NEW PROSPECT") : (language === "id" ? "KLIEN LAMA" : "EXISTING CLIENT")}</span><span>{item.intent}</span></div><h3>{item.title}</h3><p className="fu-message">{message}</p><button className="fu-copy" onClick={() => copy(message)}><FaCopy/> {language === "id" ? "Salin" : "Copy"}</button></article>; })}</div>
        <section className="fu-advice">
          <span className="fu-kicker">{language === "id" ? "BIAR KESANMU LEBIH BERARTI" : "MAKE A MEMORABLE IMPRESSION"}</span>
          <h2>{language === "id" ? "Cara bikin obrolan terasa menarik" : "How to make conversations more engaging"}</h2>
          <p>{language === "id" ? "Bukan soal harus terlihat keren—tunjukkan rasa ingin tahu yang tulus dan bikin orang nyaman." : "It’s not about trying to look impressive—show genuine curiosity and help people feel at ease."}</p>
          <div className="fu-advice-grid">
            {[
              [language === "id" ? "Teman" : "Friends", language === "id" ? "Angkat hal yang kalian sama-sama suka, lalu tanya satu hal spesifik. Contoh: “Kamu bilang suka game itu—karakter favoritmu siapa?”" : "Bring up something you both enjoy, then ask one specific question. Example: “You said you like that game—who’s your favorite character?”"],
              [language === "id" ? "Orangtua & keluarga" : "Parents & family", language === "id" ? "Mulai dengan kabar dan perhatian kecil. Dengarkan sampai selesai, jangan buru-buru memberi solusi atau mengalihkan cerita ke diri sendiri." : "Start by asking how they are and showing a little care. Listen fully before offering advice or turning the conversation back to yourself."],
              [language === "id" ? "Kenalan" : "Acquaintances", language === "id" ? "Pakai konteks yang kalian punya bersama—acara, teman, atau minat—dan ajukan pertanyaan ringan yang mudah dijawab." : "Use a shared context—an event, a friend, or an interest—and ask an easy, low-pressure question."],
              [language === "id" ? "Klien" : "Clients", language === "id" ? "Tunjukkan kamu paham kebutuhan mereka: sebut satu detail yang relevan, tanyakan prioritasnya, lalu tawarkan langkah kecil yang jelas." : "Show you understand their needs: mention one relevant detail, ask about their priorities, then offer a clear, small next step."],
            ].map(([title, description]) => <article className="fu-advice-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>
      </section>
    </div>
    <div className={`fu-toast ${toast ? "show" : ""}`} role="status" aria-live="polite"><FaCheck/> {toast}</div>
  </div>;
}
