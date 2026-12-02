/**
 * ==========================================================================
 * SCRIPT DE INTERATIVIDADE - NAIL DESIGNER STUDIO
 * Funcionalidades: Menu Mobile, Modal VIP, Flip Cards 3D, Lightbox,
 * Máscara de Telefone e Redirecionamento Dinâmico para WhatsApp
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const brandLabel = document.body.dataset.brand || 'nosso Studio';
    const whatsappGreeting = document.body.dataset.greeting || brandLabel;
    const whatsappNumber = (document.body.dataset.whatsapp || '').replace(/\D/g, '');

    // ----------------------------------------------------------------------
    // 01. NAVEGAÇÃO & MENU MOBILE DRAWER
    // ----------------------------------------------------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const closeDrawerLinks = document.querySelectorAll('.close-drawer');

    function toggleDrawer(open) {
        if (!mobileDrawer || !drawerBackdrop || !mobileToggle) return;
        const isOpen = open !== undefined ? open : !mobileDrawer.classList.contains('active');
        mobileDrawer.classList.toggle('active', isOpen);
        drawerBackdrop.classList.toggle('active', isOpen);
        mobileToggle.classList.toggle('active', isOpen);
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => toggleDrawer());
    }

    if (drawerBackdrop) {
        drawerBackdrop.addEventListener('click', () => toggleDrawer(false));
    }

    closeDrawerLinks.forEach(link => {
        link.addEventListener('click', () => toggleDrawer(false));
    });

    // ----------------------------------------------------------------------
    // 02. MODAL DE AGENDAMENTO VIP & SELEÇÃO AUTOMÁTICA DE PROCEDIMENTO
    // ----------------------------------------------------------------------
    const bookingModal = document.getElementById('bookingModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const tablePriceBtns = document.querySelectorAll('.table-price-btn');
    const clientNameInput = document.getElementById('clientName');
    const procedureSelect = document.getElementById('procedureType');

    function openModal(selectedProcedure) {
        if (mobileDrawer && mobileDrawer.classList.contains('active')) {
            toggleDrawer(false);
        }

        if (selectedProcedure && procedureSelect) {
            procedureSelect.value = selectedProcedure;
        }

        if (!bookingModal) return;
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            if (clientNameInput) clientNameInput.focus();
        }, 150);
    }

    function closeModal() {
        if (!bookingModal) return;
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    tablePriceBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const procedure = btn.getAttribute('data-procedure');
            openModal(procedure);
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (bookingModal) {
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeModal();
            }
        });
    }

    // ----------------------------------------------------------------------
    // 03. CONTROLE DE 3D FLIP CARDS DA TABELA DE PREÇOS
    // ----------------------------------------------------------------------
    const flipCards = document.querySelectorAll('.flip-card');

    flipCards.forEach(card => {
        const triggerBtn = card.querySelector('.btn-flip-trigger');
        const backBtn = card.querySelector('.btn-card-back');

        if (triggerBtn) {
            triggerBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                flipCards.forEach(otherCard => {
                    if (otherCard !== card) {
                        otherCard.classList.remove('is-flipped');
                    }
                });
                card.classList.toggle('is-flipped');
            });
        }

        if (backBtn) {
            backBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                card.classList.remove('is-flipped');
            });
        }
    });

    // ----------------------------------------------------------------------
    // 04. LIGHTBOX MODAL PARA FOTOS DA GALERIA
    // ----------------------------------------------------------------------
    const galleryLightbox = document.getElementById('galleryLightbox');
    const closeLightboxBtn = document.getElementById('closeLightboxBtn');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const galleryCards = document.querySelectorAll('.gallery-card');

    function openLightbox(imgSrc, captionText) {
        if (!galleryLightbox || !lightboxImg) return;
        lightboxImg.src = imgSrc;
        lightboxImg.alt = captionText || 'Foto da Galeria de Unhas';
        if (lightboxCaption) lightboxCaption.textContent = captionText || '';
        galleryLightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!galleryLightbox) return;
        galleryLightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            if (lightboxImg) lightboxImg.src = '';
        }, 300);
    }

    galleryCards.forEach(card => {
        card.addEventListener('click', () => {
            const fullImg = card.getAttribute('data-full-img');
            const caption = card.getAttribute('data-caption');
            if (fullImg) openLightbox(fullImg, caption);
        });
    });

    if (closeLightboxBtn) {
        closeLightboxBtn.addEventListener('click', closeLightbox);
    }

    if (galleryLightbox) {
        galleryLightbox.addEventListener('click', (e) => {
            if (e.target === galleryLightbox) {
                closeLightbox();
            }
        });
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (bookingModal && bookingModal.classList.contains('active')) closeModal();
            if (mobileDrawer && mobileDrawer.classList.contains('active')) toggleDrawer(false);
            if (galleryLightbox && galleryLightbox.classList.contains('active')) closeLightbox();
        }
    });

    // ----------------------------------------------------------------------
    // 05. MÁSCARA DINÂMICA DE WHATSAPP / TELEFONE: (XX) 9XXXX-XXXX
    // ----------------------------------------------------------------------
    const phoneInput = document.getElementById('clientPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);

            let formatted = '';
            if (value.length > 0) {
                formatted = '(' + value.substring(0, 2);
            }
            if (value.length > 2) {
                formatted += ') ' + value.substring(2, 7);
            }
            if (value.length > 7) {
                formatted += '-' + value.substring(7, 11);
            }
            e.target.value = formatted;
        });
    }

    // ----------------------------------------------------------------------
    // 06. ENVIO E FORMATAÇÃO DE MENSAGEM NO WHATSAPP
    // ----------------------------------------------------------------------
    const bookingForm = document.getElementById('bookingForm');
    const toast = document.getElementById('toastNotification');

    function showToast(message) {
        if (!toast) return;
        const span = toast.querySelector('span');
        if (span) span.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('clientName').value.trim();
            const phone = document.getElementById('clientPhone').value.trim();
            const procedure = document.getElementById('procedureType').value;
            const preferredTime = document.getElementById('preferredTime').value.trim();

            if (!name || !phone || !procedure) {
                alert('Por favor, preencha todos os campos obrigatórios (*).');
                return;
            }

            let textMessage = `Olá, ${whatsappGreeting}! Tudo bem? Me chamo *${name}* e gostaria de informações para *${procedure}*.`;

            if (preferredTime) {
                textMessage += ` Gostaria de saber se há disponibilidade para *${preferredTime}*?`;
            } else {
                textMessage += ` Quais são os próximos horários disponíveis na agenda?`;
            }

            const whatsappMessage = encodeURIComponent(textMessage);
            showToast(`✨ Redirecionando para o WhatsApp de ${brandLabel}...`);

            setTimeout(() => {
                if (whatsappNumber) {
                    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`;
                    window.open(whatsappUrl, '_blank');
                }
                closeModal();
                bookingForm.reset();
            }, 600);
        });
    }

    // ----------------------------------------------------------------------
    // 07. ELEVAÇÃO DO CABEÇALHO NO SCROLL
    // ----------------------------------------------------------------------
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.style.boxShadow = '0 10px 30px rgba(42, 27, 26, 0.08)';
                header.style.backgroundColor = 'rgba(252, 249, 247, 0.96)';
            } else {
                header.style.boxShadow = 'none';
                header.style.backgroundColor = 'rgba(252, 249, 247, 0.88)';
            }
        }, { passive: true });
    }
});
