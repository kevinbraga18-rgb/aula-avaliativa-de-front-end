const searchPages = [
    {
        title: "Início: inteligência artificial",
        description: "Visão geral do guia e navegação pelas páginas.",
        keywords: "início ia inteligencia artificial guia",
        href: "index.html"
    },
    {
        title: "O que é inteligência artificial?",
        description: "Entenda como sistemas aprendem com dados e identificam padrões.",
        keywords: "conceito aprender dados padrões funcionamento",
        href: "sobre.html"
    },
    {
        title: "Funções da IA",
        description: "Reconhecer, escrever, prever, recomendar e automatizar tarefas.",
        keywords: "funções reconhecer escrever prever recomendação automação",
        href: "funcoes.html"
    },
    {
        title: "Passo a passo para usar IA",
        description: "Como escolher uma tarefa, escrever um pedido e revisar resultados.",
        keywords: "passo a passo prompt pedido começar usar ferramenta",
        href: "passo-a-passo.html"
    },
    {
        title: "Exemplos de IA no cotidiano",
        description: "Recomendações, assistentes virtuais, rotas e criação de imagens.",
        keywords: "exemplos música vídeos chat transporte imagens cotidiano",
        href: "exemplos.html"
    },
    {
        title: "Formulário de cadastro",
        description: "Crie um cadastro demonstrativo no IA em Foco.",
        keywords: "cadastro usuário criar conta formulário registro",
        href: "cadastro.html"
    },
    {
        title: "Pagamento demonstrativo",
        description: "Veja as opções ilustrativas de Pix, crédito e débito.",
        keywords: "pagamento pix qr code cartão crédito débito",
        href: "pagamento.html"
    },
    {
        title: "Vídeo explicativo sobre IA",
        description: "Assista às cenas animadas, exporte o vídeo e leia o roteiro.",
        keywords: "vídeo video animação roteiro inteligência artificial",
        href: "video-ia.html"
    },
    {
        title: "Preço ilustrativo: R$ 29,90 por mês",
        description: "Exemplo fictício de preço mensal para um assistente de IA.",
        keywords: "preço valor custo mensal serviço plano 29,90",
        href: "index.html#pricing-title"
    }
];

function normalizeText(text) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

document.querySelectorAll(".site-search").forEach(function (form) {
    const input = form.querySelector('input[type="search"]');
    const results = document.getElementById(input.getAttribute("aria-controls"));

    function updateResults() {
        const query = normalizeText(input.value.trim());
        results.replaceChildren();

        if (!query) {
            results.hidden = true;
            input.setAttribute("aria-expanded", "false");
            return;
        }

        const matches = searchPages.filter(function (page) {
            return normalizeText(page.title + " " + page.description + " " + page.keywords).includes(query);
        });

        if (matches.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "search-empty";
            emptyMessage.textContent = "Nenhum resultado. Tente outra palavra.";
            results.appendChild(emptyMessage);
        } else {
            const list = document.createElement("ul");
            matches.forEach(function (page) {
                const item = document.createElement("li");
                const link = document.createElement("a");
                const title = document.createElement("strong");
                const description = document.createElement("span");

                link.href = page.href;
                title.textContent = page.title;
                description.textContent = page.description;
                link.append(title, description);
                item.appendChild(link);
                list.appendChild(item);
            });
            results.appendChild(list);
        }

        results.hidden = false;
        input.setAttribute("aria-expanded", "true");
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        updateResults();
        const firstResult = results.querySelector("a");
        if (firstResult) {
            window.location.href = firstResult.href;
        }
    });

    input.addEventListener("input", updateResults);

    input.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            results.hidden = true;
            input.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("click", function (event) {
        if (!form.contains(event.target)) {
            results.hidden = true;
            input.setAttribute("aria-expanded", "false");
        }
    });
});

document.querySelectorAll(".hero-carousel").forEach(function (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
    const indicators = Array.from(carousel.querySelectorAll("[data-slide-to]"));
    const previousButton = carousel.querySelector("[data-carousel-prev]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    let activeIndex = slides.findIndex(function (slide) {
        return slide.classList.contains("is-active");
    });

    function showSlide(index) {
        activeIndex = (index + slides.length) % slides.length;

        slides.forEach(function (slide, slideIndex) {
            const isActive = slideIndex === activeIndex;
            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
            slide.inert = !isActive;
        });

        indicators.forEach(function (indicator, indicatorIndex) {
            const isActive = indicatorIndex === activeIndex;
            indicator.classList.toggle("is-active", isActive);
            indicator.setAttribute("aria-pressed", String(isActive));
        });
    }

    indicators.forEach(function (indicator) {
        indicator.addEventListener("click", function () {
            showSlide(Number(indicator.dataset.slideTo));
        });
    });

    previousButton.addEventListener("click", function () {
        showSlide(activeIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        showSlide(activeIndex + 1);
    });

    showSlide(activeIndex < 0 ? 0 : activeIndex);
});

