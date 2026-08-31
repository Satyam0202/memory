const imageFiles = [
  'IMG-20231103-WA0061.jpg',
  'IMG-20231103-WA0111.jpg',
  'IMG-20231103-WA0122.jpg',
  'IMG-20231103-WA0163.jpg',
  'IMG-20231103-WA0177.jpg',
  'IMG-20231103-WA0180.jpg',
  'IMG-20231103-WA0183.jpg',
  'IMG-20231103-WA0185.jpg',
  'IMG-20231103-WA0186.jpg',
  'IMG-20231103-WA0187.jpg',
  'IMG-20231103-WA0191.jpg',
  'IMG-20231103-WA0198.jpg',
  'IMG-20231103-WA0210.jpg',
  'IMG-20231203-WA0001.jpg',
  'IMG-20231223-WA0012 (1).jpg',
  'IMG-20231223-WA0014.jpg',
  'IMG-20231223-WA0015 (1).jpg',
  'IMG-20231223-WA0016 (1).jpg',
  'IMG-20231223-WA0028 (1).jpg',
  'IMG-20231223-WA0029 (1).jpg',
  'IMG-20231223-WA0030 (1).jpg',
  'IMG-20231231-WA0005.jpg',
  'IMG-20231231-WA0006.jpg',
  'IMG-20231231-WA0015.jpg',
  'IMG-20231231-WA0021.jpg',
  'IMG-20231231-WA0022.jpg',
  'IMG-20231231-WA0023.jpg',
  'IMG-20231231-WA0029.jpg',
  'IMG-20240131-WA0010.jpg',
  'IMG-20240525-WA0003.jpg',
  'IMG-20240525-WA0004.jpg',
  'IMG-20240525-WA0005.jpg',
  'IMG-20240525-WA0008.jpg',
  'IMG-20240525-WA0009.jpg',
  'IMG-20250626-WA0015.jpg',
  'IMG-20250626-WA0025.jpg',
  'IMG-20250626-WA0029.jpg',
  'IMG-20250626-WA0033.jpg',
  'IMG-20250626-WA0037.jpg',
  'IMG-20250626-WA0039.jpg',
  'IMG-20250626-WA0043.jpg',
  'IMG-20250626-WA0047.jpg',
  'IMG-20250626-WA0049.jpg',
  'IMG-20250626-WA0051.jpg',
  'IMG-20250626-WA0053.jpg',
  'IMG-20250626-WA0055.jpg',
  'IMG-20250626-WA0057.jpg',
  'IMG-20250626-WA0063.jpg',
  'IMG-20250626-WA0070.jpg',
  'IMG-20250626-WA0075.jpg',
  'IMG-20260207-WA0014.jpg',
  'IMG20231201130511.jpg',
  'IMG_20231230_165133_766.jpg',
  'IMG_20231230_165145_393.jpg',
  'IMG_20231230_165158_079.jpg',
  'IMG_20231230_165202_202.jpg',
  'IMG_20231231_092227_575.jpg',
  'IMG_20231231_092227_951.jpg',
  'IMG_20231231_092230_646.jpg',
  'Snapchat-1271425971.jpg'
];

const memories = imageFiles.map((file, index) => ({
  title: `Memory ${String(index + 1).padStart(2, '0')}`,
  year: 'Forever',
  location: 'Our Story',
  image: `./${file}`
}));

const reelTrack = document.getElementById('reelTrack');
const filmStrip = document.getElementById('filmStrip');

const renderMemories = () => {
  const doubledMemories = [...memories, ...memories];

  reelTrack.innerHTML = doubledMemories
    .map(
      (memory, index) => `
        <article class="memory-card" style="background-image: url('${memory.image}')" aria-label="Memory ${index + 1}">
          <div class="card-content">
            <span class="card-year">${memory.year}</span>
            <div class="card-title">${memory.title}</div>
            <div class="card-meta">${memory.location}</div>
          </div>
        </article>
      `
    )
    .join('');
};

renderMemories();

let currentX = 0;
let dragStartX = 0;
let dragStartOffset = 0;
let isDragging = false;
let autoSpeed = 0.55;

const getLoopRange = () => {
  const fullWidth = reelTrack.scrollWidth;
  const viewportWidth = filmStrip.clientWidth;
  const halfWidth = fullWidth / 2;
  return {
    minX: -(halfWidth - viewportWidth),
    maxX: 0
  };
};

const clampLoop = () => {
  const { minX, maxX } = getLoopRange();

  if (currentX > maxX) {
    currentX = maxX;
  }

  if (currentX < minX) {
    currentX = maxX;
  }
};

const animateReel = () => {
  if (!isDragging) {
    currentX -= autoSpeed;
    clampLoop();
    reelTrack.style.transform = `translate3d(${currentX}px, 0, 0)`;
  }

  requestAnimationFrame(animateReel);
};

requestAnimationFrame(animateReel);

filmStrip.addEventListener('wheel', (event) => {
  const scrollAmount = event.deltaX || event.deltaY;

  if (Math.abs(scrollAmount) > 0) {
    event.preventDefault();
    currentX -= scrollAmount * 0.9;
    clampLoop();
    reelTrack.style.transform = `translate3d(${currentX}px, 0, 0)`;
    isDragging = true;

    clearTimeout(window.__reelTimer);
    window.__reelTimer = setTimeout(() => {
      isDragging = false;
    }, 180);
  }
}, { passive: false });

filmStrip.addEventListener('pointerdown', (event) => {
  isDragging = true;
  dragStartX = event.clientX;
  dragStartOffset = currentX;
  filmStrip.style.cursor = 'grabbing';
  filmStrip.setPointerCapture(event.pointerId);
});

filmStrip.addEventListener('pointermove', (event) => {
  if (!isDragging) return;

  event.preventDefault();
  const delta = event.clientX - dragStartX;
  currentX = dragStartOffset + delta * 1.25;
  clampLoop();
  reelTrack.style.transform = `translate3d(${currentX}px, 0, 0)`;
});

const stopDragging = () => {
  isDragging = false;
  filmStrip.style.cursor = 'grab';
};

filmStrip.addEventListener('pointerup', stopDragging);
filmStrip.addEventListener('pointerleave', stopDragging);
filmStrip.addEventListener('pointercancel', stopDragging);
