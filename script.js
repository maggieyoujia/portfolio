const backdrop = document.querySelector('#modal-backdrop');
const sheetContent = document.querySelector('#sheet-content');
const sheetIndex = document.querySelector('#sheet-index');
const closeButton = document.querySelector('#close-detail');
let lastTrigger = null;

// These details are kept together here so they are easy to find and edit later.
const pages = {
  about: {
    index: 'ABOUT',
    html: `
      <h2 id="detail-title">About me</h2>
      <div class="about-layout">
        <div class="about-copy">
          <p>I’m a design and media student based in Sydney, currently completing an Honours degree in Design at UNSW. My practice spans 3D visualisation and screen production, with a background in fashion design and cinematic studies.</p>
          <p>I work across 3D modelling, art-making, game development, editing, art direction, and filmmaking. Through these different forms, I explore personal identity and self-expression, using a whimsical visual language to communicate subtle ideas and create imaginative, visually rich worlds.</p>
        </div>
        <img class="about-portrait" src="assets/about/about-portrait-film.jpg" alt="Maggie in a cafe">
      </div>`
  },
  design: {
    index: 'DESIGN & 3D',
    html: `
      <p class="eyebrow">SELECTED PROJECTS · 2025—2026</p>
      <h2 id="detail-title">Designs</h2>
      <div class="detail-list">
        <article class="detail-item design-project"><div><img class="film-still" src="assets/design/a-bite-of-home-hero.png" alt="A Bite of Home illustrated game title image"></div><div><h3>A Bite of Home</h3><span class="meta">2026 · INTERACTIVE VISUAL NOVEL</span><p>A visual-novel-style game designed for younger audiences that explores cultural diversity through food, storytelling and friendship.</p><p>The game follows a week at school, where players meet seven characters from different cultural backgrounds and learn about their food, traditions and personal stories through everyday lunch conversations.</p><p>As a Design &amp; Media student at UNSW, majoring in 3D Visualisation and Screen Production, I developed this project to bring together my interests in game development, visual storytelling, 3D environments and digital illustration. I designed the characters and food illustrations, built and rendered the school environments in Unity and Maya, and developed the interactive visual novel in Ren’Py, including dialogue, branching choices and gameplay.</p><p>This project gave me an opportunity to explore how visual storytelling and interactive experiences can make cultural learning feel more personal and engaging.</p><p class="role">GAME DEVELOPMENT · ILLUSTRATION · 3D ENVIRONMENTS</p><div class="project-links"><a class="film-watch-link" href="https://youtu.be/tnHZNTt76CM" target="_blank" rel="noopener noreferrer">Watch trailer ↗</a><a class="film-watch-link" href="https://www.dropbox.com/scl/fo/pn1ak385utdrfio2qlkip/AHaFrqlvWXi0uE9n5VS6VyMrlkey=13gbmaawf0m8rtqm1g3l4ekaa&amp;st=j2f7qy5w&amp;dl=0" target="_blank" rel="noopener noreferrer">Download the game ↗</a></div></div></article>
        <article class="detail-item pale-island-project"><div class="pale-island-heading"><h3>The Pale Island</h3><span class="meta">2025 · 3D ENVIRONMENT</span></div><div class="pale-gallery"><img src="assets/design/pale-island/room.png" alt="Interior of the abandoned island house"><img src="assets/design/pale-island/island-boat.png" alt="View of the island from a boat"><img src="assets/design/pale-island/shore.png" alt="Island shoreline and scattered debris"><img src="assets/design/pale-island/campfire.png" alt="A campfire on the island"></div><div class="pale-island-copy"><p>I created an interactive space called The Pale Island, developing my initial sketches and greybox into an isolated island environment. Abandoned belongings, burnt books, signs of living, and a locked mystery room suggest that someone once lived here but left in a hurry.</p><p>Through these narrative clues, I hope to encourage players to explore, use their imagination to piece the story together, and have an immersive playing experience. This project gave me an opportunity to practise 3D modelling and space design, and to experience the full workflow of creating a project in Unity, Maya and Substance Painter.</p><p class="role">3D MODELLING · SPACE DESIGN · UNITY · MAYA · SUBSTANCE PAINTER</p></div></article>
        <article class="detail-item design-project"><div><img class="film-still" src="assets/design/fashion-garment-collection.png" alt="Three views of a pale pink and cream outfit"></div><div><h3>Fashion Garment Collection</h3><span class="meta">2026 · FASHION DESIGN</span><p>Outfit designs created in response to my manifesto, encouraging more sustainable buying behaviour.</p><p class="role">FASHION DESIGN · SUSTAINABILITY MANIFESTO</p><div class="project-links"><a class="film-watch-link" href="assets/design/fashion-process-journal.pdf" target="_blank" rel="noopener noreferrer">View process journal ↗</a></div></div></article>
      </div>`
  },
  films: {
    index: 'FILMS & ANIMATION',
    html: `
      <p class="eyebrow">MOVING IMAGE · SELECTED WORK</p>
      <h2 id="detail-title">Short films</h2>
      <div class="detail-list">
        <article class="detail-item film-project"><div><img class="film-still" src="assets/films/the-self-we-read.jpg" alt="Illustration from The Self We Read"></div><div><h3>The Self We Read</h3><p class="film-description"><i>The Self We Read</i> is a mixed-media animation exploring how literature shapes our identities, perspectives and understanding of the world. Combining still photography with hand-drawn 2D animation, the project follows four individuals in a bookstore as they immerse themselves in different fictional worlds. Through genre-inspired visual storytelling, character design and sound, the animation illustrates how the stories we read can influence who we are and how we see ourselves, blurring the boundaries between fiction and reality.</p><span class="meta">2026 · 2D ANIMATION</span><a class="film-watch-link" href="https://youtu.be/0yDseZfngKY" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div></article>
        <article class="detail-item film-project"><div><img class="film-still" src="assets/films/dice-roll-titlecard.png" alt="Dice Roll film title card, showing a die"></div><div><h3>Dice Roll</h3><p class="film-description"><i>Dice Roll</i> is a short film about a woman in her 20s who lacks motivation to complete daily tasks and often avoids a romantic interest. She finds a magical dice that makes her feel lucky when she tries uncertain things.</p><p class="film-description">We told the story comedically, with a subtle hint of the supernatural, to portray her struggles in a humorous way while keeping the plot and visuals interesting. We hope it resonates with people who experience similar struggles: sometimes it takes courage to do what you want, even when it’s uncertain, and that is better than not doing it at all.</p><span class="meta">2026 · SHORT FILM</span><p class="role">IDEA · EDITOR</p><a class="film-watch-link" href="https://youtu.be/h9xp6MymVcw" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div></article>
      </div>`
  },
  marketing: {
    index: 'EVENT MANAGEMENT & MARKETING',
    html: `
      <h2 id="detail-title">Event Management<br>&amp; Marketing</h2>
      <article class="event-project">
        <h3>Tea as a Bridge</h3>
        <p>As a Marketing Intern at Huijin International, I helped bring <i>Tea as a Bridge</i> to life, a cultural dialogue event celebrating Chinese Australian history, tea culture and cross-cultural connection. Hosted at the Museum of Chinese in Australia (MOCA), it welcomed around 60 guests—including Strathfield Councillor Benjamin Cai, academics, cultural figures and business leaders—to share stories and reflect on Chinese Australian heritage. China Tea’s presentation and tasting added another way for guests to connect through tea.</p>
        <p>My contribution covered event planning and visual design, coordinating print materials and suppliers, supporting logistics, and helping manage on-site operations. Working across preparation and delivery gave me firsthand experience in event management and marketing, from shaping the event’s look and feel to keeping practical details moving.</p>
        <p>Having been born in China and grown up in Australia, I value opportunities to share stories across cultures. A highlight was hearing artist Shen Jiawei speak about Mei Quong Tart and tea’s role in connecting Chinese and Western communities. The event showed me how cultural exchange can preserve heritage, invite new conversations and help people feel part of a shared history.</p>
        <p>This opportunity was made possible through the trust and mentorship of Michael Jiang, which gave me valuable hands-on experience.</p>
        <p class="role">EVENT PLANNING · VISUAL DESIGN · PRINT &amp; SUPPLIER COORDINATION · LOGISTICS · ON-SITE OPERATIONS</p>
        <div class="event-gallery">
          <img src="assets/marketing/tea-as-a-bridge/mei-quong-tart.png" alt="Maggie with artist Shen Jiawei beside a display about Mei Quong Tart">
          <img src="assets/marketing/tea-as-a-bridge/artist-talk.png" alt="Shen Jiawei speaking about his artwork at the event">
          <img src="assets/marketing/tea-as-a-bridge/guests.png" alt="Guests and speakers at Tea as a Bridge">
          <img src="assets/marketing/tea-as-a-bridge/event-talk.png" alt="A speaker presenting at the Tea as a Bridge event">
          <img src="assets/marketing/tea-as-a-bridge/audience.png" alt="Audience gathered for the cultural dialogue event">
          <img src="assets/marketing/tea-as-a-bridge/tea-art.png" alt="Illustration of a Chinese building on a tea event programme">
        </div>
      </article>`
  },
  writing: {
    index: 'ESSAYS & NOTES',
    html: `
      <p class="eyebrow">RESEARCH · CULTURE · CINEMA</p>
      <h2 id="detail-title">Writings</h2>
      <div class="essay-row"><span class="meta">2025 · CONTEMPORARY APPROACHES TO CINEMA</span><a class="essay-title" href="assets/writing/male-gaze-body-genres.pdf" target="_blank" rel="noopener noreferrer"><h3>The Male Gaze &amp; Body Genres ↗</h3></a><span class="subheading">Research essay</span></div>
      <div class="essay-row"><span class="meta">2026 · CINEMATIC THINKING</span><a class="essay-title" href="assets/writing/cinematic-thinking-rear-window.pdf" target="_blank" rel="noopener noreferrer"><h3>Deleuze’s Movement-Image ↗</h3></a><span class="subheading">Reading Hitchcock’s <i>Rear Window</i></span></div>
      <div class="essay-row"><span class="meta">2025 · FASHION</span><a class="essay-title" href="assets/writing/queer-identity-fashion.pdf" target="_blank" rel="noopener noreferrer"><h3>Queer Identity in Fashion ↗</h3></a><span class="subheading">East Asian Fashion as Gender Expression</span></div>`
  },
  cv: {
    index: 'CV',
    html: `
      <p class="eyebrow">THE PRACTICAL DETAILS</p>
      <h2 id="detail-title">A little about<br><i>what I do.</i></h2>
      <p>I’m currently completing an Honours degree in Design at UNSW, with a practice spanning 3D visualisation, screen production, fashion, and cinematic studies.</p>
      <div class="cv-placeholder">CV PDF PLACEHOLDER · ADD YOUR FILE WHEN READY</div>
      <p class="muted-note">This button can become a real CV download once you add your PDF to the project folder.</p>`
  },
  contact: {
    index: 'CONTACT & CV',
    html: `
      <h2 id="detail-title">Contact</h2>
      <p class="contact-intro">For collaborations, creative projects, or enquiries, please get in touch.</p>
      <div class="contact-card">
        <p>EMAIL</p>
        <a href="mailto:maggieyu.contact@gmail.com">maggieyu.contact@gmail.com</a>
      </div>
      <div class="contact-links">
        <a href="https://www.linkedin.com/in/youjia-yu-b5371a36a" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="assets/contact/MaggieYu_CV2026.pdf" target="_blank" rel="noopener noreferrer">View CV ↗</a>
        <a href="assets/contact/MaggieYu_CV2026.pdf" download="MaggieYu_CV2026.pdf">Download CV ↓</a>
      </div>`
  }
};

function openPage(key, trigger) {
  const page = pages[key];
  if (!page) return;
  lastTrigger = trigger;
  sheetIndex.textContent = page.index;
  sheetContent.innerHTML = page.html;
  backdrop.hidden = false;
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => backdrop.classList.add('open'));
  closeButton.focus();
}

function closePage() {
  backdrop.classList.remove('open');
  document.body.classList.remove('no-scroll');
  window.setTimeout(() => {
    backdrop.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  }, 250);
}

document.querySelectorAll('[data-open]').forEach((trigger) => {
  trigger.addEventListener('click', () => openPage(trigger.dataset.open, trigger));
  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPage(trigger.dataset.open, trigger);
    }
  });
});

closeButton.addEventListener('click', closePage);
backdrop.addEventListener('click', (event) => {
  if (event.target === backdrop) closePage();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !backdrop.hidden) closePage();
});
