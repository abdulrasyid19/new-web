# Website dengan Docker untuk DeployAja.id

Website portofolio yang siap di-deploy ke DeployAja.id menggunakan Docker.

## Fitur

- Desain responsif dan modern
- Animasi CSS dan JavaScript
- Struktur file terpisah (HTML, CSS, JS)
- Docker configuration untuk deployment
- Konfigurasi Nginx yang dioptimalkan
- Health check untuk monitoring

## Teknologi yang Digunakan

- HTML5, CSS3, JavaScript (ES6+)
- Font Awesome untuk ikon
- Google Fonts (Poppins)
- Nginx sebagai web server
- Docker untuk containerization

## Cara Menjalankan Secara Lokal

### Tanpa Docker

1. Clone repository atau download file
2. Buka file `index.html` di browser

### Dengan Docker

1. Pastikan Docker sudah terinstall
2. Build image:
   ```bash
   docker build -t deployaja-website .