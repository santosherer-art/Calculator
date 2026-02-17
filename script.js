// Poems Data
const poems = [
    {
        id: 1,
        title: "പരിഭവം",
        headline: "A fleeting encounter with beauty, left with memories and silent grief",
        image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2427&auto=format&fit=crop",
        content: `കൽപ്പടവിലെവിടെയോ 

കാട്ടു പൂവായി വിരിഞ്ഞ

എന്നെ തിരഞ്ഞെന്തിനു നീ വന്നു 

എന്തിനെന്നെ പ്രണയിച്ചു 

എന്തിനെന്നെ ഇക്കിളിപ്പെടുത്തി 

എന്തിനെന്റെ  മധു നുകർന്നു 

എങ്കിലും പരിഭവം ഇല്ലെനിക്കിന്നോളം 

പരിഭവമൊന്നുമാത്രം 

ഒരു വാക്കുപോലും മൊഴിയാതെ 

ഞാൻ പോലുമറിയാതെ 

എന്നിലെ പൂമ്പൊടികൾ

അടർത്തിയെടുത്തു

കടന്നു കളഞ്ഞ കരിവണ്ടേ  

നിന്നോട് മാത്രം`
    },
    {
        id: 2,
        title: "നിഴൽ",
        headline: "Chasing shadows, longing for dreams that remain forever beyond reach",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2670&auto=format&fit=crop",
        content: `ജാലകപ്പടിയിലൂടെത്തി നോക്കിടുന്ന 
നിഴലേ നിനക്കഴലിന്റെ ഗന്ധം 
അഴലുമായരികിൽ നിൽക്കുമ്പോള കലുവാനാകുമോ നിനക്കീ ജന്മം 
അഴലിന്റെ തോഴനായരികിലെപ്പോഴും പിടയുന്നതെന്തിന് നീ വൃഥാ

ഞാൻ പിടഞ്ഞ
വഴികളിലൂടെന്തിനായി അലയുന്നു നീ..... 
ഞാൻ നനഞ്ഞ പെയ്ത്തു
മഴകളിലെന്തിനു നനയുന്നു നീ.....

നിന്റെ സ്വപ്നങ്ങളിലെ
പട്ടുനൂലിഴകളാവാൻ
കൊതിയുണ്ടെങ്കിലും 
ആവില്ലെനിക്ക് നിന്നെ
ചേർത്തൊന്നു പുണരുവാൻ 
ആവില്ലെനിക്ക് നിന്നെ
ചേർത്തൊന്നു ചുംബിക്കുവാൻ

നിഴലേ അകലുക
നിന്റെ സ്വപ്നങ്ങൾ തേടി 
അഴൽ മാത്രമാണെനിക്ക് സ്വന്തം.......`
    },
    {
        id: 3,
        title: "തിര",
        headline: "Exhausted by waves of life, seeking silence and peace in solitude",
        image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=2626&auto=format&fit=crop",
        content: `തിരകളെണ്ണി ഞാൻ മടുത്തു
തീരത്തിനിയിരിക്കാം
ഇത്തിരിനേരം......
ഓടി മടുത്തെന്റെ
കാലുകൾ
കടമെടുക്കട്ടെ
ഞാനൊരു വെപ്പ് കാൽ.......
കേട്ടു കേൾവികൾ
അലോസരപ്പെടുത്തുന്നു
കാതുകൾ
നിശാബദ്ധതയിലേക്കൊന്നെന്റെ
കാതുകളെ വലിച്ചെറിയട്ടെ.....
തിമിരം ബാധിച്ചെന്റെ
കണ്ണുകൾ ചൂഴ്ന്ന്
കഴുകന്മാർ കൊത്തി വലിച്ചിടട്ടെ.....
വിചിത്രാക്ഷരങ്ങൾ
അടുക്കി കൂട്ടി
നാക്കുപോലും മടുത്തിരിക്കുന്നു
പിഴുതെറിഞ്ഞു മൗനത്തിന്റെ താഴ്വരയിലേക്കൊന്ന്
 പോകണമിന്നെനിക്ക് .....
സ്നേഹിക്കയില്ലിനി
ഞാനൊരിക്കലും
ആത്മാർത്ഥ
സ്നേഹമാണെന്റെ
തോൽവി......`
    },
    // Add more poems here
];

document.addEventListener('DOMContentLoaded', () => {

    // --- Render Poems ---
    const poemsGrid = document.getElementById('poems-grid');
    const modal = document.getElementById('poem-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');

    if (poemsGrid) {
        poems.forEach(poem => {
            const card = document.createElement('div');
            card.className = 'poem-card';
            card.innerHTML = `
                <div>
                    <h3 class="poem-title">${poem.title}</h3>
                    <div class="poem-preview">${poem.content}</div>
                </div>
                <a href="poem-detail.html?id=${poem.id}" class="read-btn">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            `;

            poemsGrid.appendChild(card);
        });
    }

    // --- Modal Logic ---
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // --- Mobile Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Offset for fixed header
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // --- Scroll Reveal Animation ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-text').forEach(el => {
        observer.observe(el);
    });
});
