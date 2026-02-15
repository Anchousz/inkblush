<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Памятка по уходу | inkblush</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Lora:wght@400;500&family=VT323&family=Inter:wght@400;500&family=UnifrakturMaguntia&display=swap"
        rel="stylesheet">

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="care.css">
    <link rel="icon" href="img/favicon.ico" type="image/x-icon">

<!-- Yandex.Metrika counter -->
<script type="text/javascript">
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=106625578', 'ym');

    ym(106625578, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
</script>
<noscript><div><img src="https://mc.yandex.ru/watch/106625578" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
<!-- /Yandex.Metrika counter -->

</head>

<body>
    <div class="noise-overlay"></div>

    <div class="marquee-bg">
        <div class="marquee-content">
            <span>Graphic • Neotribal • Realistic • Mini • Graphic • Neotribal • Realistic • Mini •</span>
            <span>Graphic • Neotribal • Realistic • Mini • Graphic • Neotribal • Realistic • Mini •</span>
        </div>
    </div>

    <div class="marquee-bgn">
        <div class="marquee-content-reverse">
            <span>Graphic • Neotribal • Realistic • Mini • Graphic • Neotribal • Realistic • Mini •</span>
            <span>Graphic • Neotribal • Realistic • Mini • Graphic • Neotribal • Realistic • Mini •</span>
        </div>
    </div>

    <div class="cursor-dot" id="cursor-dot"></div>
    <div class="cursor-outline" id="cursor-outline"></div>

    <nav class="navbar">
        <div class="logo">inkblush</div>
        <div class="nav-buttons">
            <a href="index.php" class="nav-btn">На главную</a>
            <a href="https://t.me/qtvampp" target="_blank" class="nav-btn">Записаться</a>
        </div>
    </nav>

    <main class="care-container">
        <div class="crt-screen">
            <div class="care-header">
                <h1 class="section-title glitch" data-text="УХОД">УХОД</h1>
                <div class="stats-bar">
                    <span class="pixel-label">HP</span>
                    <div class="hp-hearts">
                        <i class="fas fa-heart"></i><i class="fas fa-heart"></i><i class="fas fa-heart"></i><i
                            class="fas fa-heart-broken"></i>
                    </div>
                </div>
            </div>

            <div class="mode-selector">
                <button class="mode-btn active" onclick="switchMode('film', this)">[ ЗАЖИВЛЕНИЕ ПОД ПЛЕНКОЙ ]</button>
                <button class="mode-btn" onclick="switchMode('classic', this)">[ САМОСТОЯТЕЛЬНОЕ ЗАЖИВЛЕНИЕ ]</button>
            </div>

            <div class="care-grid">
                <div class="care-left">
                    <div class="visual-box">
                        <i class="fas fa-eye eye-glow"></i>
                        <p class="pixel-subtitle">СОХРАННОСТЬ ТАТУ</p>
                    </div>

                    <div class="info-block warning-zone">
                        <h3 class="block-title">СТРОГО ЗАПРЕЩЕНО</h3>
                        <ul class="pixel-list" id="forbidden-list">
                            <li>- АЛКОГОЛЬ (3-7 СУТОК)</li>
                            <li>- МНОГО КОФЕИНА (1-5 СУТОК)</li>
                            <li>- ГОРЯЧИЙ ДУШ/ВАННА <br>(5-7 СУТОК)</li>
                            <li>- СПОРТ (5 СУТОК)</li>
                            <li>- САУНЫ, БАССЕЙНЫ <br>(5 СУТОК)</li>
                            <li>- ЧЕСАТЬ И КОВЫРЯТЬ</li>
                            <li>- СОЛЯРИЙ/СОЛНЦЕ (30 ДНЕЙ)</li>
                        </ul>
                    </div>
                </div>

                <div class="care-right">
                    <div id="care-content-area">
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП I: ПЕРВЫЕ 5 СУТОК</h3>
                            <p>НОСИМ ПЛЕНКУ, НЕ НАРУШАЕМ ЗАПРЕТЫ, ЧТОБЫ ОНА НЕ ОТКЛЕИЛАСЬ РАНЬШЕ СРОКА. ОСОБЕННЫЙ УХОД
                                НЕ ТРЕБУЕТСЯ.</p>
                        </div>
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП II: СНЯТИЕ ПЛЕНКИ</h3>
                            <p>ВЕЧЕРОМ 5-ГО ДНЯ АККУРАТНО СНИМАЕМ ПЛЕНКУ ПОД ТЕПЛОЙ ВОДОЙ, ПРОМЫВАЕМ ТАТУИРОВКУ. ЕСЛИ
                                ОТКЛЕИЛАСЬ РАНЬШЕ — ПИШИТЕ МАСТЕРУ!</p>
                        </div>
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП III: ПОСЛЕ ПЛЕНКИ</h3>
                            <p>УВЛАЖНЯЕМ ТАТУИРОВКУ РЕКОМЕНДУЕМОЙ МАЗЬЮ ИЛИ СРЕДСТВОМ БЕЗ РЕЗКИХ ОТДУШЕК.</p>
                        </div>
                    </div>
                </div>

                <div class="dialogue-box">
                    <p class="typing-text" id="mode-desc">"ВЫБРАН РЕЖИМ: ЗАЖИВЛЕНИЕ ПЛЕНКОЙ. МИНИМУМ УСИЛИЙ, МАКСИМУМ
                        ЗАЩИТЫ."</p>
                    <hr style="border: 1px dashed var(--soft-pink); margin: 15px 0; opacity: 0.3;">
                    <p style="font-size: 1.4rem;">
                        <strong>РЕКОМЕНДУЕМЫЕ МАЗИ:</strong> ДЕКСПАНТЕНОЛ, БЕПАНТЕН, СПЕЦ. МАЗИ ДЛЯ ТАТУ. <br>
                        <span style="color: #ff4d4d;">НИ В КОЕМ СЛУЧАЕ НЕ ИСПОЛЬЗУЙТЕ ЛЕВОМЕКОЛЬ И ПОХОЖИЕ МАЗИ!</span>
                    </p>
                </div>
            </div>

            <div class="contact-support">
                <p class="pixel-label">ОСТАЛИСЬ ВОПРОСЫ?</p>
                <a href="https://t.me/qtvampp" target="_blank" class="mode-btn"
                    style="text-decoration: none; display: inline-block; margin-top: 10px; background: rgba(255, 182, 193, 0.2);">
                    [ СВЯЖИТЕСЬ СО МНОЙ ]
                </a>
            </div>

            <div class="center-btn">
                <a href="index.php" class="back-btn">ВЕРНУТЬСЯ НА ГЛАВНУЮ</a>
            </div>
        </div>
    </main>

    <footer class="footer-section">
        <div class="container">
            <div class="footer-info">
                <div class="col beb">
                    <h3>Студия</h3>
                    <p>г. Омск, пр. Комарова, 17</p>
                    <p>Telegram: @qtvampp</p>
                </div>
                <div class="col beb">
                    <h3>inkblush</h3>
                    <p>© 2026 Все права защищены</p>
                </div>
            </div>
        </div>
    </footer>
    <script src="script.js"></script>
    <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "url": "https://inkblush.ru",
  "logo": "https://inkblush.ru/img/favicon.ico",
  "image": "https://inkblush.ru/img/favicon.ico"
}
</script>
</body>

</html>