const STORE_CONFIG = {
    brandName: "WrapCraft Studio",
    tagline: "Bespoke Gift Wrapping & Trousseau Packaging",
    whatsappNumber: "919876543210", // Replace with your WhatsApp number (with country code, no +)
    phoneDisplay: "+91 98765 43210",
    email: "orders@wrapcraftstudio.in",
    address: "M-42, Greater Kailash II, New Delhi, 110048"
};

// 28 Distinct Gift Packing Designs across 6 Packing Styles
const PACKING_DESIGNS = [
    // PREMIUM DESIGNS (Shown on Home Page + All Designs Page)
    {
        id: 1,
        name: "Royal Velvet Shagun Trunk",
        style: "Wedding & Trousseau",
        price: 1499,
        isPremium: true,
        badge: "Bestseller",
        materials: "Maroon Silk Velvet, Brass Latches, Zardozi Border",
        desc: "Handcrafted wooden trunk wrapped in plush velvet with antique gold corners for bridal gifts.",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Imperial Gold Foil Magnetic Box",
        style: "Luxury Rigid Boxes",
        price: 899,
        isPremium: true,
        badge: "Premium",
        materials: "1400 GSM Rigid Board, Satin Ribbon, Wax Seal",
        desc: "Deep emerald matte rigid box finished with custom gold calligraphy and embossed wax seal.",
        image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Japanese Furoshiki Silk Wrap",
        style: "Furoshiki Fabric Wrap",
        price: 749,
        isPremium: true,
        badge: "Eco-Luxury",
        materials: "Pure Banarasi Art Silk, Dried Baby's Breath",
        desc: "Zero-waste traditional Japanese knot-wrapping technique using reusable handwoven silk cloth.",
        image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Maharaja Brass Urli Hamper Basket",
        style: "Hamper Baskets",
        price: 1650,
        isPremium: true,
        badge: "Royal Edition",
        materials: "Hammered Brass Tray, Net Tulle, Mogra Strings",
        desc: "Grand festive hamper assembly in an heirloom brass urli decorated with faux florals and net.",
        image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 5,
        name: "Acrylic Crystal Ring Platter",
        style: "Wedding & Trousseau",
        price: 1899,
        isPremium: true,
        badge: "Bridal Special",
        materials: "Clear Cast Acrylic, Pearl Strings, Velvet Cushion",
        desc: "Transparent luxury platter with dual velvet ring slots, mirror base, and LED fairy lights.",
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Executive Leatherette Wine & Gift Case",
        style: "Corporate Gifting",
        price: 1299,
        isPremium: true,
        badge: "Corporate Choice",
        materials: "Vegan Tan Leather, Suede Lining, Brass Buckle",
        desc: "Structured tan leatherette presentation case with custom metal logo plate and suede compartments.",
        image: "https://images.unsplash.com/photo-1589782182703-2aaa69037b5b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Botanical Pressed Flower Keepsake Box",
        style: "Eco & Kraft",
        price: 699,
        isPremium: true,
        badge: "Artisan Pick",
        materials: "Handmade Cotton Rag Paper, Real Pressed Ferns",
        desc: "Deckle-edged handmade paper wrap embedded with real pressed wildflowers and jute twine.",
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Pearl & Organza Saree Trousseau Tray",
        style: "Wedding & Trousseau",
        price: 1199,
        isPremium: true,
        badge: "Trending",
        materials: "Pinewood Tray, Shimmer Organza, Pearl Lace",
        desc: "Elegant saree and lehenga folding presentation with pleated shimmer organza and pearl borders.",
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=800&q=80"
    },

    // STANDARD & SPECIALTY DESIGNS (Shown on All Designs Page)
    {
        id: 9,
        name: "Classic Kraft & Cinnamon Stick Wrap",
        style: "Eco & Kraft",
        price: 299,
        isPremium: false,
        badge: "Eco Friendly",
        materials: "Recycled Brown Kraft, Cinnamon, Hemp Cord",
        desc: "Warm rustic brown paper wrap accented with aromatic cinnamon sticks and dried orange slices.",
        image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10,
        name: "Pastel Blush Satin Bow Gift Box",
        style: "Luxury Rigid Boxes",
        price: 449,
        isPremium: false,
        badge: "Birthday Favorite",
        materials: "Matte Blush Board, Double-Faced Satin Ribbon",
        desc: "Soft rose-pink rigid box topped with an oversized hand-tied French satin bow.",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 11,
        name: "Woven Cane Picnic Hamper Basket",
        style: "Hamper Baskets",
        price: 799,
        isPremium: false,
        badge: "Reusable",
        materials: "Natural Rattan Cane, Gingham Cloth Liner",
        desc: "Handwoven cane basket with handle, shredded crinkle filler, and clear cellophane dome wrap.",
        image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 12,
        name: "Indigo Block-Print Cotton Potli Pack",
        style: "Furoshiki Fabric Wrap",
        price: 349,
        isPremium: false,
        badge: "Handcrafted",
        materials: "Jaipuri Block-Print Cotton, Gota Drawstring",
        desc: "Traditional Rajasthani indigo printed fabric wrap ideal for dry fruits, jewelry, and return gifts.",
        image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 13,
        name: "Midnight Black & Gold Geometric Wrap",
        style: "Luxury Rigid Boxes",
        price: 499,
        isPremium: false,
        badge: "Modern",
        materials: "Textured Noir Paper, Metallic Gold Grosgrain",
        desc: "Sleek matte black packaging with sharp metallic gold ribbon styling for watches and perfumes.",
        image: "https://images.unsplash.com/photo-1589782182703-2aaa69037b5b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 14,
        name: "Marigold & Gota Festive Thali Wrap",
        style: "Wedding & Trousseau",
        price: 649,
        isPremium: false,
        badge: "Festive",
        materials: "Steel/Brass Thali, Faux Marigold, Gota Patti Net",
        desc: "Vibrant yellow and orange festive platter wrap tailored for Haldi, Mehndi, and Diwali gifting.",
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 15,
        name: "Minimalist Matte Sleeve Corporate Box",
        style: "Corporate Gifting",
        price: 399,
        isPremium: false,
        badge: "Bulk Ready",
        materials: "350 GSM Art Card Sleeve, Custom Brand Sticker",
        desc: "Clean sliding drawer box with custom brand belly-band for onboarding kits and client hampers.",
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 16,
        name: "Rustic Pinewood Crate with Fairy Lights",
        style: "Hamper Baskets",
        price: 849,
        isPremium: false,
        badge: "Glowing",
        materials: "Seasoned Pinewood, Warm Micro-LEDs, Tulle",
        desc: "Slatted wooden crate filled with wood-wool, warm battery fairy lights, and crystal-clear shrink wrap.",
        image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 17,
        name: "Kids Pastel Unicorn & Star Foil Wrap",
        style: "Kids & Celebration",
        price: 249,
        isPremium: false,
        badge: "Kids Special",
        materials: "Glossy Holographic Paper, Curly Ribbons, Tag",
        desc: "Cheerful pastel rainbow wrapping with layered curly ribbons and matching birthday name tag.",
        image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 18,
        name: "Vintage Newspaper & Wax Seal Parcel",
        style: "Eco & Kraft",
        price: 329,
        isPremium: false,
        badge: "Vintage",
        materials: "Antique Print Kraft, Crimson Sealing Wax, Twine",
        desc: "Old-world post-office inspired wrap sealed with a hand-stamped crimson brass crest.",
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 19,
        name: "Organza Sheer Wine & Bottle Bag",
        style: "Furoshiki Fabric Wrap",
        price: 279,
        isPremium: false,
        badge: "Party Pick",
        materials: "Crushed Tissue Organza, Gold Tassel Cord",
        desc: "Translucent pleated fabric wrap designed specifically for champagne, wine, or gourmet olive oil bottles.",
        image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 20,
        name: "Hexagon Velvet Chocolate & Mithai Box",
        style: "Luxury Rigid Boxes",
        price: 549,
        isPremium: false,
        badge: "Festive",
        materials: "Velvet Flocked Board, Gold Cavity Divider",
        desc: "Six-sided royal jewel-toned box with food-grade golden cavities for artisanal sweets and truffles.",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 21,
        name: "Boho Macrame & Jute Basket Wrap",
        style: "Hamper Baskets",
        price: 729,
        isPremium: false,
        badge: "Boho Chic",
        materials: "Braided Jute Basket, Cotton Macrame Fringe",
        desc: "Earthy bohemian hamper base finished with knotted cotton macrame lace and pampas grass.",
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 22,
        name: "Bandhani Tie-Dye Dupatta Saree Wrap",
        style: "Wedding & Trousseau",
        price: 699,
        isPremium: false,
        badge: "Traditional",
        materials: "Silk Bandhani Fabric, Mirror Work Lace",
        desc: "Vibrant red and yellow Bandhani cloth packaging with mirror-work borders for wedding garments.",
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 23,
        name: "Diwali Lantern Cutout LED Box",
        style: "Luxury Rigid Boxes",
        price: 599,
        isPremium: false,
        badge: "Diwali Special",
        materials: "Laser-Cut Gold Card, Translucent Vellum",
        desc: "Intricate jali-pattern box that glows like a lantern when the included tea-light is switched on.",
        image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 24,
        name: "Eco-Seed Paper Plantable Gift Wrap",
        style: "Eco & Kraft",
        price: 379,
        isPremium: false,
        badge: "Zero Waste",
        materials: "Basil & Marigold Seed Paper, Soy Ink Print",
        desc: "100% biodegradable wrapping paper embedded with real seeds—plant the wrapper after unwrapping!",
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 25,
        name: "Corporate Magnetic Tech & Diary Box",
        style: "Corporate Gifting",
        price: 529,
        isPremium: false,
        badge: "B2B Popular",
        materials: "Navy Linen Paper, Custom Die-Cut EVA Foam",
        desc: "Precision foam-cut interior box tailored to hold bottles, diaries, pens, and gadgets securely.",
        image: "https://images.unsplash.com/photo-1589782182703-2aaa69037b5b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 26,
        name: "Baby Shower Pastel Hot-Air Balloon Basket",
        style: "Kids & Celebration",
        price: 949,
        isPremium: false,
        badge: "Baby Shower",
        materials: "Wicker Basket, Pastel Balloons, Teddy Accent",
        desc: "Whimsical baby announcement basket topped with a floating mini balloon canopy and tulle.",
        image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 27,
        name: "Kalamkari Hand-Painted Fabric Wrap",
        style: "Furoshiki Fabric Wrap",
        price: 459,
        isPremium: false,
        badge: "Artisanal",
        materials: "Pure Mulmul Cotton, Natural Vegetable Dyes",
        desc: "Heritage Kalamkari motif cloth wrap tied with wooden beads and handmade cotton tassels.",
        image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 28,
        name: "Transparent Dome Floral Bouquet Box",
        style: "Kids & Celebration",
        price: 629,
        isPremium: false,
        badge: "Anniversary",
        materials: "Clear PVC Cylinder, Velvet Base, Satin Bow",
        desc: "360-degree crystal view cylinder box ideal for chocolates, perfumes, and preserved roses.",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
    }
];


