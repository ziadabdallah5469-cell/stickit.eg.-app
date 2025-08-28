import React, { useEffect, useMemo, useState } from 'react';

/*
  StickIt — FULL React App (single-file)
  --------------------------------------
  Usage (no backend required):
  1) Open https://stackblitz.com → New → React (Vite).
  2) Replace src/App.jsx with this file content.
  3) Keep everything else as default. No extra packages.

  Features:
  • Multi-page navigation (Home, Shop, AI, Contact, Auth)
  • Local auth (Signup / Login) stored in localStorage
    - Role: "user" or "admin" (use admin code when signing up)
    - Admin role unlocks price editing in Shop
  • Shop + Cart + live total
  • AI Customizer (demo + optional OpenAI Images via key)
  • Contact form using FormSubmit (_template=box added)
  • Home page with Welcome + About + Slogan

  IMPORTANT: This client-side auth is for demo/learning only. Never
  store secrets or real user data this way in production.
*/

const BRAND = 'StickIt';
const SLOGAN = 'Small Stickers, Big Smile.';
const CONTACT_EMAIL = 'stickit.stickers.design@gmail.com';
const ADMIN_CODE = 'ADMIN2025'; // demo only

const initialProducts = [
  {
    id: 'study-pack',
    title: 'Study Buddy Pack',
    price: 200,
    sizes: ['S', 'M', 'L'],
    tags: ['Motivation', 'School', 'Icons'],
    image:
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'sport-pack',
    title: 'Sport Hype Pack',
    price: 200,
    sizes: ['M', 'L', 'XL'],
    tags: ['Basketball', 'Football', 'Gym'],
    image:
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'arabic-pack',
    title: 'Arabic Calligraphy Pack',
    price: 300,
    sizes: ['S', 'M'],
    tags: ['Arabic', 'Culture', 'Art'],
    image:
      'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'funny-cat-pack',
    title: 'Cute Cat Sticker',
    price: 30,
    sizes: ['S', 'M', 'L'],
    tags: ['Funny', 'Cute', 'Animal'],
    image: 'https://i.ibb.co/GvbHzwrL/81w-Od-Y2-7-NL-AC-SL1500.jpg',
  },
  {
    id: 'basketball-pack',
    title: 'Basketball Stickers',
    price: 35,
    sizes: ['M', 'L', 'XL'],
    tags: ['Sports', 'Basketball'],
    image: 'https://i.ibb.co/4nxgz1jb/il-fullxfull-6202678949-k1me.webp',
  },
  {
    id: 'laptop-sticker-pack',
    title: 'Laptop Stickers Pack',
    price: 40,
    sizes: ['S', 'M', 'L'],
    tags: ['Laptop', 'School', 'Cool'],
    image: 'https://i.ibb.co/KvG6pgk/41-V9nt-R53l-L-UF1000-1000-QL80.jpg',
  },
  {
    id: 'singer-pack',
    title: 'Singer Style Stickers',
    price: 25,
    sizes: ['S', 'M'],
    tags: ['Music', 'Pop', 'Singer'],
    image: 'https://i.ibb.co/0jQJL9Jz/download.jpg',
  },
  {
    id: 'dezllia-pack',
    title: 'Dezllia Sticker Collection',
    price: 35,
    sizes: ['M', 'L'],
    tags: ['Laptop', 'Trendy'],
    image: 'https://i.ibb.co/QjNSZtdP/2.jpg',
  },
  {
    id: '-pack',
    title: 'random 2 Sticker Collection',
    price: 40,
    sizes: ['S', 'M', 'L'],
    tags: ['Laptop', 'Trendy'],
    image: 'https://i.ibb.co/9HqSrpB7/download-1.jpg',
  },
  {
    id: 'motivational-pack',
    title: 'Motivational Typography Sticker',
    price: 200,
    sizes: ['M', 'L', 'XL'],
    tags: ['Motivation', 'Quotes', 'Typography'],
    image:
      'https://i.ibb.co/q3cFD4qm/sticker-quotes-isolated-motivational-handwritten-lettering-collection-inspirational-poster-template.jpg',
  },
  {
    id: 'anime-pack',
    title: 'Anime Sticker Pack',
    price: 30,
    sizes: ['S', 'M', 'L'],
    tags: ['Anime', 'Japan', 'Cartoon'],
    image: 'https://i.ibb.co/6L6QZyY/images.jpg',
  },
  {
    id: 'gaming-pack',
    title: 'Gaming Sticker Pack',
    price: 35,
    sizes: ['M', 'L', 'XL'],
    tags: ['Gaming', 'Console', 'Fun'],
    image: 'https://i.ibb.co/ZR6crX11/images-1.jpg',
  },
  {
    id: 'car-pack',
    title: 'Car Stickers Pack',
    price: 40,
    sizes: ['S', 'M'],
    tags: ['Car', 'Racing', 'Cool'],
    image: 'https://i.ibb.co/6RhD4FTx/5.jpg',
  },
  {
    id: 'travel-pack',
    title: 'Travel Sticker Pack',
    price: 30,
    sizes: ['S', 'M', 'L'],
    tags: ['Travel', 'Adventure', 'World'],
    image:
      'https://i.ibb.co/GvFn9r4q/Brothers-Innovation-Sticker-Packs-Pack-of-20-20-Travel-Stickers-in-Pack-1-Image-1-1e6647a1-946e-4f87.webp',
  },
  {
    id: 'retro-pack',
    title: 'Retro Sticker Pack',
    price: 35,
    sizes: ['M', 'L', 'XL'],
    tags: ['Retro', 'Vintage', 'Classic'],
    image: 'https://i.ibb.co/hxBwQvRp/llll.jpg',
  },
  {
    id: 'emoji-pack',
    title: 'Emoji Sticker Pack',
    price: 25,
    sizes: ['S', 'M', 'L'],
    tags: ['Emoji', 'Funny', 'Icons'],
    image: 'https://i.ibb.co/7tRP9m6B/bf0453b60a162aa2a672d5f7da7cfe47.jpg',
  },
  {
    id: 'nature-pack',
    title: 'Nature Sticker Pack',
    price: 30,
    sizes: ['M', 'L'],
    tags: ['Nature', 'Plants', 'Green'],
    image: 'https://i.ibb.co/hJH53f5d/c2b0e570fff5049d6d696b77c0213592.jpg',
  },
  {
    id: 'space-pack',
    title: 'Space Sticker Pack',
    price: 40,
    sizes: ['S', 'M', 'L', 'XL'],
    tags: ['Space', 'Astronaut', 'Galaxy'],
    image: 'https://i.ibb.co/hxf9L40G/images-4.jpg',
  },
  {
    id: 'food-pack',
    title: 'Food Sticker Pack',
    price: 30,
    sizes: ['S', 'M'],
    tags: ['Food', 'Burger', 'Pizza'],
    image: 'https://i.ibb.co/HTfmCMHD/Funny-Foods.webp',
  },
  {
    id: 'superhero-pack',
    title: 'Superhero Sticker Pack',
    price: 35,
    sizes: ['M', 'L', 'XL'],
    tags: ['Superhero', 'Comics', 'Action'],
    image: 'https://i.ibb.co/cffSMM2/bcf4098650c171db039996dff30c909b.jpg',
  },
];
/* ---------------- Helpers for local auth (very simple) --------------- */
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('stickit_users') || '[]');
  } catch {
    return [];
  }
}
function saveUsers(users) {
  localStorage.setItem('stickit_users', JSON.stringify(users));
}
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('stickit_currentUser') || 'null');
  } catch {
    return null;
  }
}
function setCurrentUser(u) {
  localStorage.setItem('stickit_currentUser', JSON.stringify(u));
}
function hash(pw) {
  // Not secure - demo only. Use server-side hashing for real apps.
  return btoa(pw);
}