const signupForm = document.getElementById("signup-form");
const signupSuccessDialog = document.getElementById("signup-success-dialog");

if (signupForm && signupSuccessDialog) {
    const passwordInput = signupForm.querySelector("#signup-password");
    const confirmPasswordInput = signupForm.querySelector("#signup-confirm-password");
    const closeDialogButton = signupSuccessDialog.querySelector("[data-close-signup-dialog]");

    function validatePasswords() {
        const passwordsMatch = passwordInput.value === confirmPasswordInput.value;
        confirmPasswordInput.setCustomValidity(passwordsMatch ? "" : "As senhas não coincidem.");
    }

    passwordInput.addEventListener("input", validatePasswords);
    confirmPasswordInput.addEventListener("input", validatePasswords);

    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();
        validatePasswords();

        if (!signupForm.reportValidity()) {
            return;
        }

        signupForm.reset();
        signupSuccessDialog.showModal();
    });

    closeDialogButton.addEventListener("click", function () {
        signupSuccessDialog.close();
    });
}

const paymentDemo = document.querySelector(".payment-demo");

if (paymentDemo) {
    const methodButtons = Array.from(paymentDemo.querySelectorAll("[data-payment-method]"));
    const paymentPanels = Array.from(paymentDemo.querySelectorAll("[data-payment-panel]"));

    methodButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedMethod = button.dataset.paymentMethod;

            methodButtons.forEach(function (methodButton) {
                const isSelected = methodButton === button;
                methodButton.classList.toggle("is-active", isSelected);
                methodButton.setAttribute("aria-pressed", String(isSelected));
            });

            paymentPanels.forEach(function (panel) {
                panel.hidden = panel.dataset.paymentPanel !== selectedMethod;
            });
        });
    });
}

const explainerPlayer = document.querySelector(".explainer-player");

