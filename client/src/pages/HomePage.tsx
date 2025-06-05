import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from 'react';

function NextArrow(props: any) {
    const { className, onClick } = props;
    return (
        <div
            className={`${className} right-4 z-10`}
            onClick={onClick}
        >
            <span className="text-2xl text-gray-700">&#9654;</span> {/* Unicode arrow → */}
        </div>
    );
}

function PrevArrow(props: any) {
    const { className, onClick } = props;
    return (
        <div
            className={`${className} left-4 z-10`}
            onClick={onClick}
        >
            <span className="text-2xl text-gray-700">&#9664;</span> {/* Unicode arrow ← */}
        </div>
    );
}
const images = [
    {
        key: "RTRW", image: '/images/rtrw.png', content: `
        Aplikasi RTRW berbasis Android dan iOS dibuat menggunakan Flutter sebagai frontend dan Node.js sebagai backend. Aplikasi ini dirancang untuk mempermudah komunikasi dan koordinasi antar warga dalam satu lingkungan RT/RW secara digital.

Fitur utama yang dikembangkan antara lain:

Posting Warga: tempat diskusi dan berbagi posting antar warga berbasis Lokasi Lingkungan.
Story Warga: tempat diskusi dan berbagi story antar warga berbasis Lokasi Lingkungan.
Event Warga: kalender kegiatan seperti kerja bakti atau rapat warga.
Notifikasi Real-time: untuk update kegiatan, komentar.

`, tech: `
Frontend: Flutter (support Android & iOS), GetX (state management), Dio (API client)

Backend: Node.js dengan Express.js

Database: PostgreSQL (struktur data warga, posting, surat, dan iuran)

Storage: AWS S3 (untuk upload foto KTP, bukti iuran, lampiran surat)

Authentication: Firebase Auth

Push Notification: Firebase Cloud Messaging (FCM)

AI/Assistant (opsional): OpenAI API untuk chatbot warga (misalnya tanya prosedur surat)

Deployment: Backend di AWS EC2, database di RDS PostgreSQL

Testing & Debugging: Postman untuk uji REST API, Flutter DevTools untuk UI debugging` },
    {
        key: "Solubis", image: '/images/rtrw.png', content: `Solubis adalah platform digital berbasis fintech untuk pendanaan usaha mikro, pengelolaan e-commerce, serta layanan pembayaran online. Aplikasi ini memiliki banyak integrasi pihak ketiga seperti Xendit, Midtrans, KoinWorks, dan BCA API untuk mendukung transaksi, verifikasi, dan pendanaan.

Fitur utama:

E-Commerce: sistem order, stok, dan pembayaran.

Pembiayaan Usaha Mikro: integrasi ke KoinWorks untuk pengajuan pinjaman.

Verifikasi Identitas & Rekening: menggunakan Verihub dan BCA API.

Pembayaran Otomatis: integrasi Midtrans + Xendit untuk pembayaran dan disbursement.

Notifikasi WhatsApp: konfirmasi pesanan dan status pinjaman ke user.

Admin Panel: dashboard untuk melihat status merchant, customer, dan pengajuan pinjaman.`, tech: `
Backend: Node.js (REST API utama), Java Spring Boot (legacy backend service)

Database: PostgreSQL

Payment Gateway: Xendit, Midtrans

P2P Lending: KoinWorks API

Verification: Verihub (eKYC + rekening)

Bank Integration: BCA API (mutasi rekening dan VA)

WhatsApp Notification: WA Business API

Deployment: AWS EC2, RDS PostgreSQL, S3 (media storage)` },
    {
        key: "Solubis Admin", image: '/images/rtrw.png', content: `Solubis adalah platform digital berbasis fintech untuk pendanaan usaha mikro, pengelolaan e-commerce, serta layanan pembayaran online. Aplikasi ini memiliki banyak integrasi pihak ketiga seperti Xendit, Midtrans, KoinWorks, dan BCA API untuk mendukung transaksi, verifikasi, dan pendanaan.

Fitur utama:

E-Commerce: sistem order, stok, dan pembayaran Admin Seller dan Super Admin.

Pembiayaan Usaha Mikro: integrasi ke KoinWorks untuk pengajuan pinjaman.

Verifikasi Identitas & Rekening: menggunakan Verihub dan BCA API.

Pembayaran Otomatis: integrasi Midtrans + Xendit untuk pembayaran dan disbursement.

Notifikasi WhatsApp: konfirmasi pesanan dan status pinjaman ke user.

Admin Panel: dashboard untuk melihat status merchant, customer, dan pengajuan pinjaman.`, tech: `
Backend: Node.js (REST API utama), Java Spring Boot (legacy backend service)

Database: PostgreSQL

Payment Gateway: Xendit, Midtrans

P2P Lending: KoinWorks API

Verification: Verihub (eKYC + rekening)

Bank Integration: BCA API (mutasi rekening dan VA)

WhatsApp Notification: WA Business API

Deployment: AWS EC2, RDS PostgreSQL, S3 (media storage)` },
    {
        key: "Kiss Kanaan", image: '/images/rtrw.png', content: `Aplikasi Kiss Kanaan adalah platform Learning Management System (LMS) berbasis web yang ditujukan untuk siswa/i dan peserta pelatihan dari institusi Kanaan. Aplikasi ini mendukung proses pembelajaran daring, penilaian online, hingga pelaporan dalam bentuk PDF secara otomatis. Komunikasi dengan pengguna juga difasilitasi melalui integrasi WhatsApp.

Fitur utama:

Materi & Modul Online: peserta dapat mengakses materi pembelajaran dan video.

Ujian & Penilaian: assessment berbasis waktu, nilai otomatis, dan hasil langsung.

Laporan & Sertifikat PDF: sistem otomatis untuk generate hasil evaluasi dan sertifikat dalam format PDF.

Notifikasi WhatsApp: reminder ujian, info nilai, dan pengumuman penting.

Dashboard Peserta & Admin: ringkasan aktivitas belajar, nilai, dan status tugas.`, tech: ""
    },
    {
        key: "Kiss Kanaan Staff", image: '/images/rtrw.png', content: `Aplikasi Kiss Kanaan Staff adalah platform Learning Management System (LMS) berbasis web/mobile yang ditujukan untuk siswa/i dan peserta pelatihan dari institusi Kanaan. Aplikasi ini mendukung proses pembelajaran daring, penilaian online, hingga pelaporan dalam bentuk PDF secara otomatis. Komunikasi dengan pengguna juga difasilitasi melalui integrasi WhatsApp.

Fitur utama:
Attendance Staff: staff dapat melakukan absensi location map dari sekolah radius 5 km
Materi & Modul Online: peserta dapat mengakses materi pembelajaran dan video.

Ujian & Penilaian: assessment berbasis waktu, nilai otomatis, dan hasil langsung.

Laporan & Sertifikat PDF: sistem otomatis untuk generate hasil evaluasi dan sertifikat dalam format PDF.

Notifikasi WhatsApp: reminder ujian, info nilai, dan pengumuman penting.

Dashboard Peserta & Admin: ringkasan aktivitas belajar, nilai, dan status tugas.`, tech: ""
    },
    {
        key: "Pertamina", image: '/images/rtrw.png', content: `
Pertamina Panjar adalah aplikasi web internal yang digunakan oleh admin/operator untuk mendokumentasikan dan memantau proses pengiriman serta pengisian bahan bakar pada kendaraan operasional dan industri. Aplikasi ini memungkinkan admin untuk mengunggah file terkait pengiriman dan laporan pengisian bahan bakar secara sistematis dan terarsipkan.

Fitur utama:

Upload File Pengiriman: unggah dokumen pengiriman BBM dalam format PDF atau Excel.

Upload Laporan Pengisian: admin menginput dan mengunggah bukti pengisian bahan bakar (manual/otomatis).

Riwayat & Pelacakan: tampilan histori pengiriman dan pengisian bahan bakar berdasarkan tanggal dan lokasi.

`, tech: `Frontend: Next.js (React Framework)

Backend: (opsional, tergantung integrasi – bisa Node.js atau API internal Pertamina)

File Handling: Multipart upload dengan preview dan validasi

Storage: AWS S3 atau lokal server storage

Authentication: Role-based login untuk admin/operator

Deployment: Vercel / AWS EC2` },
    {
        key: "Manulife", image: '/images/rtrw.png', content: `Manulife Sales Recording App adalah aplikasi web berbasis Next.js yang dikembangkan untuk mempermudah tenaga penjual (sales) dalam mencatat dan mengirim laporan aktivitas penjualan secara praktis, termasuk fitur voice recording sebagai input alternatif. Voice recording digunakan untuk merekam percakapan atau catatan lisan selama proses penjualan.

Fitur utama:

Voice Recorder: sales dapat merekam deskripsi penjualan atau konsultasi dengan nasabah.

Transkripsi Otomatis (opsional): fitur untuk mengubah suara menjadi teks untuk keperluan dokumentasi.

Form Penjualan: input data nasabah dan produk asuransi yang ditawarkan.

Dashboard Laporan: rekap penjualan harian dan mingguan.

Integrasi CI/CD: menggunakan Jenkins untuk proses build dan deploy otomatis.`, tech: `Frontend: Next.js (React-based)

Voice Recording: HTML5 MediaRecorder API atau integrasi dengan lib eksternal (misalnya Mic-recorder-to-mp3)

Backend/API: Node.js / internal Manulife API

CI/CD: Jenkins untuk build dan deployment otomatis

Storage: AWS S3 atau internal blob storage untuk menyimpan file rekaman

Authentication: SSO atau OAuth (jika terhubung ke internal sistem)

` },
    {
        key: "Kalbe", image: '/images/rtrw.png', content: `Aplikasi Kalbe dikembangkan untuk mendukung proses distribusi produk farmasi dengan arsitektur modern berbasis microservices. Sistem ini mengatur pengelolaan order, distribusi, dan pelaporan antar berbagai departemen dengan skalabilitas tinggi.

Fitur utama:

Order Management System: pencatatan dan pelacakan order distribusi.

Monitoring Produksi & Distribusi: integrasi lintas sistem via RabbitMQ.

Reporting Dashboard: ringkasan dan laporan harian mingguan untuk supervisor dan manajer.

API Middleware: penghubung antara sistem Node.js dengan legacy system berbasis .NET.`, tech: `
Microservice Architecture: Node.js (service A), .NET (service B)

Database: SQL Server

Queueing System: RabbitMQ untuk message broker antar sistem

Monitoring: Grafana + Prometheus (opsional)

Testing: Postman + Swagger untuk dokumentasi API` },
    {
        key: "Kisah Ruang", image: '/images/rtrw.png', content: `Kisah Ruang adalah aplikasi e-commerce yang dikembangkan untuk memfasilitasi penjualan furniture custom dan ready stock di wilayah Bandung dan sekitarnya. Aplikasi ini menawarkan pengalaman berbelanja furnitur dengan tampilan visual yang menarik, integrasi sistem pembayaran otomatis, dan backend admin yang dapat mengelola produk, pesanan, serta status pengiriman.

Fitur utama:

Katalog Produk Furniture: lengkap dengan filter kategori, harga, dan stok.

Custom Order: pengguna dapat mengajukan pesanan furniture custom melalui form yang dilengkapi upload desain.

Pembayaran Online: integrasi pembayaran otomatis menggunakan Xendit.

Dashboard Admin: pengelolaan produk, pemesanan, pelanggan, dan laporan transaksi.

Notifikasi Otomatis: status pesanan dikirimkan ke pelanggan secara real-time.`, tech: `Frontend: Flutter (Android & iOS)

Backend: Java Play Framework

Payment Gateway: Xendit (VA, e-wallet, QRIS, dsb)

Database: PostgreSQL (atau SQL Server, jika disebutkan)

Deployment: AWS EC2 atau server lokal

File Storage: AWS S3 (untuk gambar produk dan file custom order)` },
    {
        key: "Naturalens", image: '/images/rtrw.png', content: `Naturalens adalah platform digital untuk pemesanan lensa kontak secara online yang digunakan oleh pelanggan dan admin toko optik. Aplikasi ini menyediakan sistem katalog produk, pemesanan online, verifikasi pembayaran otomatis, serta pemberitahuan status pesanan melalui WhatsApp.

Fitur utama:

Manajemen Produk & Stok: sinkronisasi data katalog dan ketersediaan stok secara real-time.

Order & Checkout System: proses belanja dan pembayaran otomatis menggunakan Midtrans.

WhatsApp Notification: pelanggan mendapat notifikasi status pesanan dan pembayaran.

Admin Dashboard: untuk pengelolaan pesanan, pelanggan, dan promosi.`, tech: `
Backend: Node.js + Express

Database: SQL Server

Payment Gateway: Midtrans

WhatsApp Notification: WhatsApp Business API (via pihak ketiga)

Deployment: AWS EC2 + S3 untuk file produk

API Testing: Postman` },
    {
        key: "Impervious & NonImpervious App", image: '/images/rtrw.png', content: `
Impervious & NonImpervious App adalah aplikasi berbasis Machine Learning yang dikembangkan untuk mengklasifikasikan wilayah perkotaan (impervious) dan non-perkotaan (non-impervious) dengan memanfaatkan data satelit dan algoritma Ridge Regression. Aplikasi ini ditujukan untuk mendukung kebutuhan analisis tata ruang, perencanaan wilayah, dan pemantauan perubahan lahan secara efisien dan akurat.

Fitur utama:

Input Citra Satelit: pengguna dapat mengunggah data citra wilayah tertentu dalam format raster/geospasial.

Prediksi Klasifikasi Wilayah: model Ridge Regression akan memproses data dan mengklasifikasikan area menjadi impervious dan non-impervious.

Visualisasi Hasil: hasil ditampilkan dalam bentuk peta dengan layer berwarna untuk masing-masing kategori wilayah.

Download Hasil: hasil analisis dapat diunduh dalam format CSV atau GeoTIFF.

Log & Monitoring: sistem menyimpan log setiap proses klasifikasi yang dilakukan.`, tech: `Platform: ASP.NET (Desktop App)

Machine Learning: Ridge Regression (dengan Scikit-learn atau ML.NET)

Data Input: Raster / Citra Satelit (GeoTIFF, JPEG, PNG)

Backend Logic: .NET Core (integrasi model ML via Python atau ML.NET)

Storage: File System / Azure Blob / AWS S3 untuk menyimpan data satelit dan output

Deployment: Azure App Service / IIS / Docker on EC2` },
    {
        key: "Ghuraf", image: '/images/rtrw.png', content: `Ghuraf adalah aplikasi donasi berbasis web yang dikembangkan khusus untuk memfasilitasi kegiatan penggalangan dana masjid dan komunitas warga Muslim, mirip seperti kitabisa.com namun dengan fokus pada skala lokal dan transparansi. Platform ini memungkinkan pengguna untuk membuat kampanye donasi, berdonasi secara online, dan memantau perkembangan dana secara real-time.

Fitur utama:

Buat Kampanye Donasi: warga atau pengurus masjid dapat membuat halaman penggalangan dana lengkap dengan deskripsi, target, dan progress.

Pembayaran Online: integrasi dengan Xendit untuk metode pembayaran via VA, e-Wallet, QRIS, dan kartu kredit.

Riwayat Donasi: transparansi donatur dan nominal disajikan secara real-time.

Dashboard Admin: kelola kampanye, laporan donasi, dan status penyaluran dana.

Notifikasi Otomatis: pemberitahuan kepada donatur dan pengurus melalui email/WhatsApp (opsional)`, tech: `Frontend: React / Next.js

Backend: Node.js (REST API)

Database: PostgreSQL

Payment Gateway: Xendit (support e-Wallet, VA, QRIS)

Storage: AWS S3 untuk gambar kampanye dan bukti penyaluran

Authentication: JWT atau Firebase Auth (jika menggunakan social login)

Deployment: AWS EC2 / Vercel` },
];

const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    centerMode: true,
    centerPadding: '0',
    className: 'center',
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />
};

export default function CarouselComponent() {
    const [key, setKey] = useState('RTRW');
    return (
        <div className="max-w-6xl mx-auto py-8">
            <Slider {...settings}>
                {images.map((src, idx) => (
                    <div key={idx} className="px-2" onClick={() => {
                        setKey(src.key);
                    }}>

                        <img src={src.image} alt={`project-${idx}`} className="rounded-xl shadow-md mb-2" />
                        <div className='font-bold text-center'>
                            <div>{src.key}</div>
                        </div>

                    </div>
                ))}
            </Slider>
            <br></br>
            <br></br>
            <hr></hr>
            <div>{images.filter((x) => x.key == key)[0].content}</div>
            <br></br>
            <div>Teknologi</div>
            <div>{images.filter((x) => x.key == key)[0].tech}</div>
        </div>
    );
}