// Inject Animation CSS & Tailwind Config Dynamically
(function injectBaseStyles() {
    const style = document.createElement("style");
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
            body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #FAF7F2; color: #1C1917; overflow-x: hidden; }
                .font-serif-display { font-family: 'Cormorant Garamond', serif; }
                    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1); }
                        .reveal.active { opacity: 1; transform: translateY(0); }
                            @keyframes floatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
                                .animate-float { animation: floatSlow 5s ease-in-out infinite; }
                                    .card-zoom img { transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
                                        .card-zoom:hover img { transform: scale(1.07); }
                                          `;
    document.head.appendChild(style);
})();


// Fetch & Render Shared Header and Footer Partials
async function renderLayout() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const headerEl = document.getElementById("site-header");
    const footerEl = document.getElementById("site-footer");

    try {
        const [headerRes, footerRes] = await Promise.all([
            headerEl ? fetch("header.html") : Promise.resolve(null),
            footerEl ? fetch("footer.html") : Promise.resolve(null)
        ]);

        if (headerEl && headerRes && headerRes.ok) {
            headerEl.innerHTML = await headerRes.text();

            // Highlight active desktop nav link
            headerEl.querySelectorAll("[data-nav-link]").forEach(link => {
                if (link.getAttribute("href") === currentPage) {
                    link.classList.remove("text-stone-600");
                    link.classList.add("text-rose-900", "border-b-2", "border-rose-900", "pb-1");
                }
            });

            // Highlight active mobile nav link
            headerEl.querySelectorAll("[data-mobile-link]").forEach(link => {
                if (link.getAttribute("href") === currentPage) {
                    link.classList.remove("text-stone-700", "font-medium");
                    link.classList.add("bg-rose-900/10", "text-rose-900", "font-bold");
                }
            });

            // Bind mobile hamburger button
            document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
                document.getElementById("mobile-menu")?.classList.toggle("hidden");
            });
        }

        if (footerEl && footerRes && footerRes.ok) {
            footerEl.innerHTML = await footerRes.text();

            const yearEl = document.getElementById("footer-year");
            if (yearEl) yearEl.textContent = new Date().getFullYear();

            footerEl.querySelectorAll("[data-store-address]").forEach(el => {
                el.textContent = STORE_CONFIG.address;
            });
            footerEl.querySelectorAll("[data-store-phone]").forEach(el => {
                el.textContent = STORE_CONFIG.phoneDisplay;
            });
        }

        // Sync brand name across header & footer from STORE_CONFIG
        document.querySelectorAll("[data-brand-name]").forEach(el => {
            el.textContent = STORE_CONFIG.brandName;
        });
    } catch (err) {
        console.error("Error loading header/footer partials:", err);
    }
}

// Create Design Card HTML
function createDesignCard(design, index) {
    const delay = (index % 4) * 80;
    return `
        <div class="reveal card-zoom bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200/70 flex flex-col justify-between" style="transition-delay: ${delay}ms">
              <div>
                      <div class="relative h-60 overflow-hidden bg-stone-100">
                                <img src="${design.image}" alt="${design.name}" loading="lazy" class="w-full h-full object-cover">
                                          <span class="absolute top-3 left-3 bg-stone-900/85 backdrop-blur-sm text-amber-200 text-xs font-semibold px-3 py-1 rounded-full">${design.badge}</span>
                                                    ${design.isPremium ? `<span class="absolute top-3 right-3 bg-amber-500 text-stone-950 text-[11px] font-bold px-2.5 py-1 rounded-full shadow">★ PREMIUM</span>` : ""}
                                                            </div>
                                                                    <div class="p-5">
                                                                              <p class="text-xs font-semibold uppercase tracking-wider text-rose-900 mb-1">${design.style}</p>
                                                                                        <h3 class="font-serif-display text-xl font-bold text-stone-900 leading-snug mb-2">${design.name}</h3>
                                                                                                  <p class="text-xs text-stone-500 mb-3 line-clamp-2">${design.desc}</p>
                                                                                                            <div class="bg-stone-50 rounded-lg p-2.5 text-[11px] text-stone-600 border border-stone-100">
                                                                                                                        <span class="font-semibold text-stone-800">Materials:</span> ${design.materials}
                                                                                                                                  </div>
                                                                                                                                          </div>
                                                                                                                                                </div>
                                                                                                                                                      <div class="px-5 pb-5 pt-2 flex items-center justify-between border-t border-stone-100">
                                                                                                                                                              <div>
                                                                                                                                                                        <span class="text-xs text-stone-400 block">Starting at</span>
                                                                                                                                                                                  <span class="text-lg font-bold text-stone-900">₹${design.price}</span>
                                                                                                                                                                                          </div>
                                                                                                                                                                                                  <button onclick="openOrderModal(${design.id})" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-full transition shadow-sm flex items-center gap-1.5">
                                                                                                                                                                                                            <span>Order on WhatsApp</span>
                                                                                                                                                                                                                    </button>
                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                `;
}


// Modal & WhatsApp Logic
let selectedDesign = null;

function openOrderModal(designId) {
    selectedDesign = PACKING_DESIGNS.find(d => d.id === designId);
    if (!selectedDesign) return;
    document.getElementById("modal-design-name").textContent = selectedDesign.name;
    document.getElementById("modal-design-meta").textContent = `${selectedDesign.style} • ₹${selectedDesign.price} per unit`;
    document.getElementById("modal-qty").value = 1;
    document.getElementById("modal-note").value = "";
    document.getElementById("order-modal").classList.remove("hidden");
}

function closeOrderModal() {
    document.getElementById("order-modal").classList.add("hidden");
}

function openQuickWhatsApp(message) {
    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "modal-confirm-btn" && selectedDesign) {
        const qty = document.getElementById("modal-qty").value || 1;
        const mode = document.getElementById("modal-mode").value;
        const note = document.getElementById("modal-note").value.trim();
        const total = selectedDesign.price * qty;

        const text = `Hello *${STORE_CONFIG.brandName}*! I would like to order a gift packing design:\n\n` +
            `🎁 *Design:* ${selectedDesign.name} (#${selectedDesign.id})\n` +
            `✨ *Packing Style:* ${selectedDesign.style}\n` +
            `📦 *Quantity:* ${qty}\n` +
            `🚚 *Service Mode:* ${mode}\n` +
            `💰 *Estimated Total:* ₹${total}\n` +
            (note ? `💌 *Gift Tag Note:* "${note}"\n` : "") +
            `\nPlease confirm availability and share next steps.`;

        openQuickWhatsApp(text);
        closeOrderModal();
    }
});

// Scroll Reveal Observer
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
    renderLayout();
    setTimeout(initAnimations, 60);
});