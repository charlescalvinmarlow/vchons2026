const canHover = () => window.matchMedia('(hover: hover)').matches;

const uts = document.getElementById('utsP');
const visual = document.getElementById('visualP');
const comm = document.getElementById('communicationP');
const honours = document.getElementById('honoursP');
const showcase = document.getElementById('showcaseP');
const year = document.getElementById('yearP');
const extra = document.getElementById('extra-textP')

const anja = document.getElementById('anja');
const arkie = document.getElementById('arkie');
const chantelle = document.getElementById('chantelle');
const charles = document.getElementById('charles');
const charli = document.getElementById('charli');
const cheylon = document.getElementById('cheylon');
const daniel = document.getElementById('daniel');
const elaine = document.getElementById('elaine');
const ellie = document.getElementById('ellie');
const jade = document.getElementById('jade');
const james = document.getElementById('james');
const jenn = document.getElementById('jenn');
const jessie = document.getElementById('jessie');
const jie = document.getElementById('jie');
const joe = document.getElementById('joe');
const joel = document.getElementById('joel');
const jom = document.getElementById('jom');
const katie = document.getElementById('katie');
const kaya = document.getElementById('kaya');
const kk = document.getElementById('kk');
const lucien = document.getElementById('lucien');
const mac = document.getElementById('mac');
const pat = document.getElementById('pat');
const shu = document.getElementById('shu');

const sophie = document.getElementById('sophie');
const tom = document.getElementById('tom');

function resetText() {
    uts.innerHTML = "UTS";
    visual.innerHTML = "VISUAL"
    comm.innerHTML = "COMMUNICATION"
    honours.innerHTML = "HONOURS"
    showcase.innerHTML = "SHOWCASE"
    year.innerHTML = "2026"
    extra.innerHTML = ""
}

anja.addEventListener("mouseover", (event) => {
    addText('', 'ANJA', 'CLAUSIUS', '', 'DIGITAL', 'DISEMBODIMENT', '')
})
anja.addEventListener("mouseout", (event) => {
    resetText();
})

arkie.addEventListener("mouseover", (event) => {
    addText('', 'ARKIE', 'THOMAS', '', 'WEIRD', 'GIRLS', '')
})
arkie.addEventListener("mouseout", (event) => {
    resetText();
})

chantelle.addEventListener("mouseover", (event) => {
    addText('CHANTELLE', 'CORTEZ', 'MAGLALANG', '', 'TANIM:', 'TRACING ROOTS TO A', 'PLANTLY ATTENTION')
})
chantelle.addEventListener("mouseout", (event) => {
    resetText();
})

charles.addEventListener("mouseover", (event) => {
    addText('CHARLES', 'MARLOW', '', '', 'FOREST', 'OF THE', '.CLOUD')
})
charles.addEventListener("mouseout", (event) => {
    resetText();
})

charli.addEventListener("mouseover", (event) => {
    addText('CHARLI', 'KRITE', '', 'OBJECTS', 'OF INTEREST', '', '')
})
charli.addEventListener("mouseout", (event) => {
    resetText();
})

cheylon.addEventListener("mouseover", (event) => {
    addText('', 'CHEYLON', 'DEVINE', '', 'VESTIGES', 'OF THE SEA', '')
})
cheylon.addEventListener("mouseout", (event) => {
    resetText();
})

daniel.addEventListener("mouseover", (event) => {
    addText('', 'DANIEL', 'SJÖGREN', '', 'EVERYTHING', 'GOES', '')
})
daniel.addEventListener("mouseout", (event) => {
    resetText();
})

elaine.addEventListener("mouseover", (event) => {
    addText('', 'ELAINE', 'CABANSAG', '', 'PLAYGROUND', '', '')
})
elaine.addEventListener("mouseout", (event) => {
    resetText();
})

ellie.addEventListener("mouseover", (event) => {
    addText('', 'ELLIE', 'JIYOON', 'PARK', '', 'THE WORDS', 'HE LEFT')
})
ellie.addEventListener("mouseout", (event) => {
    resetText();
})

jade.addEventListener("mouseover", (event) => {
    addText('JADE', 'YEO', '', 'DIAGNOSING', 'BIAS', '', '')
})
jade.addEventListener("mouseout", (event) => {
    resetText();
})

james.addEventListener("mouseover", (event) => {
    addText('JAMES', 'CAMPBELL', '', 'THE', 'BARRIER', '', '')
})
james.addEventListener("mouseout", (event) => {
    resetText();
})