if (explainerPlayer) {
    const explainerScenes = [
        {
            title: "O que é inteligência artificial?",
            caption: "IA é uma tecnologia que ajuda computadores a reconhecer padrões e realizar tarefas, como compreender textos ou identificar imagens."
        },
        {
            title: "Como a IA aprende?",
            caption: "Muitos sistemas analisam exemplos e dados para encontrar padrões. Eles não pensam como pessoas e podem errar."
        },
        {
            title: "Onde encontramos IA?",
            caption: "Recomendações, assistentes virtuais, tradução e criação de conteúdo são alguns exemplos do cotidiano."
        },
        {
            title: "Use com responsabilidade",
            caption: "Faça perguntas claras, confira informações importantes e não compartilhe dados pessoais. As decisões continuam sendo humanas."
        }
    ];
    const visual = explainerPlayer.querySelector("[data-explainer-visual]");
    const sceneLabel = explainerPlayer.querySelector("[data-explainer-label]");
    const sceneTitle = explainerPlayer.querySelector("[data-explainer-title]");
    const sceneCaption = explainerPlayer.querySelector("[data-explainer-caption]");
    const playButton = explainerPlayer.querySelector("[data-explainer-play]");
    const previousButton = explainerPlayer.querySelector("[data-explainer-previous]");
    const nextButton = explainerPlayer.querySelector("[data-explainer-next]");
    const sceneButtons = Array.from(explainerPlayer.querySelectorAll("[data-explainer-step]"));
    const exportButton = explainerPlayer.querySelector("[data-export-video]");
    const downloadButton = explainerPlayer.querySelector("[data-download-video]");
    const exportStatus = explainerPlayer.querySelector("[data-export-status]");
    const exportCanvas = explainerPlayer.querySelector("[data-export-canvas]");
    const exportContext = exportCanvas.getContext("2d");
    const sceneDuration = 10000;
    let activeScene = 0;
    let playbackTimer = null;
    let previousVideoUrl = null;

    function renderScene(index) {
        activeScene = (index + explainerScenes.length) % explainerScenes.length;
        const scene = explainerScenes[activeScene];

        visual.dataset.scene = String(activeScene);
        sceneLabel.textContent = "CENA " + (activeScene + 1) + " DE " + explainerScenes.length;
        sceneTitle.textContent = scene.title;
        sceneCaption.textContent = scene.caption;

        sceneButtons.forEach(function (button, buttonIndex) {
            const isActive = buttonIndex === activeScene;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    }

    function stopPlayback() {
        if (playbackTimer !== null) {
            window.clearInterval(playbackTimer);
            playbackTimer = null;
        }
        playButton.textContent = "▶ Reproduzir";
        playButton.setAttribute("aria-pressed", "false");
    }

    function startPlayback() {
        if (activeScene === explainerScenes.length - 1) {
            renderScene(0);
        }

        playButton.textContent = "Ⅱ Pausar";
        playButton.setAttribute("aria-pressed", "true");
        playbackTimer = window.setInterval(function () {
            if (activeScene === explainerScenes.length - 1) {
                stopPlayback();
                return;
            }
            renderScene(activeScene + 1);
        }, sceneDuration);
    }

    playButton.addEventListener("click", function () {
        if (playbackTimer === null) {
            startPlayback();
        } else {
            stopPlayback();
        }
    });

    previousButton.addEventListener("click", function () {
        stopPlayback();
        renderScene(activeScene - 1);
    });

    nextButton.addEventListener("click", function () {
        stopPlayback();
        renderScene(activeScene + 1);
    });

    sceneButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            stopPlayback();
            renderScene(Number(button.dataset.explainerStep));
        });
    });

    function drawRoundedRect(context, x, y, width, height, radius) {
        context.beginPath();
        context.moveTo(x + radius, y);
        context.lineTo(x + width - radius, y);
        context.quadraticCurveTo(x + width, y, x + width, y + radius);
        context.lineTo(x + width, y + height - radius);
        context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        context.lineTo(x + radius, y + height);
        context.quadraticCurveTo(x, y + height, x, y + height - radius);
        context.lineTo(x, y + radius);
        context.quadraticCurveTo(x, y, x + radius, y);
        context.closePath();
    }

    function drawWrappedText(context, text, x, y, maxWidth, lineHeight) {
        let line = "";
        let lineY = y;

        text.split(" ").forEach(function (word) {
            const testLine = line ? line + " " + word : word;
            if (line && context.measureText(testLine).width > maxWidth) {
                context.fillText(line, x, lineY);
                line = word;
                lineY += lineHeight;
            } else {
                line = testLine;
            }
        });

        if (line) {
            context.fillText(line, x, lineY);
        }
    }

    function drawExportFrame(sceneIndex, progress) {
        const width = exportCanvas.width;
        const height = exportCanvas.height;
        const palettes = [
            ["#30225f", "#7548d8", "#8ff5df"],
            ["#174d67", "#388f9d", "#ffe28c"],
            ["#613064", "#bd4f9a", "#ffc68c"],
            ["#263c68", "#4d67b2", "#98f0cf"]
        ];
        const palette = palettes[sceneIndex];
        const gradient = exportContext.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, palette[0]);
        gradient.addColorStop(1, palette[1]);
        exportContext.fillStyle = gradient;
        exportContext.fillRect(0, 0, width, height);

        exportContext.fillStyle = "rgba(255,255,255,0.07)";
        exportContext.beginPath();
        exportContext.arc(1050, 290, 230, 0, Math.PI * 2);
        exportContext.fill();
        exportContext.beginPath();
        exportContext.arc(1050, 290, 170, 0, Math.PI * 2);
        exportContext.strokeStyle = "rgba(255,255,255,0.26)";
        exportContext.lineWidth = 2;
        exportContext.stroke();

        exportContext.fillStyle = "#d9d0ff";
        exportContext.font = "700 20px Arial, sans-serif";
        exportContext.fillText("IA EM FOCO  ·  GUIA RÁPIDO", 88, 88);

        exportContext.fillStyle = "#ffffff";
        exportContext.font = "700 48px Arial, sans-serif";
        drawWrappedText(exportContext, explainerScenes[sceneIndex].title, 88, 190, 635, 60);

        exportContext.fillStyle = "rgba(255,255,255,0.88)";
        exportContext.font = "25px Arial, sans-serif";
        drawWrappedText(exportContext, explainerScenes[sceneIndex].caption, 88, 340, 620, 42);

        exportContext.fillStyle = palette[2];
        exportContext.beginPath();
        exportContext.arc(1015, 290, 94, 0, Math.PI * 2);
        exportContext.fill();
        exportContext.fillStyle = "#ffffff";
        exportContext.font = "700 55px Arial, sans-serif";
        exportContext.textAlign = "center";
        exportContext.fillText(sceneIndex === 3 ? "✓" : sceneIndex === 2 ? "✦" : "IA", 1015, 309);
        exportContext.textAlign = "left";

        exportContext.fillStyle = "rgba(255,255,255,0.75)";
        exportContext.font = "700 17px Arial, sans-serif";
        exportContext.fillText("CENA " + (sceneIndex + 1) + " DE " + explainerScenes.length, 88, 630);
        exportContext.fillStyle = "rgba(255,255,255,0.28)";
        drawRoundedRect(exportContext, 88, 658, 1104, 12, 6);
        exportContext.fill();
        exportContext.fillStyle = palette[2];
        drawRoundedRect(exportContext, 88, 658, 1104 * progress, 12, 6);
        exportContext.fill();
    }

    exportButton.addEventListener("click", function () {
        const supportedTypes = [
            "video/mp4;codecs=avc1.42E01E",
            "video/mp4",
            "video/webm;codecs=vp9",
            "video/webm"
        ];
        const mimeType = window.MediaRecorder && typeof MediaRecorder.isTypeSupported === "function"
            ? supportedTypes.find(function (type) {
                return MediaRecorder.isTypeSupported(type);
            })
            : null;

        if (!mimeType || typeof exportCanvas.captureStream !== "function") {
            exportStatus.textContent = "Este navegador não oferece exportação de vídeo. Você ainda pode assistir à animação e baixar o roteiro.";
            return;
        }

        stopPlayback();
        exportButton.disabled = true;
        downloadButton.hidden = true;
        exportStatus.textContent = "Preparando o vídeo. Aguarde...";
        if (previousVideoUrl) {
            URL.revokeObjectURL(previousVideoUrl);
            previousVideoUrl = null;
        }

        const stream = exportCanvas.captureStream(24);
        let recorder;
        try {
            recorder = new MediaRecorder(stream, { mimeType: mimeType });
        } catch (error) {
            stream.getTracks().forEach(function (track) {
                track.stop();
            });
            exportButton.disabled = false;
            exportStatus.textContent = "Não foi possível iniciar a exportação neste navegador.";
            return;
        }

        const chunks = [];
        const duration = explainerScenes.length * sceneDuration;
        let startTime = null;
        let recordingFailed = false;

        recorder.addEventListener("dataavailable", function (event) {
            if (event.data.size > 0) {
                chunks.push(event.data);
            }
        });

        recorder.addEventListener("error", function () {
            recordingFailed = true;
            stream.getTracks().forEach(function (track) {
                track.stop();
            });
            exportButton.disabled = false;
            exportStatus.textContent = "Ocorreu um erro ao exportar. Tente reproduzir a animação e baixar o roteiro.";
        });

        recorder.addEventListener("stop", function () {
            stream.getTracks().forEach(function (track) {
                track.stop();
            });

            if (recordingFailed) {
                return;
            }

            const extension = mimeType.indexOf("mp4") !== -1 ? "mp4" : "webm";
            const videoBlob = new Blob(chunks, { type: mimeType });
            previousVideoUrl = URL.createObjectURL(videoBlob);
            downloadButton.href = previousVideoUrl;
            downloadButton.download = "video-explicativo-ia." + extension;
            downloadButton.textContent = "Baixar vídeo " + extension.toUpperCase();
            downloadButton.hidden = false;

            exportButton.disabled = false;
            exportStatus.textContent = extension === "mp4"
                ? "Vídeo MP4 pronto. Clique em “Baixar vídeo MP4” para salvar."
                : "Vídeo WebM pronto. O MP4 não é suportado aqui; clique para baixar o WebM.";
        });

        try {
            recorder.start();
        } catch (error) {
            stream.getTracks().forEach(function (track) {
                track.stop();
            });
            exportButton.disabled = false;
            exportStatus.textContent = "Não foi possível iniciar a gravação neste navegador.";
            return;
        }

        function recordFrame(timestamp) {
            if (recordingFailed) {
                return;
            }

            if (startTime === null) {
                startTime = timestamp;
            }

            const elapsed = timestamp - startTime;
            const sceneIndex = Math.min(Math.floor(elapsed / sceneDuration), explainerScenes.length - 1);
            drawExportFrame(sceneIndex, Math.min(elapsed / duration, 1));

            if (elapsed < duration) {
                window.requestAnimationFrame(recordFrame);
            } else {
                recorder.stop();
            }
        }

        window.requestAnimationFrame(recordFrame);
    });

    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9983514520323792"
     crossorigin="anonymous"></script>

    renderScene(activeScene);
}
