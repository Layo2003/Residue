if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {
    window.scrollTo(0, 0);

    const mainImage = document.getElementById('mainImage');
    const nextSection = document.getElementById('nextSection');
    const items = document.querySelectorAll('.floating-item');

    const introItem = document.getElementById('item-intro');
    const introLabel = introItem ? introItem.querySelector('.item-label') : null;

    const lotusItem = document.getElementById('item-lotus');
    const lotusLabel = lotusItem ? lotusItem.querySelector('.item-label') : null;
    const detailOverlay = document.getElementById('detailOverlay');
    const detailImage = document.getElementById('detailImage');
    const closeOverlayBtn = document.getElementById('closeOverlayBtn');

    const buddhismItem = document.getElementById('item-buddhism');
    const buddhismLabel = buddhismItem ? buddhismItem.querySelector('.item-label') : null;
    const buddhismOverlay = document.getElementById('buddhismOverlay');
    const buddhismDetailImage = document.getElementById('buddhismDetailImage');
    const buddhismCreditsTrack = document.querySelector('#buddhismCreditsStage .buddhism-credits-track');
    const closeBuddhismBtn = document.getElementById('closeBuddhismBtn');

    const researchBiasItem = document.getElementById('item-research-bias');
    const researchBiasLabel = researchBiasItem ? researchBiasItem.querySelector('.item-label') : null;
    const researchBiasOverlay = document.getElementById('researchBiasOverlay');
    const closeResearchBiasBtn = document.getElementById('closeResearchBiasBtn');
    const smokeSentences = document.querySelectorAll('#researchBiasOverlay .smoke-sentence');
    const smokeHint = document.getElementById('smokeHint');

    const methodologyItem = document.getElementById('item-methodology');
    const methodologyLabel = methodologyItem ? methodologyItem.querySelector('.item-label') : null;
    const methodologyOverlay = document.getElementById('methodologyOverlay');
    const methodologyBody = document.getElementById('methodologyBody');
    const closeMethodologyBtn = document.getElementById('closeMethodologyBtn');
    const methodologyNavItems = document.querySelectorAll('.methodology-nav-item');

    const methodItem = document.getElementById('item-method');
    const methodLabel = methodItem ? methodItem.querySelector('.item-label') : null;
    const methodOverlay = document.getElementById('methodOverlay');
    const closeMethodBtn = document.getElementById('closeMethodBtn');
    const methodGroups = document.querySelectorAll('#methodOverlay .method-group');
    const brokenShipsTrigger = document.querySelector('#methodOverlay [data-method-ref="broken-ships"]');
    const methodBrokenShipsPanel = document.getElementById('methodBrokenShipsPanel');
    const kintsugiTrigger = document.querySelector('#methodOverlay [data-method-ref="kintsugi"]');
    const methodKintsugiPanel = document.getElementById('methodKintsugiPanel');
    const visualRefTrigger = document.querySelector('#methodOverlay [data-method-ref="visual-references"]');
    const methodVisualPanel = document.getElementById('methodVisualPanel');
    const initialQuestionsTrigger = document.querySelector('#methodOverlay [data-method-ref="initial-questions"]');
    const methodQuestionsPanel = document.getElementById('methodQuestionsPanel');
    const keywordsTrigger = document.querySelector('#methodOverlay [data-method-ref="keywords"]');
    const methodKeywordsPanel = document.getElementById('methodKeywordsPanel');
    const visualExperimentTrigger = document.querySelector('#methodOverlay [data-method-ref="visual-experiment"]');
    const methodVisualExperimentPanel = document.getElementById('methodVisualExperimentPanel');
    const initialIdeaTrigger = document.querySelector('#methodOverlay [data-method-ref="initial-idea"]');
    const methodInitialIdeaPanel = document.getElementById('methodInitialIdeaPanel');
    const sketchesTrigger = document.querySelector('#methodOverlay [data-method-ref="sketches"]');
    const methodSketchesPanel = document.getElementById('methodSketchesPanel');
    const materialExperimentsTrigger = document.querySelector('#methodOverlay [data-method-ref="material-experiments"]');
    const methodMaterialExperimentsPanel = document.getElementById('methodMaterialExperimentsPanel');
    const metalFrameTrigger = document.querySelector('#methodOverlay [data-method-ref="metal-frame"]');
    const methodMetalFramePanel = document.getElementById('methodMetalFramePanel');
    const soundTubeTrigger = document.querySelector('#methodOverlay [data-method-ref="sound-tube"]');
    const methodSoundTubePanel = document.getElementById('methodSoundTubePanel');
    const mockUpTrigger = document.querySelector('#methodOverlay [data-method-ref="mock-up"]');
    const methodMockUpPanel = document.getElementById('methodMockUpPanel');
    const makingProcessTrigger = document.querySelector('#methodOverlay [data-method-ref="making-process"]');
    const methodMakingProcessPanel = document.getElementById('methodMakingProcessPanel');
    const exhibitionSketchTrigger = document.querySelector('#methodOverlay [data-method-ref="exhibition-sketch"]');
    const methodExhibitionSketchPanel = document.getElementById('methodExhibitionSketchPanel');

    const methodRefPanels = [
        { trigger: brokenShipsTrigger, panel: methodBrokenShipsPanel },
        { trigger: kintsugiTrigger, panel: methodKintsugiPanel },
        { trigger: visualRefTrigger, panel: methodVisualPanel },
        { trigger: initialQuestionsTrigger, panel: methodQuestionsPanel },
        { trigger: keywordsTrigger, panel: methodKeywordsPanel },
        { trigger: visualExperimentTrigger, panel: methodVisualExperimentPanel },
        { trigger: initialIdeaTrigger, panel: methodInitialIdeaPanel },
        { trigger: sketchesTrigger, panel: methodSketchesPanel },
        { trigger: materialExperimentsTrigger, panel: methodMaterialExperimentsPanel },
        { trigger: metalFrameTrigger, panel: methodMetalFramePanel },
        { trigger: soundTubeTrigger, panel: methodSoundTubePanel },
        { trigger: mockUpTrigger, panel: methodMockUpPanel },
        { trigger: makingProcessTrigger, panel: methodMakingProcessPanel },
        { trigger: exhibitionSketchTrigger, panel: methodExhibitionSketchPanel }
    ];

    const installationItem = document.getElementById('item-installation');
    const installationLabel = installationItem ? installationItem.querySelector('.item-label') : null;
    const installationOverlay = document.getElementById('installationOverlay');
    const installationImage = document.getElementById('installationImage');
    const installationCaptionWrap = document.getElementById('installationCaptionWrap');
    const installationCaptionImage = document.getElementById('installationCaptionImage');
    const captionHint = document.getElementById('captionHint');
    const closeInstallationBtn = document.getElementById('closeInstallationBtn');
    const photosBtn = document.getElementById('photosBtn');

    const photosOverlay = document.getElementById('photosOverlay');
    const photosScrollTrack = document.getElementById('photosScrollTrack');
    const closePhotosBtn = document.getElementById('closePhotosBtn');
    const photoCards = Array.from(document.querySelectorAll('#photosScrollTrack .photo-card'));
    const photoFullscreenView = document.getElementById('photoFullscreenView');
    const photoFullscreenImg = document.getElementById('photoFullscreenImg');

    const introAudio = new Audio('content/intro.mp3');
    introAudio.loop = false;

    const lotusAudio = new Audio('content/audio1.mp3');
    lotusAudio.loop = true;

    const buddhismAudio = new Audio('content/audio2.mp3');
    buddhismAudio.loop = true;

    const drippingAudio = new Audio('content/dripping.mp3');
    drippingAudio.loop = true;

    const SMOKE_HOLD_MS = 9000;
    const SMOKE_FADE_MS = 2500;
    let currentSmokeIndex = 0;
    const smokeTimers = new Map();
    let isCaptionVisible = false;
    let captionClearTimer = null;
    let detailClearTimer = null;
    let buddhismClearTimer = null;
    let installationClearTimer = null;
    let fullscreenClearTimer = null;
    let photoScrollRafId = null;
    let isPhotoFullscreenOpen = false;
    let activePhotoIndex = 0;
    let lastWheelSwitchTime = 0;
    const WHEEL_COOLDOWN_MS = 380;
    let isDropping = false;

    function scrollToSecondScreen() {
        document.body.classList.add('allow-scroll');
        document.documentElement.style.overflowY = 'auto';
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
        }
    }

    if (mainImage) {
        mainImage.addEventListener('click', () => {
            if (isDropping) return;
            isDropping = true;

            mainImage.src = 'content/drop.svg';
            mainImage.classList.add('drop-animation');

            scrollToSecondScreen();

            setTimeout(() => {
                const rect = mainImage.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                mainImage.classList.add('burst-pop');
                createBurstParticles(centerX, centerY, 35);

                setTimeout(() => {
                    explodeItems();
                }, 200);
            }, 800);
        });
    }

    function explodeItems() {
        items.forEach((item) => {
            const posX = item.getAttribute('data-pos-x');
            const posY = item.getAttribute('data-pos-y');

            item.style.opacity = '1';
            item.style.transform = `translate(calc(-50% + ${posX}vw), calc(-50% + ${posY}vh)) scale(1)`;

            setTimeout(() => {
                item.classList.add('settled');
                item.classList.add('exploded');
            }, 1200);
        });
    }

    function createBurstParticles(x, y, count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            document.body.appendChild(particle);

            const size = Math.random() * 20 + 12;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 220 + 80;
            const destinationX = Math.cos(angle) * distance;
            const destinationY = Math.sin(angle) * distance;

            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;

            const animation = particle.animate([
                { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
                { transform: `translate(calc(-50% + ${destinationX}px), calc(-50% + ${destinationY}px)) scale(0.2)`, opacity: 0 }
            ], {
                duration: Math.random() * 500 + 500,
                easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)',
                fill: 'forwards'
            });

            animation.onfinish = () => particle.remove();
        }
    }

    function safePlayAudio(audioEl) {
        if (!audioEl) return;
        audioEl.currentTime = 0;
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch((err) => {
                console.warn('Audio playback failed:', err);
            });
        }
    }

    function stopAudio(audioEl) {
        if (!audioEl) return;
        audioEl.pause();
        audioEl.currentTime = 0;
    }

    function stopIntroAudio() {
        stopAudio(introAudio);
        if (introItem) {
            introItem.classList.remove('is-playing');
        }
    }

    function toggleIntroAudio() {
        if (!introAudio.paused) {
            stopIntroAudio();
            return;
        }
        if (introItem) {
            introItem.classList.add('is-playing');
        }
        safePlayAudio(introAudio);
    }

    introAudio.addEventListener('ended', () => {
        if (introItem) {
            introItem.classList.remove('is-playing');
        }
    });

    function syncSoundTubeAudio() {
        const isSoundTubeOpen = Boolean(
            methodOverlay &&
            methodOverlay.classList.contains('active') &&
            methodSoundTubePanel &&
            methodSoundTubePanel.classList.contains('is-visible')
        );

        if (isSoundTubeOpen) {
            safePlayAudio(drippingAudio);
        } else {
            stopAudio(drippingAudio);
        }
    }

    function openLotusOverlay() {
        if (!detailOverlay || !detailImage) return;
        if (detailClearTimer) {
            clearTimeout(detailClearTimer);
            detailClearTimer = null;
        }
        stopIntroAudio();
        detailImage.src = 'content/Lotus.svg';
        detailOverlay.classList.add('active');
        safePlayAudio(lotusAudio);
    }

    function closeLotusOverlay() {
        if (!detailOverlay) return;
        detailOverlay.classList.remove('active');
        stopAudio(lotusAudio);

        if (detailClearTimer) clearTimeout(detailClearTimer);
        detailClearTimer = setTimeout(() => {
            if (!detailOverlay.classList.contains('active') && detailImage) {
                detailImage.src = '';
            }
        }, 500);
    }

    function restartBuddhismCredits() {
        if (!buddhismOverlay || !buddhismCreditsTrack) return;
        buddhismOverlay.classList.remove('is-credits-running');
        buddhismCreditsTrack.style.animation = 'none';
        void buddhismCreditsTrack.offsetWidth;
        buddhismCreditsTrack.style.animation = '';
        buddhismOverlay.classList.add('is-credits-running');
    }

    function openBuddhismOverlay() {
        if (!buddhismOverlay || !buddhismDetailImage) return;
        if (buddhismClearTimer) {
            clearTimeout(buddhismClearTimer);
            buddhismClearTimer = null;
        }
        stopIntroAudio();
        buddhismDetailImage.src = 'content/buddhism.svg';
        buddhismOverlay.classList.add('active');
        restartBuddhismCredits();
        safePlayAudio(buddhismAudio);
    }

    function closeBuddhismOverlay() {
        if (!buddhismOverlay) return;
        buddhismOverlay.classList.remove('active', 'is-credits-running');
        stopAudio(buddhismAudio);

        if (buddhismClearTimer) clearTimeout(buddhismClearTimer);
        buddhismClearTimer = setTimeout(() => {
            if (!buddhismOverlay.classList.contains('active') && buddhismDetailImage) {
                buddhismDetailImage.src = '';
            }
        }, 500);
    }

    function clearSentenceTimers(sentence) {
        const timers = smokeTimers.get(sentence);
        if (timers) {
            clearTimeout(timers.fadeTimer);
            clearTimeout(timers.resetTimer);
            smokeTimers.delete(sentence);
        }
    }

    function resetAllSmokeSentences() {
        smokeSentences.forEach((sentence) => {
            clearSentenceTimers(sentence);
            sentence.classList.remove('is-visible', 'is-fading');
        });
        currentSmokeIndex = 0;
        if (smokeHint) {
            smokeHint.textContent = 'CLICK ANYWHERE · DRIFT INTO SMOKE';
        }
    }

    function triggerNextSmokeSentence() {
        if (!smokeSentences.length) return;

        const sentence = smokeSentences[currentSmokeIndex];
        clearSentenceTimers(sentence);

        sentence.classList.remove('is-fading', 'is-visible');
        void sentence.offsetWidth;
        sentence.classList.add('is-visible');

        const nextNumber = currentSmokeIndex + 1;
        if (smokeHint) {
            smokeHint.textContent = `${nextNumber} / ${smokeSentences.length} · DISSOLVING INTO SMOKE`;
        }

        const fadeTimer = setTimeout(() => {
            sentence.classList.remove('is-visible');
            sentence.classList.add('is-fading');
        }, SMOKE_HOLD_MS);

        const resetTimer = setTimeout(() => {
            sentence.classList.remove('is-fading');
            smokeTimers.delete(sentence);
        }, SMOKE_HOLD_MS + SMOKE_FADE_MS);

        smokeTimers.set(sentence, { fadeTimer, resetTimer });

        currentSmokeIndex = (currentSmokeIndex + 1) % smokeSentences.length;
    }

    function openResearchBiasOverlay() {
        if (!researchBiasOverlay) return;
        stopIntroAudio();
        resetAllSmokeSentences();
        researchBiasOverlay.classList.add('active');
    }

    function closeResearchBiasOverlay() {
        if (!researchBiasOverlay) return;
        researchBiasOverlay.classList.remove('active');
        resetAllSmokeSentences();
    }

    function resetMethodologyView() {
        methodologyNavItems.forEach((item) => item.classList.remove('is-active'));
        if (methodologyBody) {
            methodologyBody.classList.remove('has-section', 'show-buddhism', 'show-lotus', 'show-pods');
        }
    }

    function openMethodologyOverlay() {
        if (!methodologyOverlay) return;
        stopIntroAudio();
        resetMethodologyView();
        methodologyOverlay.classList.add('active');
    }

    function closeMethodologyOverlay() {
        if (!methodologyOverlay) return;
        methodologyOverlay.classList.remove('active');
        resetMethodologyView();
    }

    function setActiveMethodRefPanel(targetPanel) {
        methodRefPanels.forEach(({ trigger, panel }) => {
            if (!panel) return;
            const isTarget = panel === targetPanel;
            const nextVisible = isTarget ? !panel.classList.contains('is-visible') : false;
            panel.classList.toggle('is-visible', nextVisible);
            if (trigger) {
                trigger.classList.toggle('is-active', nextVisible);
            }
        });
        syncSoundTubeAudio();
    }

    function resetMethodDetailPanel() {
        methodRefPanels.forEach(({ trigger, panel }) => {
            if (trigger) {
                trigger.classList.remove('is-active');
            }
            if (panel) {
                panel.classList.remove('is-visible');
            }
        });
        syncSoundTubeAudio();
    }

    function resetMethodSublists() {
        methodGroups.forEach((group) => {
            group.classList.remove('is-open');
            const btn = group.querySelector('.method-parent-btn');
            if (btn) {
                btn.setAttribute('aria-expanded', 'false');
            }
        });
        resetMethodDetailPanel();
    }

    function openMethodOverlay() {
        if (!methodOverlay) return;
        stopIntroAudio();
        resetMethodSublists();
        methodOverlay.scrollTop = 0;
        methodOverlay.classList.add('active');
    }

    function closeMethodOverlay() {
        if (!methodOverlay) return;
        methodOverlay.classList.remove('active');
        resetMethodSublists();
    }

    function hideInstallationCaption() {
        isCaptionVisible = false;
        if (installationCaptionWrap) {
            installationCaptionWrap.classList.remove('active');
        }
        if (captionHint) {
            captionHint.classList.remove('is-hidden');
        }
        if (captionClearTimer) clearTimeout(captionClearTimer);
        captionClearTimer = setTimeout(() => {
            if (!isCaptionVisible && installationCaptionImage) {
                installationCaptionImage.src = '';
            }
        }, 400);
    }

    function showInstallationCaption() {
        if (!installationCaptionWrap || !installationCaptionImage) return;
        if (captionClearTimer) {
            clearTimeout(captionClearTimer);
            captionClearTimer = null;
        }
        isCaptionVisible = true;
        installationCaptionImage.src = 'content/caption.png';
        installationCaptionWrap.classList.add('active');
        if (captionHint) {
            captionHint.classList.add('is-hidden');
        }
    }

    function openInstallationOverlay() {
        if (!installationOverlay || !installationImage) return;
        if (installationClearTimer) {
            clearTimeout(installationClearTimer);
            installationClearTimer = null;
        }
        stopIntroAudio();
        hideInstallationCaption();
        installationImage.src = 'content/work1.png';
        installationOverlay.classList.add('active');
    }

    function closeInstallationOverlay() {
        if (!installationOverlay) return;
        installationOverlay.classList.remove('active');
        closePhotosOverlay();
        hideInstallationCaption();

        if (installationClearTimer) clearTimeout(installationClearTimer);
        installationClearTimer = setTimeout(() => {
            if (!installationOverlay.classList.contains('active') && installationImage) {
                installationImage.src = '';
            }
        }, 500);
    }

    function updatePhotoFocusScale() {
        if (!photoCards.length) return;
        const viewportCenterY = window.innerHeight * 0.5;
        const maxDistance = window.innerHeight * 0.48;

        photoCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const cardCenterY = rect.top + rect.height * 0.5;
            const distance = Math.abs(viewportCenterY - cardCenterY);
            const closeness = Math.max(0, 1 - distance / maxDistance);

            const scale = 0.84 + closeness * 0.58;
            const opacity = 0.6 + closeness * 0.4;

            card.style.transform = `scale(${scale.toFixed(3)})`;
            card.style.opacity = opacity.toFixed(3);
        });
    }

    function schedulePhotoFocusUpdate() {
        if (photoScrollRafId) return;
        photoScrollRafId = requestAnimationFrame(() => {
            updatePhotoFocusScale();
            photoScrollRafId = null;
        });
    }

    function scrollCardToCenter(index) {
        if (!photosScrollTrack || !photoCards[index]) return;
        const card = photoCards[index];
        const trackHeight = photosScrollTrack.clientHeight;
        const cardTop = card.offsetTop;
        const cardHeight = card.offsetHeight;
        const targetScrollTop = cardTop - (trackHeight - cardHeight) * 0.5;
        photosScrollTrack.scrollTo({
            top: Math.max(0, targetScrollTop),
            behavior: 'auto'
        });
        requestAnimationFrame(() => {
            updatePhotoFocusScale();
        });
    }

    function getCardSrc(index) {
        const card = photoCards[index];
        if (!card) return '';
        const img = card.querySelector('.photo-card-img');
        return img ? (img.currentSrc || img.getAttribute('src') || '') : '';
    }

    function showPhotoAtIndex(index) {
        if (!photoCards.length || !photoFullscreenView || !photoFullscreenImg) return;
        if (fullscreenClearTimer) {
            clearTimeout(fullscreenClearTimer);
            fullscreenClearTimer = null;
        }
        const total = photoCards.length;
        activePhotoIndex = ((index % total) + total) % total;
        const src = getCardSrc(activePhotoIndex);
        if (!src) return;

        isPhotoFullscreenOpen = true;
        photoFullscreenImg.src = src;
        photoFullscreenView.classList.add('active');
        scrollCardToCenter(activePhotoIndex);
    }

    function closePhotoFullscreen() {
        if (!photoFullscreenView) return;
        isPhotoFullscreenOpen = false;
        photoFullscreenView.classList.remove('active');
        if (fullscreenClearTimer) clearTimeout(fullscreenClearTimer);
        fullscreenClearTimer = setTimeout(() => {
            if (!isPhotoFullscreenOpen && photoFullscreenImg) {
                photoFullscreenImg.src = '';
            }
        }, 300);
    }

    function openPhotosOverlay() {
        if (!photosOverlay) return;
        hideInstallationCaption();
        closePhotoFullscreen();
        activePhotoIndex = 0;
        photosOverlay.classList.add('active');

        if (photosScrollTrack) {
            photosScrollTrack.scrollTop = 0;
        }
        requestAnimationFrame(() => {
            updatePhotoFocusScale();
        });
    }

    function closePhotosOverlay() {
        if (!photosOverlay) return;
        closePhotoFullscreen();
        photosOverlay.classList.remove('active');
    }

    if (introLabel) {
        introLabel.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleIntroAudio();
        });
    }

    if (lotusLabel) {
        lotusLabel.addEventListener('click', (e) => {
            e.stopPropagation();
            openLotusOverlay();
        });
    }

    if (closeOverlayBtn) {
        closeOverlayBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeLotusOverlay();
        });
    }

    if (buddhismLabel) {
        buddhismLabel.addEventListener('click', (e) => {
            e.stopPropagation();
            openBuddhismOverlay();
        });
    }

    if (closeBuddhismBtn) {
        closeBuddhismBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeBuddhismOverlay();
        });
    }

    if (researchBiasLabel) {
        researchBiasLabel.addEventListener('click', (e) => {
            e.stopPropagation();
            openResearchBiasOverlay();
        });
    }

    if (researchBiasOverlay) {
        researchBiasOverlay.addEventListener('click', () => {
            if (!researchBiasOverlay.classList.contains('active')) return;
            triggerNextSmokeSentence();
        });
    }

    if (closeResearchBiasBtn) {
        closeResearchBiasBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeResearchBiasOverlay();
        });
    }

    if (methodologyLabel) {
        methodologyLabel.addEventListener('click', (e) => {
            e.stopPropagation();
            openMethodologyOverlay();
        });
    }

    methodologyNavItems.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isAlreadyActive = btn.classList.contains('is-active');
            methodologyNavItems.forEach((item) => item.classList.remove('is-active'));

            if (methodologyBody) {
                methodologyBody.classList.remove('has-section', 'show-buddhism', 'show-lotus', 'show-pods');
            }

            if (isAlreadyActive) {
                return;
            }

            const section = btn.dataset.methodSection;
            btn.classList.add('is-active');

            if (methodologyBody && (section === 'buddhism' || section === 'lotus' || section === 'seed-pod')) {
                methodologyBody.classList.add('has-section');
                if (section === 'buddhism') {
                    methodologyBody.classList.add('show-buddhism');
                } else if (section === 'lotus') {
                    methodologyBody.classList.add('show-lotus');
                } else if (section === 'seed-pod') {
                    methodologyBody.classList.add('show-pods');
                }
            }
        });
    });

    if (closeMethodologyBtn) {
        closeMethodologyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMethodologyOverlay();
        });
    }

    if (methodLabel) {
        methodLabel.addEventListener('click', (e) => {
            e.stopPropagation();
            openMethodOverlay();
        });
    }

    methodGroups.forEach((group) => {
        const parentBtn = group.querySelector('.method-parent-btn');
        if (!parentBtn) return;

        parentBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const willOpen = !group.classList.contains('is-open');
            group.classList.toggle('is-open', willOpen);
            parentBtn.setAttribute('aria-expanded', String(willOpen));
        });
    });

    methodRefPanels.forEach(({ trigger, panel }) => {
        if (!trigger || !panel) return;
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            setActiveMethodRefPanel(panel);
        });
    });

    if (closeMethodBtn) {
        closeMethodBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMethodOverlay();
        });
    }

    if (installationLabel) {
        installationLabel.addEventListener('click', (e) => {
            e.stopPropagation();
            openInstallationOverlay();
        });
    }

    if (photosBtn) {
        photosBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openPhotosOverlay();
        });
    }

    photoCards.forEach((card, index) => {
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            showPhotoAtIndex(index);
        });
    });

    if (photoFullscreenView) {
        photoFullscreenView.addEventListener('click', (e) => {
            e.stopPropagation();
            closePhotoFullscreen();
        });

        photoFullscreenView.addEventListener('wheel', (e) => {
            if (!isPhotoFullscreenOpen) return;
            if (!photosOverlay || !photosOverlay.classList.contains('active')) return;

            e.preventDefault();
            e.stopPropagation();

            const now = Date.now();
            if (now - lastWheelSwitchTime < WHEEL_COOLDOWN_MS) return;

            const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
            if (Math.abs(delta) < 8) return;

            lastWheelSwitchTime = now;
            if (delta > 0) {
                showPhotoAtIndex(activePhotoIndex + 1);
            } else {
                showPhotoAtIndex(activePhotoIndex - 1);
            }
        }, { passive: false });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' && isPhotoFullscreenOpen && photosOverlay && photosOverlay.classList.contains('active')) {
            e.preventDefault();
            showPhotoAtIndex(activePhotoIndex + 1);
            return;
        }

        if (e.key === 'ArrowUp' && isPhotoFullscreenOpen && photosOverlay && photosOverlay.classList.contains('active')) {
            e.preventDefault();
            showPhotoAtIndex(activePhotoIndex - 1);
            return;
        }

        if (e.key === 'Escape') {
            if (isPhotoFullscreenOpen) {
                e.preventDefault();
                closePhotoFullscreen();
            } else if (photosOverlay && photosOverlay.classList.contains('active')) {
                e.preventDefault();
                closePhotosOverlay();
            } else if (methodOverlay && methodOverlay.classList.contains('active')) {
                e.preventDefault();
                closeMethodOverlay();
            } else if (methodologyOverlay && methodologyOverlay.classList.contains('active')) {
                e.preventDefault();
                closeMethodologyOverlay();
            } else if (researchBiasOverlay && researchBiasOverlay.classList.contains('active')) {
                e.preventDefault();
                closeResearchBiasOverlay();
            } else if (buddhismOverlay && buddhismOverlay.classList.contains('active')) {
                e.preventDefault();
                closeBuddhismOverlay();
            } else if (installationOverlay && installationOverlay.classList.contains('active')) {
                e.preventDefault();
                closeInstallationOverlay();
            } else if (detailOverlay && detailOverlay.classList.contains('active')) {
                e.preventDefault();
                closeLotusOverlay();
            }
        }
    });

    if (closePhotosBtn) {
        closePhotosBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isPhotoFullscreenOpen) {
                closePhotoFullscreen();
            } else {
                closePhotosOverlay();
            }
        });
    }

    if (photosScrollTrack) {
        photosScrollTrack.addEventListener('scroll', schedulePhotoFocusUpdate, { passive: true });
    }

    window.addEventListener('resize', schedulePhotoFocusUpdate);

    if (installationOverlay) {
        installationOverlay.addEventListener('click', () => {
            if (!installationOverlay.classList.contains('active')) return;
            if (isCaptionVisible) {
                hideInstallationCaption();
            } else {
                showInstallationCaption();
            }
        });
    }

    if (closeInstallationBtn) {
        closeInstallationBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeInstallationOverlay();
        });
    }
});