/* ----------------------------- App ---------------------------------- */
export default function App() {
  const [page, setPage] = useState('home'); // home | shop | custom | contact | auth
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('stickit_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [cart, setCart] = useState(() => {
    const s = localStorage.getItem('stickit_cart');
    return s ? JSON.parse(s) : [];
  });
  const [user, setUser] = useState(() => getCurrentUser());

  // AI customizer state
  const [aiMode, setAiMode] = useState('demo');
  const [apiKey, setApiKey] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isGen, setIsGen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [demoText, setDemoText] = useState(
    "Let's make something awesome! ✨\nDescribe your sticker idea and click Generate."
  );

  useEffect(() => {
    localStorage.setItem('stickit_products', JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem('stickit_cart', JSON.stringify(cart));
  }, [cart]);

  // Derived total
  const total = useMemo(
    () => cart.reduce((sum, p) => sum + (Number(p.price) || 0), 0),
    [cart]
  );

  function addToCart(p) {
    setCart((c) => [...c, p]);
  }
  function removeFromCart(index) {
    setCart((c) => c.filter((_, i) => i !== index));
  }
  function updatePrice(id, value) {
    const v = Number(value);
    if (Number.isNaN(v)) return;
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, price: v } : p))
    );
  }

  async function handleGenerate() {
    setIsGen(true);
    setImageUrl('');
    try {
      if (aiMode === 'openai') {
        if (!apiKey) throw new Error('Paste your OpenAI API key first.');
        const res = await fetch(
          'https://api.openai.com/v1/images/generations',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: 'gpt-image-1',
              prompt: `${prompt} as a high-contrast vinyl sticker, white outline, transparent background`,
              size: '1024x1024',
              n: 1,
            }),
          }
        );
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        const b64 = data?.data?.[0]?.b64_json;
        if (!b64) throw new Error('No image returned.');
        setImageUrl(`data:image/png;base64,${b64}`);
      } else {
        // DEMO mode — produce a descriptive preview
        await new Promise((r) => setTimeout(r, 700));
        setDemoText(
          `AI design for: "${
            prompt || 'surprise me'
          }"\n— Style: cute vector, glossy finish\n— Outline: white 6–8px with shadow\n— Size: 1024×1024 PNG`
        );
      }
    } catch (e) {
      setDemoText(
        'Generation failed: ' +
          (e?.message || e) +
          '\nTip: use DEMO mode, or set up a small server proxy for your OpenAI key.'
      );
    } finally {
      setIsGen(false);
    }
  }

  function downloadImage() {
    if (!imageUrl) return;
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = `stickit_${Date.now()}.png`;
    a.click();
  }

  // ---------------- Auth actions ----------------
  function signup({ name, email, password, adminCode }) {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      throw new Error('Email already exists');
    }
    const role = adminCode === ADMIN_CODE ? 'admin' : 'user';
    const newUser = {
      id: Date.now(),
      name,
      email,
      password: hash(password),
      role,
    };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    });
    setUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    });
  }

  function login({ email, password }) {
    const users = getUsers();
    const found = users.find(
      (u) => u.email === email && u.password === hash(password)
    );
    if (!found) throw new Error('Invalid credentials');
    setCurrentUser({
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
    });
    setUser({
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
    });
  }

  function logout() {
    localStorage.removeItem('stickit_currentUser');
    setUser(null);
  }

  // nav events to jump from Home buttons
  useEffect(() => {
    function onNav(e) {
      const d = e.detail;
      if (typeof d === 'string') setPage(d);
    }
    window.addEventListener('nav', onNav);
    return () => window.removeEventListener('nav', onNav);
  }, []);

  return (
    <div style={styles.page}>
      <style>{css}</style>

      <header className="bar">
        <div className="container nav">
          <div
            className="brand"
            onClick={() => setPage('home')}
            style={{ cursor: 'pointer' }}
          >
            <IconSticker />
            <strong>{BRAND}</strong>
            <span className="muted">{SLOGAN}</span>
          </div>

          <nav className="links">
            <a
              onClick={() => setPage('home')}
              className={page === 'home' ? 'active' : ''}
            >
              🏠 Home
            </a>
            <a
              onClick={() => setPage('shop')}
              className={page === 'shop' ? 'active' : ''}
            >
              🛒 Shop
            </a>
            <a
              onClick={() => setPage('custom')}
              className={page === 'custom' ? 'active' : ''}
            >
              🎨 AI
            </a>
            <a
              onClick={() => setPage('contact')}
              className={page === 'contact' ? 'active' : ''}
            >
              📧 Contact
            </a>
            <a
              onClick={() => setPage('auth')}
              className={page === 'auth' ? 'active' : ''}
            >
              🔑 Login/Signup
            </a>
          </nav>

          <div className="cart row">
            <div style={{ marginRight: 12 }}>
              Cart: {cart.length} — ${total.toFixed(2)}
            </div>
            {user ? (
              <div className="userRow">
                <span className="muted">
                  {user.name} ({user.role})
                </span>
                <button
                  className="btn"
                  onClick={logout}
                  style={{ marginLeft: 8 }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button className="btn" onClick={() => setPage('auth')}>
                Login / Signup
              </button>
            )}
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main>
        {page === 'home' && <Home />}
        {page === 'shop' && (
          <Shop
            products={products}
            addToCart={addToCart}
            admin={user?.role === 'admin'}
            updatePrice={updatePrice}
            cart={cart}
            removeFromCart={removeFromCart}
          />
        )}
        {page === 'custom' && (
          <Customizer
            aiMode={aiMode}
            setAiMode={setAiMode}
            apiKey={apiKey}
            setApiKey={setApiKey}
            prompt={prompt}
            setPrompt={setPrompt}
            isGen={isGen}
            imageUrl={imageUrl}
            demoText={demoText}
            handleGenerate={handleGenerate}
            downloadImage={downloadImage}
          />
        )}
        {page === 'contact' && <Contact />}
        {page === 'auth' && <Auth onSignup={signup} onLogin={login} />}
      </main>

      <footer className="bar">
        <div className="container foot">
          <div className="brand small">
            <IconSticker /> <strong>{BRAND}</strong>{' '}
            <span className="muted">© {new Date().getFullYear()}</span>
          </div>
          <div className="links small">
            <a onClick={() => setPage('shop')}>Shop</a>
            <a onClick={() => setPage('custom')}>AI</a>
            <a onClick={() => setPage('contact')}>Contact</a>
            <a onClick={() => setPage('auth')}>Login</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------------- Pages & Components ---------------- */
function Home() {
  return (
    <section className="section">
      <div className="container grid2">
        <div>
          <h1 className="h1">
            Welcome to StickIt —{' '}
            <span className="highlight">small stickers, big smiles</span>
          </h1>
          <p className="lead">
            Design and order custom stickers or pick from our curated packs.
            Perfect for school, sports, and gifts.
          </p>
          <div className="row" style={{ marginTop: 12 }}>
            <a
              className="btn primary"
              onClick={() =>
                window.dispatchEvent(new CustomEvent('nav', { detail: 'shop' }))
              }
            >
              Shop Stickers
            </a>
            <a
              className="btn"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('nav', { detail: 'custom' })
                )
              }
            >
              Create with AI
            </a>
          </div>
          <div style={{ marginTop: 18 }}>
            <h3 className="h3">About</h3>
            <p className="muted">
              Student-built project — focused on eco-friendly materials and
              quick dispatch. Try the AI customizer to create a demo design.
            </p>
          </div>
        </div>
        <div className="mosaic">
          {['#fee2e2', '#dbeafe', '#fef3c7', '#dcfce7'].map((bg, i) => (
            <div key={i} className="mosaicBox" style={{ background: bg }}>
              <IconSticker big />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Shop({
  products,
  addToCart,
  admin,
  updatePrice,
  cart,
  removeFromCart,
}) {
  const [selectedSizes, setSelectedSizes] = React.useState({});

  const handleSizeChange = (id, size) => {
    setSelectedSizes((prev) => ({ ...prev, [id]: size }));
  };

  const handleAddToCart = (p) => {
    if (!selectedSizes[p.id]) {
      alert('Please select a size before adding to cart.');
      return;
    }
    addToCart({ ...p, size: selectedSizes[p.id] });
  };

  return (
    <section className="section border">
      <div className="container">
        <div className="row between center mb">
          <div>
            <div className="eyebrow">Shop</div>
            <h2 className="h2">Popular sticker packs</h2>
            <p className="muted">
              Choose a size, then add to cart. Prices editable in Admin Mode.
            </p>
          </div>
          <div>
            <div className="eyebrow">Cart</div>
            <div className="panel" style={{ minWidth: 260 }}>
              {cart.length === 0 ? (
                <div className="muted">Cart is empty</div>
              ) : (
                <div>
                  {cart.map((it, i) => (
                    <div
                      key={i}
                      className="row between"
                      style={{ marginBottom: 8 }}
                    >
                      <div style={{ fontSize: 14 }}>
                        {it.title}{' '}
                        <span style={{ fontSize: 12, color: '#888' }}>
                          ({it.size})
                        </span>
                      </div>
                      <div className="row center">
                        <div
                          style={{
                            width: 70,
                            textAlign: 'right',
                            fontWeight: 800,
                          }}
                        >
                          ${Number(it.price).toFixed(2)}
                        </div>
                        <button
                          className="btn"
                          onClick={() => removeFromCart(i)}
                        >
                          x
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="row between" style={{ marginTop: 10 }}>
                    <strong>Total</strong>
                    <strong>
                      $
                      {cart
                        .reduce((s, p) => s + Number(p.price || 0), 0)
                        .toFixed(2)}
                    </strong>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="cards">
          {products.map((p) => (
            <div key={p.id} className="card">
              <div className="thumb">
                {p.image ? (
                  <img src={p.image} alt={p.title} />
                ) : (
                  <div className="thumbEmpty">
                    <IconSticker />
                  </div>
                )}
              </div>

              {admin && (
                <div className="adminEdit">
                  <label>
                    Price $
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={p.price}
                      onChange={(e) => updatePrice(p.id, e.target.value)}
                    />
                  </label>
                </div>
              )}

              <div className="pad">
                <h3 className="h3">{p.title}</h3>
                <div className="tags">
                  {p.tags?.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Size Selector */}
                <div className="mt">
                  <label style={{ fontSize: 14, fontWeight: 500 }}>
                    Choose Size:
                  </label>
                  <select
                    value={selectedSizes[p.id] || ''}
                    onChange={(e) => handleSizeChange(p.id, e.target.value)}
                    style={{ marginLeft: 8, padding: '4px 8px' }}
                  >
                    <option value="">-- Select --</option>
                    {p.sizes?.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="row between center mt">
                  <div className="price">${Number(p.price).toFixed(2)}</div>
                  <button
                    className="btn primary"
                    onClick={() => handleAddToCart(p)}
                  >
                    <IconCart small /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Customizer({
  aiMode,
  setAiMode,
  apiKey,
  setApiKey,
  prompt,
  setPrompt,
  isGen,
  imageUrl,
  demoText,
  handleGenerate,
  downloadImage,
}) {
  return (
    <section className="section tint">
      <div className="container">
        <div className="eyebrow">AI Customizer</div>
        <h2 className="h2">Make your own sticker</h2>
        <p className="muted">
          Choose DEMO (no account) or OpenAI (paste API key) and generate a
          design.
        </p>

        {aiMode === 'openai' && (
          <div className="help">
            <strong>🔑 How to get your OpenAI API key</strong>
            <ol>
              <li>Go to the OpenAI platform and create an API key.</li>
              <li>Paste it into the box below (demo only).</li>
            </ol>
            <p className="warn">
              Never share your key publicly. For production, use a backend
              proxy.
            </p>
          </div>
        )}

        <div className="grid2 gap">
          <div className="panel">
            <label className="label">
              Mode
              <select
                value={aiMode}
                onChange={(e) => setAiMode(e.target.value)}
              >
                <option value="demo">DEMO (text preview)</option>
                <option value="openai">OpenAI Images (paste API key)</option>
              </select>
            </label>

            {aiMode === 'openai' && (
              <label className="label">
                OpenAI API key
                <input
                  type="password"
                  placeholder="sk-..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </label>
            )}

            <label className="label">
              Describe your sticker idea
              <textarea
                rows={6}
                placeholder="e.g., cute cat reading a book, white outline, glossy"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </label>

            <div className="row gap">
              <button
                className="btn primary"
                disabled={isGen}
                onClick={handleGenerate}
              >
                {isGen ? 'Generating…' : 'Generate'}
              </button>
              {imageUrl && (
                <button className="btn" onClick={downloadImage}>
                  Download PNG
                </button>
              )}
            </div>

            <p className="tiny muted">
              Tip: Client-side API calls expose your key and may hit CORS. For
              real projects, make a small server proxy.
            </p>
          </div>

          <div className="panel">
            <h3 className="h3">Preview</h3>
            {!imageUrl ? (
              <pre className="previewText">{demoText}</pre>
            ) : (
              <div className="imageWrap">
                <img src={imageUrl} alt="AI result" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- UPDATED Contact (your version) -------------------- */
function Contact() {
  return (
    <section className="section border">
      <div className="container grid2 gap">
        <div>
          <div className="eyebrow">Contact</div>
          <h2 className="h2">Get in touch</h2>
          <p className="muted">
            Custom bulk order? Partnership? Say hi—we’d love to help.
          </p>

          {/* ✅ Single clean form */}
          <form
            action={`https://formsubmit.co/${CONTACT_EMAIL}`}
            method="POST"
            className="panel space-y-4"
          >
            {/* FormSubmit options */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value="New StickIt message" />
            <input type="hidden" name="_template" value="box" />

            {/* Name */}
            <label className="label">
              Name
              <input
                name="name"
                required
                placeholder="Your name"
                className="input"
                autoComplete="name"
              />
            </label>

            {/* Email */}
            <label className="label">
              Email
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="input"
                autoComplete="email"
              />
            </label>

            {/* Phone */}
            <label className="label">
              Phone (optional)
              <input
                name="phone"
                type="tel"
                placeholder="+2012 345 67890"
                className="input"
                autoComplete="tel"
                pattern="^\+?\d{7,15}$"
                title="Enter a valid phone number (7–15 digits, optional +country code)"
              />
            </label>

            {/* Instagram username */}
            <label className="label">
              Instagram (optional)
              <div className="flex items-center gap-2">
                <span className="text-sm opacity-70">@</span>
                <input
                  name="instagram"
                  placeholder="username"
                  className="input flex-1"
                  pattern="^[A-Za-z0-9._]{1,30}$"
                  title="Letters, numbers, underscores, and dots (1–30 characters)"
                />
              </div>
            </label>

            {/* Facebook username */}
            <label className="label">
              Facebook (optional)
              <div className="flex items-center gap-2">
                <span className="text-sm opacity-70">@</span>
                <input
                  name="facebook"
                  placeholder="username"
                  className="input flex-1"
                  pattern="^[A-Za-z0-9.]{1,50}$"
                  title="Letters, numbers, and dots only (1–50 characters)"
                />
              </div>
            </label>

            {/* Message */}
            <label className="label">
              Message
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us about your idea or order"
                className="input"
              />
            </label>

            {/* Submit */}
            <button className="btn primary" type="submit">
              Send
            </button>
          </form>
        </div>

        {/* Contact info box (static) */}
        <div className="panel info">
          <div><b>Email:</b> {CONTACT_EMAIL}</div>
          <div><b>Instagram:</b> @stickit.eg</div>
          <div><b>Facebook:</b> @stickit.egypt</div>
          <div><b>Phone:</b> +20 100 000 0000</div>
        </div>
      </div>
    </section>
  );
}


function Auth({ onSignup, onLogin }) {
  const [mode, setMode] = useState('login'); // login | signup
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminCode, setAdminCode] = useState('');
  const [err, setErr] = useState('');

  async function doSignup(e) {
    e.preventDefault();
    setErr('');
    try {
      await onSignup({ name, email, password, adminCode });
      setName('');
      setEmail('');
      setPassword('');
      setAdminCode('');
      alert('Signed up successfully!');
    } catch (e) {
      setErr(e.message || e);
    }
  }

  async function doLogin(e) {
    e.preventDefault();
    setErr('');
    try {
      await onLogin({ email, password });
      setEmail('');
      setPassword('');
      alert('Logged in successfully!');
    } catch (e) {
      setErr(e.message || e);
    }
  }

  return (
    <section className="section">
      <div className="container grid2">
        <div>
          <div className="eyebrow">Authentication</div>
          <h2 className="h2">Login or Signup</h2>
          <p className="muted">
            Local demo auth — admin role can edit prices. To create an admin,
            use the admin code during signup.
          </p>

          <div className="panel">
            <div className="row gap" style={{ marginBottom: 12 }}>
              <button
                className={`btn ${mode === 'login' ? 'primary' : ''}`}
                onClick={() => setMode('login')}
              >
                Login
              </button>
              <button
                className={`btn ${mode === 'signup' ? 'primary' : ''}`}
                onClick={() => setMode('signup')}
              >
                Signup
              </button>
            </div>

            {err && (
              <div style={{ color: 'crimson', marginBottom: 8 }}>{err}</div>
            )}

            {mode === 'login' ? (
              <form onSubmit={doLogin}>
                <label className="label">
                  Email
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
                <label className="label">
                  Password
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </label>
                <button className="btn primary" type="submit">
                  Login
                </button>
              </form>
            ) : (
              <form onSubmit={doSignup}>
                <label className="label">
                  Name
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>
                <label className="label">
                  Email
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
                <label className="label">
                  Password
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </label>
                <label className="label">
                  Admin code (optional)
                  <input
                    value={adminCode}
                    onChange={(e) => setAdminCode(e.target.value)}
                    placeholder="Enter admin code to become admin"
                  />
                </label>
                <button className="btn primary" type="submit">
                  Create account
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="panel">
          <h3 className="h3">Why local auth?</h3>
          <p className="muted">
            This project runs entirely in your browser and uses localStorage for
            demo users. It's useful for prototyping UIs before adding a real
            backend and secure authentication.
          </p>
          <p className="muted">
            Admin code for demo: <code>{ADMIN_CODE}</code>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Icons + Styles (embedded) ---------------- */
function IconSticker({ big }) {
  const size = big ? 48 : 20;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M21 14c0 2.8-2.2 5-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h5l3 3 2 2v6z" />
      <path d="M14 3v3a2 2 0 0 0 2 2h3" />
    </svg>
  );
}
function IconCart({ small }) {
  const size = small ? 16 : 18;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

const css = `
:root{--c:#111;--muted:#666;--bg:#fff;--tint:#fafafa;--b:#eaeaea}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial;color:var(--c);background:var(--bg)}
a{color:inherit;text-decoration:none}
.container{max-width:1100px;margin:0 auto;padding:0 16px}
.section{padding:56px 0}
.tint{background:var(--tint)}
.border{border-top:1px solid var(--b)}
.bar{position:sticky;top:0;background:rgba(255,255,255,.95);backdrop-filter:blur(6px);border-bottom:1px solid var(--b);z-index:20}
.nav{display:flex;align-items:center;justify-content:space-between;height:64px;gap:16px}
.brand{display:flex;align-items:center;gap:8px;font-weight:800}
.brand .muted{font-weight:400;margin-left:6px;color:var(--muted);font-size:14px}
.links{display:flex;gap:14px;font-size:14px}
.links a{cursor:pointer}
.links a.active{font-weight:800}
.cart{font-size:14px;white-space:nowrap}
.h1{font-size:clamp(28px,4vw,44px);line-height:1.1;margin:0 0 12px;font-weight:900}
.h2{font-size:clamp(22px,3vw,32px);line-height:1.15;margin:0 0 12px;font-weight:800}
.h3{font-size:18px;font-weight:700;margin:0}
.lead{color:var(--muted);max-width:600px}
.muted{color:var(--muted)}
.highlight{background:linear-gradient(90deg,#ffedd5,#dbeafe);padding:0 6px;border-radius:6px}
.row{display:flex;gap:12px;align-items:center}
.between{justify-content:space-between}
.center{align-items:center}
.mb{margin-bottom:16px}
.mt{margin-top:8px}
.gap{gap:16px}
.btn{appearance:none;border:1px solid var(--c);background:#fff;color:var(--c);padding:10px 14px;border-radius:12px;font-size:14px;cursor:pointer}
.btn.primary{background:var(--c);color:#fff}
.badges{display:flex;gap:16px;color:var(--muted);font-size:14px;margin-top:10px}
.grid2{display:grid;grid-template-columns:1fr;gap:24px}
@media(min-width:900px){.grid2{grid-template-columns:1fr 1fr}}
.grid3{display:grid;grid-template-columns:1fr;gap:16px}
@media(min-width:900px){.grid3{grid-template-columns:repeat(3,1fr)}}
.mosaic{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.mosaicBox{aspect-ratio:1/1;border:1px solid var(--b);border-radius:16px;display:grid;place-items:center;color:#00000040}
.eyebrow{display:inline-block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);padding:4px 8px;border:1px solid var(--b);border-radius:999px}
.cards{display:grid;grid-template-columns:1fr;gap:18px}
@media(min-width:900px){.cards{grid-template-columns:repeat(3,1fr)}}
.card{border:1px solid var(--b);border-radius:16px;overflow:hidden;background:#fff;position:relative}
.thumb{aspect-ratio:16/10;background:#f5f5f5;display:grid;place-items:center}
.thumb img{width:100%;height:100%;object-fit:cover;display:block}
.thumbEmpty{opacity:.4}
.pad{padding:14px}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.tag{font-size:12px;padding:3px 8px;border:1px solid var(--b);border-radius:999px;color:var(--muted)}
.price{font-weight:800;font-size:18px}
.adminEdit{position:absolute;top:10px;left:10px;background:rgba(255,255,255,.95);border:1px solid var(--b);padding:6px 8px;border-radius:10px;font-size:12px;display:flex;gap:6px;align-items:center}
.adminEdit input{width:80px;padding:4px 6px;border:1px solid var(--b);border-radius:8px}
.panel{border:1px solid var(--b);border-radius:16px;padding:14px;background:#fff}
.label{display:block;font-size:14px;margin-bottom:8px}
.label input,.label select,.label textarea{width:100%;padding:10px 12px;border:1px solid var(--b);border-radius:10px;margin-top:6px;font:inherit}
.previewText{white-space:pre-wrap;background:#fafafa;border:1px dashed var(--b);border-radius:12px;padding:12px;min-height:260px}
.imageWrap{border:1px dashed var(--b);border-radius:12px;padding:10px;display:grid;place-items:center;min-height:260px;background:#fafafa}
.imageWrap img{max-width:100%;height:auto;display:block}
.help{background:#fff8e1;border:1px solid #f3e5ab;padding:12px;border-radius:12px;margin-bottom:16px;font-size:14px}
.warn{color:#b45309;font-size:12px;margin-top:6px}
.quote{border:1px solid var(--b);border-radius:16px;padding:14px;background:#fff;color:var(--muted);font-size:14px}
.ok{color:#16a34a;font-weight:600;font-size:12px;margin-left:6px}
.foot{display:flex;align-items:center;justify-content:space-between;height:56px}
.small{font-size:14px}
`;

const styles = { page: { minHeight: '100vh', background: '#fff' } };
