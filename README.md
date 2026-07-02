# Jarvis Web V1

Jarvis AI Assistant için iPhone Safari'de çalışan PWA sürümü.

## GitHub Pages

Bu repo GitHub Pages ile yayınlanabilir. Safari'de açıp **Paylaş > Ana Ekrana Ekle** seçeneğiyle uygulama gibi kullanılabilir.

## AI Backend

Statik GitHub Pages içinde OpenAI API key saklamayın. Gerçek AI cevapları için Settings ekranındaki `AI Backend URL` alanına güvenli backend endpoint'i girin.

## GitHub Sync

GitHub sekmesinden kişisel veriler private Gist'e yedeklenebilir. Token sadece tarayıcı local storage içinde saklanır.


## Agent Mode

Agent Mode kullanıcı seçtiği ekran görüntüsü/fotoğrafı GPT-5.5 backend'e gönderecek şekilde hazırdır. iOS Safari güvenlik modeli nedeniyle web uygulaması tüm ekranı sürekli okuyamaz veya Fotoğraflar uygulamasından dosya silemez. Bu tip derin cihaz kontrolü için ileride native iOS uygulaması gerekir.

## Backend template

`backend/cloudflare-worker.js` dosyası OpenAI Responses API ve `gpt-5.5` için örnek backend şablonudur. OpenAI API key frontend'e konulmamalıdır; Cloudflare secret/env olarak saklanmalıdır.