jenn.addEventListener("mouseover", (event) => {
    addText('JENN', 'SHU', '', 'TYPOLOGY', 'OF', 'OSCILLATION', '')
})
jenn.addEventListener("mouseout", (event) => {
    resetText();
})

jessie.addEventListener("mouseover", (event) => {
    addText('JESSIE', 'HUA', '', 'THE TALES', 'OF', 'HOFFMAN', '')
})
jessie.addEventListener("mouseout", (event) => {
    resetText();
})

jie.addEventListener("mouseover", (event) => {
    addText('JIE', 'YIN', '', 'TRISKELION', '', '', '')
})
jie.addEventListener("mouseout", (event) => {
    resetText();
})

joe.addEventListener("mouseover", (event) => {
    addText('JOSEPH', 'MATTHEW', 'PALMERO', '', 'BUDOTS', 'IS SERIOUS', 'DANCE MUSIC')
})
joe.addEventListener("mouseout", (event) => {
    resetText();
})

joel.addEventListener("mouseover", (event) => {
    addText('JOEL', 'BREVIG', '', 'SICKDAY', '2026', '', '')
})
joel.addEventListener("mouseout", (event) => {
    resetText();
})

jom.addEventListener("mouseover", (event) => {
    addText('JOM', 'SON', '', 'CROAK', '', '', '')
})
jom.addEventListener("mouseout", (event) => {
    resetText();
})

katie.addEventListener("mouseover", (event) => {
    addText('KATIE', 'BAYNE', '', 'HEALING THE', 'INTERNET,', 'BIT BY', 'BIT')
})
katie.addEventListener("mouseout", (event) => {
    resetText();
})

kaya.addEventListener("mouseover", (event) => {
    addText('KAYA', 'TRANTER', '', 'FUTURE', 'FRAMES', '', '')
})
kaya.addEventListener("mouseout", (event) => {
    resetText();
})

kk.addEventListener("mouseover", (event) => {
    addText('KK', 'PATEL', '', 'OUT', 'OF', 'LINE', '')
})
kk.addEventListener("mouseout", (event) => {
    resetText();
})

lucien.addEventListener("mouseover", (event) => {
    addText('LUCIEN', 'YUMRU', '', 'WITH ME', 'THROUGH THE', 'TAILWIND', '')
})
lucien.addEventListener("mouseout", (event) => {
    resetText();
})

mac.addEventListener("mouseover", (event) => {
    addText('MACKENZIE', 'JOYNER', '', 'HERE', 'AND', 'GONE', '')
})
mac.addEventListener("mouseout", (event) => {
    resetText();
})

pat.addEventListener("mouseover", (event) => {
    addText('PATRICK', 'BAKER', '', 'PERSONAOS', '', '', '')
})
pat.addEventListener("mouseout", (event) => {
    resetText();
})

shu.addEventListener("mouseover", (event) => {
    addText('SHU', 'CAI', '', 'MENAGERIE', '', '', '')
})
shu.addEventListener("mouseout", (event) => {
    resetText();
})


sophie.addEventListener("mouseover", (event) => {
    addText('SOPHIE', 'ZHANG', '', 'AN INDEX', 'OF MEMORY', '', '')
})
sophie.addEventListener("mouseout", (event) => {
    resetText();
})

tom.addEventListener("mouseover", (event) => {
    addText('TOM', 'HOUSTON', '', 'ARE YOU', 'MY TWIN?', '', '')
})
tom.addEventListener("mouseout", (event) => {
    resetText();
})


function addText(one, two, three, four, five, six, seven) {
    // check if the device has hover and exit if it doesn't
    if (!canHover()) return;
    
    uts.innerHTML = one;
    visual.innerHTML = two;
    comm.innerHTML = three
    honours.innerHTML = four
    showcase.innerHTML = five
    year.innerHTML = six
    extra.innerHTML = seven
}

/* ---------- MOBILE HOME: scroll-linked headshot fade + names list ---------- */

const homeScroll = document.getElementById('home-scroll');
const heroPin = document.getElementById('hero-pin');
const mobileQuery = window.matchMedia('(width < 1000px)');

// the headshots fade over the same scroll distance the arrow travels
// (--arrow-travel in styles.css), so they're gone just as the arrow lands
function updateHeadshotFade() {
    if (!homeScroll) return;

    if (!mobileQuery.matches) {
        homeScroll.style.removeProperty('--headshot-fade');
        homeScroll.classList.remove('headshots-hidden');
        return;
    }

    // the pin's ::after spacer is --arrow-travel, already worked out in px
    const travel = parseFloat(getComputedStyle(heroPin, '::after').height);
    const scrolled = -heroPin.getBoundingClientRect().top;
    const fade = Math.min(Math.max(scrolled / travel, 0), 1);

    homeScroll.style.setProperty('--headshot-fade', fade);
    homeScroll.classList.toggle('headshots-hidden', fade > 0.95);
}

