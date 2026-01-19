/* ============================================
   CHEZ MANDELA - MENU DATA
   ============================================

   To add images, place them in /images/menu/ folder
   and update the 'image' property for each item.

   Recommended image size: 400x300px (4:3 ratio)
   Supported formats: JPG, PNG, WebP
   ============================================ */

const menuData = {
    cocktails: [
        {
            id: 'c1',
            name: 'Mandela Sunrise',
            desc: 'Rhum, jus d\'orange, grenadine, passion',
            price: 12,
            image: 'images/menu/mandela-sunrise.jpg',
            icon: '🍹'
        },
        {
            id: 'c2',
            name: 'Ubuntu Mojito',
            desc: 'Rhum, menthe fraîche, citron vert, sucre de canne',
            price: 11,
            image: 'images/menu/ubuntu-mojito.jpg',
            icon: '🍹'
        },
        {
            id: 'c3',
            name: 'Soweto Sour',
            desc: 'Whisky, citron, sirop de sucre, blanc d\'œuf',
            price: 13,
            image: 'images/menu/soweto-sour.jpg',
            icon: '🥃'
        },
        {
            id: 'c4',
            name: 'Cape Town Spritz',
            desc: 'Aperol, prosecco, eau gazeuse, orange',
            price: 10,
            image: 'images/menu/cape-town-spritz.jpg',
            icon: '🍊'
        },
        {
            id: 'c5',
            name: 'Johannesburg Mule',
            desc: 'Vodka, gingembre, citron vert, bitters',
            price: 11,
            image: 'images/menu/johannesburg-mule.jpg',
            icon: '🍸'
        },
        {
            id: 'c6',
            name: 'Rainbow Nation',
            desc: 'Gin, curaçao, tonic, agrumes',
            price: 12,
            image: 'images/menu/rainbow-nation.jpg',
            icon: '🌈'
        }
    ],
    beers: [
        {
            id: 'b1',
            name: 'Castle Lager',
            desc: 'Lager sud-africaine classique - 33cl',
            price: 6,
            image: 'images/menu/castle-lager.jpg',
            icon: '🍺'
        },
        {
            id: 'b2',
            name: 'Windhoek',
            desc: 'Pilsner namibienne premium - 33cl',
            price: 7,
            image: 'images/menu/windhoek.jpg',
            icon: '🍺'
        },
        {
            id: 'b3',
            name: 'Black Label',
            desc: 'Lager forte et houblonnée - 33cl',
            price: 6,
            image: 'images/menu/black-label.jpg',
            icon: '🍺'
        },
        {
            id: 'b4',
            name: 'Savanna Dry',
            desc: 'Cidre sec sud-africain - 33cl',
            price: 7,
            image: 'images/menu/savanna-dry.jpg',
            icon: '🍏'
        },
        {
            id: 'b5',
            name: 'Amstel Pression',
            desc: 'Bière blonde à la pression - 50cl',
            price: 8,
            image: 'images/menu/amstel-pression.jpg',
            icon: '🍻'
        }
    ],
    wines: [
        {
            id: 'w1',
            name: 'Chenin Blanc',
            desc: 'Stellenbosch, vin blanc frais et fruité',
            price: 8,
            image: 'images/menu/chenin-blanc.jpg',
            icon: '🍷'
        },
        {
            id: 'w2',
            name: 'Pinotage',
            desc: 'Paarl, rouge emblématique sud-africain',
            price: 9,
            image: 'images/menu/pinotage.jpg',
            icon: '🍷'
        },
        {
            id: 'w3',
            name: 'Sauvignon Blanc',
            desc: 'Constantia, arômes de fruits tropicaux',
            price: 9,
            image: 'images/menu/sauvignon-blanc.jpg',
            icon: '🍷'
        },
        {
            id: 'w4',
            name: 'Shiraz',
            desc: 'Franschhoek, rouge épicé et puissant',
            price: 10,
            image: 'images/menu/shiraz.jpg',
            icon: '🍷'
        },
        {
            id: 'w5',
            name: 'Méthode Cap Classique',
            desc: 'Bulles fines, style champagne',
            price: 12,
            image: 'images/menu/cap-classique.jpg',
            icon: '🥂'
        }
    ],
    soft: [
        {
            id: 's1',
            name: 'Rooibos Glacé',
            desc: 'Thé rouge sud-africain, miel, citron',
            price: 5,
            image: 'images/menu/rooibos-glace.jpg',
            icon: '🧊'
        },
        {
            id: 's2',
            name: 'Ginger Beer Maison',
            desc: 'Boisson au gingembre épicée',
            price: 5,
            image: 'images/menu/ginger-beer.jpg',
            icon: '🫚'
        },
        {
            id: 's3',
            name: 'Limonade Passion',
            desc: 'Citron, fruit de la passion, menthe',
            price: 6,
            image: 'images/menu/limonade-passion.jpg',
            icon: '🍋'
        },
        {
            id: 's4',
            name: 'Jus de Mangue',
            desc: 'Mangue fraîche pressée',
            price: 5,
            image: 'images/menu/jus-mangue.jpg',
            icon: '🥭'
        },
        {
            id: 's5',
            name: 'Coca-Cola / Fanta / Sprite',
            desc: 'Classiques - 33cl',
            price: 4,
            image: 'images/menu/sodas.jpg',
            icon: '🥤'
        }
    ],
    snacks: [
        {
            id: 'sn1',
            name: 'Biltong',
            desc: 'Viande séchée épicée traditionnelle',
            price: 10,
            image: 'images/menu/biltong.jpg',
            icon: '🥩'
        },
        {
            id: 'sn2',
            name: 'Boerewors Bites',
            desc: 'Saucisse grillée, sauce peri-peri',
            price: 12,
            image: 'images/menu/boerewors.jpg',
            icon: '🌭'
        },
        {
            id: 'sn3',
            name: 'Samosas',
            desc: 'Bœuf épicé ou végétarien (3 pcs)',
            price: 8,
            image: 'images/menu/samosas.jpg',
            icon: '🥟'
        },
        {
            id: 'sn4',
            name: 'Piri Piri Chicken Wings',
            desc: 'Ailes de poulet sauce pimentée (6 pcs)',
            price: 14,
            image: 'images/menu/piri-piri-wings.jpg',
            icon: '🍗'
        },
        {
            id: 'sn5',
            name: 'Chakalaka Dip',
            desc: 'Sauce épicée, pain pita croustillant',
            price: 9,
            image: 'images/menu/chakalaka.jpg',
            icon: '🫕'
        },
        {
            id: 'sn6',
            name: 'Bobotie Spring Rolls',
            desc: 'Viande épicée en rouleau croustillant (4 pcs)',
            price: 11,
            image: 'images/menu/bobotie-rolls.jpg',
            icon: '🥢'
        }
    ]
};

// Category metadata
const categories = {
    cocktails: { name: 'Cocktails', icon: '🍸' },
    beers: { name: 'Bières', icon: '🍺' },
    wines: { name: 'Vins', icon: '🍷' },
    soft: { name: 'Soft Drinks', icon: '🍹' },
    snacks: { name: 'Snacks', icon: '🍕' }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { menuData, categories };
}
