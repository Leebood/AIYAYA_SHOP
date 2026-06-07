const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const SITE_DIR = path.join(__dirname, '..');
const DATA_DIR = process.env.DATA_DIR || __dirname;
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const SLIDES_FILE = path.join(DATA_DIR, 'slides.json');
const ADMIN_KEY = process.env.ADMIN_KEY || 'ADMINaiyaya888';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || ADMIN_KEY;
const DEFAULT_SLIDES = [
  { id: '1', image: '/sss.jpg' },
  { id: '2', image: '/已生成图像 1 (7).png' },
  { id: '3', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=60' }
];

// ensure uploads dir exists
const ensureUploads = async () => {
  try {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    try {
      await fs.access(PRODUCTS_FILE);
    } catch (e) {
      if (e.code === 'ENOENT') {
        await fs.copyFile(path.join(__dirname, 'products.json'), PRODUCTS_FILE);
        await fs.cp(path.join(__dirname, 'uploads'), UPLOADS_DIR, { recursive: true, force: true });
      } else {
        throw e;
      }
    }
    try {
      await fs.access(SLIDES_FILE);
    } catch (e) {
      if (e.code === 'ENOENT') {
        await fs.writeFile(SLIDES_FILE, JSON.stringify(DEFAULT_SLIDES, null, 2), 'utf8');
      } else {
        throw e;
      }
    }
  } catch (e) {
    console.error('Failed to prepare data directory', e);
  }
};
ensureUploads();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now().toString() + ext);
  }
});
const upload = multer({ storage });

app.use('/uploads', express.static(UPLOADS_DIR));
app.use(express.static(SITE_DIR));

function requireAdmin(req, res, next) {
  const header = req.get('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token || token !== ADMIN_TOKEN) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  next();
}

async function readProducts() {
  try {
    const txt = await fs.readFile(PRODUCTS_FILE, 'utf8');
    return JSON.parse(txt || '[]');
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}

async function writeProducts(products) {
  await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf8');
}

async function readSlides() {
  try {
    const txt = await fs.readFile(SLIDES_FILE, 'utf8');
    const slides = JSON.parse(txt || '[]');
    return Array.isArray(slides) && slides.length ? slides : DEFAULT_SLIDES;
  } catch (e) {
    if (e.code === 'ENOENT') return DEFAULT_SLIDES;
    throw e;
  }
}

async function writeSlides(slides) {
  await fs.writeFile(SLIDES_FILE, JSON.stringify(slides, null, 2), 'utf8');
}

// List products
app.get('/api/products', async (req, res) => {
  const products = await readProducts();
  res.json(products);
});

app.post('/api/admin/login', (req, res) => {
  const { key } = req.body || {};
  if (key !== ADMIN_KEY) {
    return res.status(401).json({ error: 'invalid admin key' });
  }
  res.json({ token: ADMIN_TOKEN });
});

// Create a product (multipart/form-data with optional 'image' file)
app.post('/api/products', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const { title, description, price, category } = req.body;
    if (!title || !price) return res.status(400).json({ error: 'title and price are required' });

    const products = await readProducts();
    const id = Date.now().toString();
    const imagePath = req.file ? `/uploads/${req.file.filename}` : (req.body.image || null);

    const product = {
      id,
      title,
      description: description || '',
      price: parseFloat(price),
      category: category || '',
      image: imagePath,
      createdAt: new Date().toISOString()
    };

    products.unshift(product);
    await writeProducts(products);

    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
});

// Simple health
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/', (req, res) => {
  res.sendFile(path.join(SITE_DIR, 'Aiyayafrontpage.html'));
});

// List slideshow images
app.get('/api/slides', async (req, res) => {
  const slides = await readSlides();
  res.json(slides);
});

// Update one slideshow image by uploading a file or providing an image URL/path
app.put('/api/slides/:id', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const slides = await readSlides();
    const slide = slides.find(item => item.id === req.params.id);
    if (!slide) return res.status(404).json({ error: 'slide not found' });

    const imagePath = req.file ? `/uploads/${req.file.filename}` : (req.body.image || '').trim();
    if (!imagePath) return res.status(400).json({ error: 'image file or image URL is required' });

    slide.image = imagePath;
    slide.updatedAt = new Date().toISOString();
    await writeSlides(slides);

    res.json(slide);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Aiyaya backend listening on http://localhost:${PORT}`));
