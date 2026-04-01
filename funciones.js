    // ========== IMÁGENES Y CONFIGURACIÓN DE GALERÍA ==========
    const normalImages = [
        "gallery/bingo.jpeg", "gallery/ofrecemos servicios.jpeg", "gallery/recorrido.jpeg",
        "gallery/validora rips.jpeg", "gallery/WhatsApp Image 2026-03-25 at 4.36.54 PM.jpeg", "gallery/Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo  (1).png",
        "gallery/Post De Instagram Vertical Para Negocio Fotografía Moderna Multicolor Hamburguesa.png", "gallery/Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo .png", "gallery/Miniatura Youtube Comparativa Fotográfico Impactante Amarillo.png",
        "gallery/Brown Organic Burger Presentation.jpg", "gallery/Flyer Volante Salón de belleza servicios Moderno Delicado Rosa.png", "gallery/Historia de Instagram Hamburguesa Moderno Llamativo Rojo y Amarillo - Tu historia - Google Chrome 25_03_2026 5_25_04 p. .m..png",
        "gallery/Post De Instagram Vertical Para Negocio Fotografía Moderna Multicolor Hamburguesa.png", "gallery/arrunchis.jpeg", "gallery/sprite.jpeg",
        "gallery/bingo.jpeg", "gallery/WhatsApp Image 2026-03-25 at 4.36.54 PM.jpeg", "gallery/Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo  (1).png"
    ];
    
    const imageDescriptions = {
        "gallery/bingo.jpeg": "🎲 Noche de Bingo: energía y diversión capturada. Una experiencia única llena de colores, risas y momentos inolvidables que reflejan la alegría compartida.",
        "gallery/ofrecemos servicios.jpeg": "✨ Ofrecemos servicios creativos con calidad única. Diseño gráfico, branding y fotografía profesional para destacar tu marca.",
        "gallery/recorrido.jpeg": "🚶 Recorrido visual: perspectivas que inspiran. Cada rincón cuenta una historia, cada ángulo revela una nueva emoción.",
        "gallery/validora rips.jpeg": "⚡ Validora RIPS: diseño digital con carácter. Innovación y tecnología fusionadas para crear experiencias únicas.",
        "gallery/WhatsApp Image 2026-03-25 at 4.36.54 PM.jpeg": "📸 Fotografía espontánea: instante puro capturado en su máxima expresión. La belleza de lo cotidiano.",
        "gallery/Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo  (1).png": "✈️ Tips de viaje: mirada europea, estilo Yeff_hur. Descubre los mejores lugares para fotografiar en tu próximo viaje.",
        "gallery/Post De Instagram Vertical Para Negocio Fotografía Moderna Multicolor Hamburguesa.png": "🍔 Branding moderno: hamburguesa con alma visual. Comida que se convierte en arte.",
        "gallery/Miniatura de Youtube Tips Viaje Europa Fotográfico Amarillo .png": "🇪🇺 Consejos visuales para viajeros creativos. Aprende a capturar la esencia de cada destino.",
        "gallery/Miniatura Youtube Comparativa Fotográfico Impactante Amarillo.png": "📊 Comparativa visual: el arte de elegir. Analizamos diferentes estilos fotográficos para inspirarte.",
        "gallery/Brown Organic Burger Presentation.jpg": "🍔 Presentación orgánica: estética natural que resalta los ingredientes frescos y la pasión por la buena comida.",
        "gallery/Flyer Volante Salón de belleza servicios Moderno Delicado Rosa.png": "💇‍♀️ Belleza y delicadeza: diseño para salón que transmite elegancia, profesionalismo y un toque moderno y fresco.",
        "gallery/Historia de Instagram Hamburguesa Moderno Llamativo Rojo y Amarillo - Tu historia - Google Chrome 25_03_2026 5_25_04 p. .m..png": "🔥 Historia vibrante: paleta llamativa que captura la atención y comunica energía, pasión y dinamismo.",
        "gallery/arrunchis.jpeg": "🤍 Arrunches: calidez y ternura en cada detalle. Momentos de conexión genuina que trascienden la imagen.",
        "gallery/sprite.jpeg": "🥤 Sprite: refrescante concepto visual que combina frescura, juventud y estilo urbano.",
        "gallery/idamar .jpeg": "👑 Idamar: esencia femenina poderosa que irradia confianza, belleza natural y autenticidad.",
        "gallery/idamar2.jpeg": "🌸 Idamar sesión: elegancia natural capturada en cada toma, resaltando la belleza interior y exterior.",
        "gallery/idamar3.jpeg": "📷 Idamar: luz y actitud. La fotografía como expresión del carácter y la personalidad única.",
        "gallery/arreglando telefono.jpeg": "🔧 Reparando momentos: creatividad técnica aplicada a soluciones innovadoras con estilo.",
        "gallery/arreglando telefono2.jpeg": "📱 Detalle técnico con estilo. La precisión y el arte se encuentran en cada intervención.",
        "gallery/comercializadora.jpeg": "🏢 Comercializadora: visión corporativa moderna que comunica confianza, profesionalismo y resultados.",
        "gallery/Imperio de la belleza.jpeg": "💄 Imperio Belleza: glamour y sofisticación en su máxima expresión. Estilo, elegancia y tendencia.",
        "gallery/VT learning machine.jpeg": "🤖 VT Learning: innovación educativa que transforma la manera de aprender mediante tecnología de vanguardia.",
        "gallery/img1.jpeg": "🌿 Paisaje interior: composición artística que invita a la reflexión y conexión con lo esencial.",
        "gallery/img2.jpeg": "🎨 Texturas y emociones entrelazadas en una danza visual que despierta los sentidos.",
        "gallery/img3.jpeg": "🖼️ Serie conceptual: mirada única sobre la realidad, explorando nuevas formas de expresión artística.",
        "gallery/img4.jpeg": "⭐ Destellos de creatividad que iluminan el camino hacia nuevas perspectivas y horizontes visuales.",
        "gallery/img5.jpeg": "🌀 Armonía visual en movimiento. La fluidez y el equilibrio se funden en composiciones dinámicas y cautivadoras.",
        "gallery/img6.jpeg": "✨ Fotografía con alma. Cada imagen cuenta una historia, cada historia deja una huella imborrable."
    };
    
    const defaultImageDesc = "🖼️ Obra visual | Yeff_hur Studio - Arte contemporáneo con identidad única";
    
    const specialBlocks = [
        {
            coverImage: "gallery/idamar .jpeg",
            gallery: ["gallery/idamar2.jpeg", "gallery/idamar3.jpeg", "gallery/idamar .jpeg"],
            collectionDesc: "👑 Sesión Idamar · Esencia femenina · 3 obras únicas que capturan la fuerza, belleza y autenticidad de una mujer extraordinaria."
        },
        {
            coverImage: "gallery/arreglando telefono2.jpeg",
            gallery: ["gallery/arreglando telefono.jpeg", "gallery/arreglando telefono2.jpeg"],
            collectionDesc: "🔧 Reparación creativa · Detalles técnicos con estilo. La precisión se convierte en arte visual."
        },
        {
            coverImage: "gallery/comercializadora.jpeg",
            gallery: ["gallery/comercializadora.jpeg", "gallery/Imperio de la belleza.jpeg", "gallery/VT learning machine.jpeg", "gallery/comercializadora.jpeg"],
            collectionDesc: "🏢 Proyectos comerciales · Identidad visual corporativa que comunica valores, profesionalismo y visión de futuro."
        },
        {
            coverImage: "gallery/img1.jpeg",
            gallery: ["gallery/img3.jpeg", "gallery/img1.jpeg", "gallery/img2.jpeg", "gallery/img4.jpeg", "gallery/img5.jpeg", "gallery/img6.jpeg"],
            collectionDesc: "🎨 Serie artística · Exploración conceptual · 6 piezas que invitan a reflexionar sobre la realidad, la percepción y la emoción."
        },
        {
            coverImage: "https://picsum.photos/id/186/500/580",
            gallery: ["https://picsum.photos/id/186/500/580", "https://picsum.photos/id/187/500/620", "https://picsum.photos/id/188/500/550", "https://picsum.photos/id/189/500/590", "https://picsum.photos/id/190/500/530"],
            collectionDesc: "📷 Colección Picsum · Inspiración abstracta · 5 obras que exploran texturas, colores y formas en un viaje visual único."
        }
    ];
    
    const textBlocks = [
        { title: "Esencia Ancestral", desc: "Arte que conecta raíces y futuro. Cada pieza nace del alma y trasciende el tiempo.", icon: "fas fa-feather-alt", message: "✨ Conexión creativa ✨" },
        { title: "Mirada Única", desc: "Perspectivas frescas, composiciones que emocionan y transforman la realidad en poesía visual.", icon: "fas fa-eye", message: "👁️ Abre los sentidos" },
        { title: "Luz Interior", desc: "Brillo natural, sin artificios. El arte como refugio del espíritu creativo.", icon: "fas fa-sun", message: "☀️ Brilla con autenticidad" },
        { title: "Armonía Visual", desc: "Equilibrio y belleza en cada detalle. La perfección se encuentra en la sutileza.", icon: "fas fa-palette", message: "🎨 Paleta de emociones" }
    ];
    
    let muroItems = [];
    textBlocks.forEach(txt => muroItems.push({ kind: "text", data: txt }));
    specialBlocks.forEach(block => muroItems.push({ kind: "carousel", data: block }));
    normalImages.forEach((imgSrc, idx) => {
        muroItems.push({ kind: "image", data: { url: imgSrc, alt: `Obra ${idx+1}` } });
    });
    
    function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
    muroItems = shuffleArray(muroItems);
    
    function showFloatingMessage(text) {
        const msgDiv = document.createElement("div");
        msgDiv.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: #1e293b;
            color: white;
            padding: 10px 22px;
            border-radius: 40px;
            font-weight: 500;
            z-index: 3000;
            font-size: 0.85rem;
            backdrop-filter: blur(12px);
            animation: msgFade 2s ease forwards;
            pointer-events: none;
            font-family: inherit;
            white-space: nowrap;
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        `;
        msgDiv.innerHTML = `<i class="fas fa-sparkle" style="margin-right:6px;"></i> ${text}`;
        document.body.appendChild(msgDiv);
        const style = document.createElement("style");
        style.textContent = `
            @keyframes msgFade {
                0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
                15% { opacity: 1; transform: translateX(-50%) translateY(0); }
                85% { opacity: 1; transform: translateX(-50%) translateY(0); }
                100% { opacity: 0; transform: translateX(-50%) translateY(-15px); visibility: hidden; }
            }
        `;
        document.head.appendChild(style);
        setTimeout(() => msgDiv.remove(), 2000);
    }
    
    const muroDiv = document.getElementById("muroDinamico");
    
    function buildWall() {
        muroDiv.innerHTML = "";
        muroItems.forEach((item) => {
            const card = document.createElement("div");
            card.className = "card-box";
            
            if (item.kind === "text") {
                const txt = item.data;
                const textDiv = document.createElement("div");
                textDiv.className = "text-content";
                textDiv.innerHTML = `<i class="${txt.icon}"></i><h3>${txt.title}</h3><p>${txt.desc}</p><span class="small-badge"><i class="fas fa-dove"></i> Yeff_hur</span>`;
                card.appendChild(textDiv);
                const label = document.createElement("div");
                label.className = "card-label";
                label.innerHTML = "<i class='fas fa-comment'></i> Inspiración táctil";
                card.appendChild(label);
                card.addEventListener("click", () => showFloatingMessage(txt.message || `✦ ${txt.title} ✦`));
            } 
            else if (item.kind === "image") {
                const imgUrl = item.data.url;
                const imgElem = document.createElement("img");
                imgElem.src = imgUrl;
                imgElem.alt = item.data.alt || "obra visual";
                imgElem.className = "card-media";
                imgElem.onerror = () => { imgElem.src = "https://picsum.photos/id/20/500/500"; };
                card.appendChild(imgElem);
                card.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const description = imageDescriptions[imgUrl] || defaultImageDesc;
                    openZoomModal(imgUrl, description);
                });
            }
            else if (item.kind === "carousel") {
                const block = item.data;
                const previewImg = document.createElement("img");
                previewImg.src = block.coverImage;
                previewImg.alt = "galería especial";
                previewImg.className = "card-media";
                previewImg.onerror = () => { previewImg.src = "https://picsum.photos/id/25/500/500"; };
                card.appendChild(previewImg);
                card.addEventListener("click", () => {
                    openCarouselModal(block.gallery, block.collectionDesc || "📸 Colección especial");
                    showFloatingMessage("📸 Explora la serie completa");
                });
            }
            muroDiv.appendChild(card);
        });
    }
    
    // Función para cerrar modales instantáneamente (sin animación)
    function closeModalInstant(modalElement) {
        if (!modalElement.classList.contains('active')) return;
        modalElement.classList.remove('active');
    }
    
    // Modal Zoom
    const zoomModal = document.getElementById("zoomModal");
    const zoomImage = document.getElementById("zoomImage");
    const zoomImageWrapper = document.getElementById("zoomImageWrapper");
    const zoomDescriptionSpan = document.getElementById("zoomDescription");
    const closeZoomBtn = document.getElementById("closeZoomBtn");
    let hammerInstance = null;
    let swipeCloseHammer = null;
    
    function openZoomModal(imgSrc /*, description */) {
        zoomImage.src = imgSrc;
        // Se oculta la descripción para mostrar solo la imagen en pantalla completa
        // zoomDescriptionSpan.innerHTML = `<i class="fas fa-camera"></i> ${description}`;
        zoomModal.classList.add("active");
        zoomImage.style.transform = "scale(1)";
        
        // Configurar pinch zoom
        if (hammerInstance) hammerInstance.destroy();
        const mc = new Hammer.Manager(zoomImage);
        const pinch = new Hammer.Pinch();
        mc.add(pinch);
        let currentScale = 1;
        mc.on("pinchstart", () => { currentScale = parseFloat(zoomImage.style.transform.replace("scale(", "").replace(")", "")) || 1; });
        mc.on("pinchmove", (e) => {
            let newScale = currentScale * e.scale;
            newScale = Math.min(Math.max(newScale, 1), 3);
            zoomImage.style.transform = `scale(${newScale})`;
        });
        hammerInstance = mc;
        
        // Configurar swipe hacia abajo para cerrar instantáneamente
        if (swipeCloseHammer) swipeCloseHammer.destroy();
        const swipeMc = new Hammer.Manager(zoomImageWrapper);
        const swipeDown = new Hammer.Swipe({ direction: Hammer.DIRECTION_VERTICAL, threshold: 30, velocity: 0.2 });
        swipeMc.add(swipeDown);
        swipeMc.on("swipedown", () => {
            closeModalInstant(zoomModal);
            // Limpiar instancias después de cerrar
            if (hammerInstance) { hammerInstance.destroy(); hammerInstance = null; }
            if (swipeCloseHammer) { swipeCloseHammer.destroy(); swipeCloseHammer = null; }
        });
        swipeCloseHammer = swipeMc;
    }
    
    function closeZoom() { 
        closeModalInstant(zoomModal);
        if (hammerInstance) { hammerInstance.destroy(); hammerInstance = null; }
        if (swipeCloseHammer) { swipeCloseHammer.destroy(); swipeCloseHammer = null; }
        zoomImage.classList.remove('full-screen-logo');
        zoomImage.style.maxWidth = '';
        zoomImage.style.maxHeight = '';
    }
    
    function openLogoFullscreen() {
        const logoEl = document.querySelector('.logo-area .page-logo');
        if (!logoEl) return;
        openZoomModal(logoEl.src);
        zoomImage.classList.add('full-screen-logo');
        zoomImage.style.maxWidth = '100%';
        zoomImage.style.maxHeight = '100%';
    }

    const logoFull = document.querySelector('.logo-area .page-logo');
    if (logoFull) {
        logoFull.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            openLogoFullscreen();
        });
    }

    zoomModal.addEventListener("click", (e) => { if (e.target === zoomModal) closeZoom(); });
    closeZoomBtn.addEventListener("click", closeZoom);
    
    // Modal Carrusel
    const carModal = document.getElementById("carouselModal");
    const carImg = document.getElementById("carouselMainImg");
    const carouselFrame = document.getElementById("carouselFrame");
    const prevBtn = document.getElementById("prevCarBtn");
    const nextBtn = document.getElementById("nextCarBtn");
    const closeCarBtn = document.getElementById("closeCarBtn");
    const carCounterSpan = document.getElementById("carCounter");
    const carouselDescriptionSpan = document.getElementById("carouselDescription");
    let currentGallery = [];
    let currentIdx = 0;
    let carouselSwipeNav = null;
    let carouselSwipeClose = null;
    
    function openCarouselModal(images, collectionDesc) {
        currentGallery = images;
        currentIdx = 0;
        // Ocultar descripción para que solo se muestre la imagen
        carouselDescriptionSpan.innerHTML = "";
        updateCarousel();
        carModal.classList.add("active");
        
        // Configurar swipe para navegación en la imagen
        setupCarouselSwipe();
        
        // Configurar swipe hacia abajo para cerrar instantáneamente
        if (carouselSwipeClose) carouselSwipeClose.destroy();
        const closeSwipe = new Hammer.Manager(carouselFrame);
        const swipeDownClose = new Hammer.Swipe({ direction: Hammer.DIRECTION_VERTICAL, threshold: 30, velocity: 0.2 });
        closeSwipe.add(swipeDownClose);
        closeSwipe.on("swipedown", () => {
            closeModalInstant(carModal);
            if (carouselSwipeNav) { carouselSwipeNav.destroy(); carouselSwipeNav = null; }
            if (carouselSwipeClose) { carouselSwipeClose.destroy(); carouselSwipeClose = null; }
        });
        carouselSwipeClose = closeSwipe;
    }
    
    function setupCarouselSwipe() {
        if (carouselSwipeNav) carouselSwipeNav.destroy();
        
        const mc = new Hammer.Manager(carImg);
        const swipe = new Hammer.Swipe({ direction: Hammer.DIRECTION_HORIZONTAL });
        mc.add(swipe);
        
        mc.on("swipeleft", () => {
            nextImg();
        });
        mc.on("swiperight", () => {
            prevImg();
        });
        
        carouselSwipeNav = mc;
    }
    
    function updateCarousel() {
        if (currentGallery.length) {
            carImg.src = currentGallery[currentIdx];
            carCounterSpan.innerText = `${currentIdx+1} / ${currentGallery.length}`;
            // Sin descripción de texto para mantener solo imágenes
            carouselDescriptionSpan.innerHTML = "";
        }
    }
    function nextImg() { if (currentGallery.length) { currentIdx = (currentIdx + 1) % currentGallery.length; updateCarousel(); } }
    function prevImg() { if (currentGallery.length) { currentIdx = (currentIdx - 1 + currentGallery.length) % currentGallery.length; updateCarousel(); } }
    prevBtn.addEventListener("click", prevImg);
    nextBtn.addEventListener("click", nextImg);
    
    function closeCarousel() {
        closeModalInstant(carModal);
        if (carouselSwipeNav) { carouselSwipeNav.destroy(); carouselSwipeNav = null; }
        if (carouselSwipeClose) { carouselSwipeClose.destroy(); carouselSwipeClose = null; }
    }
    
    closeCarBtn.addEventListener("click", closeCarousel);
    carModal.addEventListener("click", (e) => { if (e.target === carModal) closeCarousel(); });
    
    document.addEventListener("keydown", (e) => {
        if (carModal.classList.contains("active")) {
            if (e.key === "ArrowLeft") { prevImg(); e.preventDefault(); }
            else if (e.key === "ArrowRight") { nextImg(); e.preventDefault(); }
            else if (e.key === "Escape") { closeCarousel(); }
        } else if (zoomModal.classList.contains("active") && e.key === "Escape") { closeZoom(); }
    });
    
    // ========== VIDEO EN FOOTER ==========
    const footerVideo = document.getElementById("footerVideo");
    const contactButtonsDiv = document.getElementById("contactButtons");
    const videoMessageSpan = document.getElementById("videoMessage");
    let videoEnded = false;
    let videoStarted = false;
    let videoDuration = 0;
    
    footerVideo.addEventListener('loadedmetadata', () => {
        videoDuration = footerVideo.duration;
    });
    
    const footerElement = document.querySelector('footer');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !videoStarted && !videoEnded) {
                footerVideo.classList.add('visible');
                const playPromise = footerVideo.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        videoStarted = true;
                        showFloatingMessage("🎬 Video comenzó · experiencia visual exclusiva");
                        const durationToUse = (videoDuration > 0 && videoDuration <= 30) ? videoDuration * 1000 : 22000;
                        const fallbackTimer = setTimeout(() => {
                            if (!videoEnded && videoStarted) {
                                finishVideo();
                            }
                        }, durationToUse);
                        footerVideo.fallbackTimer = fallbackTimer;
                    }).catch(error => {
                        showFloatingMessage("👆 Toca la pantalla para iniciar la experiencia");
                        const startVideoHandler = () => {
                            footerVideo.play().then(() => {
                                videoStarted = true;
                                showFloatingMessage("🎬 Video comenzó");
                                document.removeEventListener('click', startVideoHandler);
                            }).catch(e => console.log('Error:', e));
                        };
                        document.addEventListener('click', startVideoHandler, { once: true });
                    });
                }
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(footerElement);
    
    function finishVideo() {
        if (videoEnded) return;
        videoEnded = true;
        if (footerVideo.fallbackTimer) {
            clearTimeout(footerVideo.fallbackTimer);
            footerVideo.fallbackTimer = null;
        }
        if (!footerVideo.paused) footerVideo.pause();
        if (videoMessageSpan) {
            videoMessageSpan.style.opacity = '0';
            setTimeout(() => {
                if (videoMessageSpan) videoMessageSpan.style.display = 'none';
            }, 500);
        }
        contactButtonsDiv.classList.add('active');
        showFloatingMessage("✨ ¡Gracias por ver! Conecta con Yeff_hur Studio ✨");
        observer.disconnect();
    }
    
    footerVideo.addEventListener('ended', () => { if (!videoEnded) finishVideo(); });
    footerVideo.addEventListener('error', () => { if (!videoEnded && videoStarted) setTimeout(() => finishVideo(), 1000); });
    
    // Botones de contacto
    const phoneBtn = document.getElementById("phoneNumberBtn");
    if (phoneBtn) phoneBtn.addEventListener("click", () => { window.open("https://wa.me/573126267355", "_blank"); showFloatingMessage("💬 Escríbenos por WhatsApp"); });
    document.querySelectorAll(".social-icon").forEach(icon => {
        icon.addEventListener("click", (e) => {
            e.stopPropagation();
            const link = icon.getAttribute("data-link");
            if (link) { window.open(link, "_blank"); showFloatingMessage("🌐 Conectando con Yeff_hur"); }
        });
    });
    
    // Swipe down en móviles para activar pantalla completa
    function requestFullscreenMode() {
        const el = document.documentElement;
        if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement) {
            return; // ya está en modo full screen
        }
        if (el.requestFullscreen) {
            el.requestFullscreen().catch(() => {});
        } else if (el.webkitRequestFullscreen) {
            el.webkitRequestFullscreen();
        } else if (el.mozRequestFullScreen) {
            el.mozRequestFullScreen();
        } else if (el.msRequestFullscreen) {
            el.msRequestFullscreen();
        }
    }

    function initSwipeDownFullscreen() {
        if (!('ontouchstart' in window)) return; // solo móviles/táctil

        let startY = null;
        let startX = null;

        document.body.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1) return;
            startY = e.touches[0].clientY;
            startX = e.touches[0].clientX;
        }, { passive: true });

        document.body.addEventListener('touchend', (e) => {
            if (startY === null || e.changedTouches.length !== 1) return;
            const endY = e.changedTouches[0].clientY;
            const endX = e.changedTouches[0].clientX;
            const deltaY = endY - startY;
            const deltaX = endX - startX;
            startY = null;
            startX = null;

            // Solo swipe vertical hacia abajo con ángulo aceptable
            if (deltaY > 80 && Math.abs(deltaX) < 60) {
                const isAnyModalOpen = (
                    (typeof zoomModal !== 'undefined' && zoomModal.classList.contains('active')) ||
                    (typeof carModal !== 'undefined' && carModal.classList.contains('active')) ||
                    (document.getElementById('storiesModal') && document.getElementById('storiesModal').classList.contains('active'))
                );
                if (!isAnyModalOpen) {
                    requestFullscreenMode();
                }
            }
        }, { passive: true });
    }

    initSwipeDownFullscreen();

    buildWall();
    setTimeout(() => showFloatingMessage("✨ Galería simple y elegante ✨"), 400);