if (homeScroll) {
    window.addEventListener('scroll', updateHeadshotFade, { passive: true });
    window.addEventListener('resize', updateHeadshotFade);
    mobileQuery.addEventListener('change', updateHeadshotFade);
    updateHeadshotFade();
}

/* ---------- MOBILE HOME: names list that opens on the active name ---------- */

const nameItems = [...document.querySelectorAll('#m-names li')];

// how far down the screen the "active line" sits (0 = top, 1 = bottom).
// whichever list item the line is inside is the active one
const ACTIVE_LINE = 0.45;

// keep this in sync with the #m-names size transitions in styles.css
const REVEAL_MS = 450;

let activeItem = null;
let anchorFrame = null;

function setPageColour(item) {
    if (item) {
        const key = item.querySelector('a').dataset.colour;
        document.body.style.setProperty('--color', `var(--${key}-fg)`);
        document.body.style.setProperty('--bg', `var(--${key}-bg)`);
    } else {
        document.body.style.removeProperty('--color');
        document.body.style.removeProperty('--bg');
    }
}

// hero images only start downloading once their name is getting close
function loadNearbyImages() {
    const h = window.innerHeight;
    nameItems.forEach((item) => {
        const img = item.querySelector('img[data-src]');
        if (!img) return;
        const rect = item.getBoundingClientRect();
        if (rect.top < h * 2 && rect.bottom > -h) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }
    });
}

// while the names above the active one shrink, it would slide up the
// screen. For the length of the transition, cancel out that layout shift
// (only the shift, not the user's own scrolling) so the name stays put
const docTopOf = (item) => item.getBoundingClientRect().top + window.scrollY;

// startDocTop is measured *before* the classes change, so a shift that
// happens instantly (e.g. transitions off) is still caught
function holdInPlace(item, startDocTop) {
    cancelAnimationFrame(anchorFrame);
    if (!item) return;

    let lastDocTop = startDocTop;
    const shiftNow = () => {
        const shift = docTopOf(item) - lastDocTop;
        if (Math.abs(shift) > 0.5) window.scrollBy(0, shift);
        lastDocTop = docTopOf(item);
    };
    shiftNow();

    const end = performance.now() + REVEAL_MS + 100;

    const step = (now) => {
        shiftNow();
        if (now < end) anchorFrame = requestAnimationFrame(step);
    };
    anchorFrame = requestAnimationFrame(step);
}

function setActive(item) {
    if (item === activeItem) return;
    const startDocTop = item ? docTopOf(item) : 0;
    activeItem?.classList.remove('active');
    item?.classList.add('active');
    activeItem = item;

    // magnifier falloff: mark the names 1 and 2 away from the active one
    const activeIndex = nameItems.indexOf(item);
    nameItems.forEach((el, i) => {
        const distance = Math.abs(i - activeIndex);
        if (activeIndex >= 0 && (distance === 1 || distance === 2)) {
            el.dataset.near = distance;
        } else {
            delete el.dataset.near;
        }
    });

    setPageColour(item);
    holdInPlace(item, startDocTop);
}

function updateActiveName() {
    if (!nameItems.length) return;

    if (!mobileQuery.matches) {
        setActive(null);
        return;
    }

    loadNearbyImages();

    const line = window.innerHeight * ACTIVE_LINE;
    const found = nameItems.find((item) => {
        const rect = item.getBoundingClientRect();
        return rect.top <= line && rect.bottom > line;
    });
    setActive(found || null);
}

if (nameItems.length) {
    window.addEventListener('scroll', updateActiveName, { passive: true });
    window.addEventListener('resize', updateActiveName);
    mobileQuery.addEventListener('change', updateActiveName);
    updateActiveName();
}

// tapping a name (or its title/image) fades the page into that student's
// colours, then opens their page. If it's the active one the colours are
// already showing, so go straight there
const COLOUR_FADE_MS = 500; // matches the body colour transition in styles.css

nameItems.forEach((item) => {
    const link = item.querySelector('a');
    link.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (item === activeItem) return;
        event.preventDefault();
        setPageColour(item);
        setTimeout(() => { window.location.href = link.href; }, COLOUR_FADE_MS);
    });
});

// coming back with the browser's back button restores the page from cache,
// possibly still in the colours of the student that was tapped
window.addEventListener('pageshow', (event) => {
    if (event.persisted) setPageColour(activeItem);
});
