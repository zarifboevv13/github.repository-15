import { useState, useEffect } from 'react';
import './styles/Menu.css';

const Menu = () => {
    const [selectedDay, setSelectedDay] = useState(new Date().getDay());
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [cart, setCart] = useState([]);
    const [cartTotal, setCartTotal] = useState(0);

    const days = [
        'Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'
    ];

    const categories = [
        { id: 'all', name: 'Barchasi', icon: '🍽' },
        { id: 'soup', name: 'Sho`rvalar', icon: '🍲' },
        { id: 'main', name: 'Asosiy taomlar', icon: '🍛' },
        { id: 'salad', name: 'Salatlar', icon: '🥗' },
        { id: 'drink', name: 'Ichimliklar', icon: '🥤' },
        { id: 'dessert', name: 'Shirinliklar', icon: '🍰' }
    ];

    const menuItems = [
        {
            id: 1,
            name: 'Moshqo`rda',
            description: 'Sigir go`shti, no`xod, sabzavotlar',
            price: 12000,
            category: 'soup',
            calories: 350,
            image: '🍲',
            available: [1, 2, 3, 4, 5]
        },
        {
            id: 2,
            name: 'Osh',
            description: 'Guruch, sabzavotlar, go`sht',
            price: 15000,
            category: 'main',
            calories: 450,
            image: '🍛',
            available: [1, 2, 3, 4, 5]
        },
        {
            id: 3,
            name: 'Mastava',
            description: 'Guruch, sabzavotlar, go\'sht',
            price: 12000,
            category: 'soup',
            calories: 320,
            image: '🥘',
            available: [1, 3, 5]
        },
        {
            id: 4,
            name: 'Chuchvara',
            description: 'Un, go\'sht, sabzavotlar',
            price: 14000,
            category: 'main',
            calories: 380,
            image: '🥟',
            available: [2, 4, 6]
        },
        {
            id: 5,
            name: 'Pomidor salati',
            description: 'Pomidor, bodring, piyoz',
            price: 5000,
            category: 'salad',
            calories: 120,
            image: '🥗',
            available: [1, 2, 3, 4, 5, 6]
        },
        {
            id: 6,
            name: 'Non va choy',
            description: 'Non, qaymoq, choy',
            price: 4000,
            category: 'dessert',
            calories: 250,
            image: '🍞',
            available: [1, 2, 3, 4, 5, 6]
        },
        {
            id: 7,
            name: 'Kompot',
            description: 'Quruq mevalar kompoti',
            price: 3000,
            category: 'drink',
            calories: 150,
            image: '🥤',
            available: [1, 2, 3, 4, 5, 6]
        },
        {
            id: 8,
            name: 'Sho\'rva',
            description: 'Go\'shtli sho\'rva',
            price: 11000,
            category: 'soup',
            calories: 280,
            image: '🍵',
            available: [1, 4, 5]
        },
        {
            id: 9,
            name: 'Kartoshka pyuresi',
            description: 'Kartoshka, süt, saryog\'',
            price: 10000,
            category: 'main',
            calories: 300,
            image: '🥔',
            available: [2, 3, 6]
        }
    ];

    const todaySpecial = {
        day: selectedDay,
        special: 'Moshxo\'rda + Non + Kompot',
        price: 18000,
        discount: 20,
        description: 'Bugungi maxsus taklif!'
    };

    const addToCart = (item) => {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
            setCart(cart.map(cartItem =>
                cartItem.id === item.id
                    ? { ...cartItem, quantity: cartItem.quantity + 1 }
                    : cartItem
            ));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
    };

    const removeFromCart = (itemId) => {
        setCart(cart.filter(item => item.id !== itemId));
    };

    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(itemId);
            return;
        }
        setCart(cart.map(item =>
            item.id === itemId ? { ...item, quantity: newQuantity } : item
        ));
    };

    const clearCart = () => {
        setCart([]);
    };

    useEffect(() => {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        setCartTotal(total);
    }, [cart]);

    const filteredItems = menuItems.filter(item => {
        if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
        return item.available.includes(selectedDay);
    });

    return (
        <div className="menu-container">
            {/* Header */}
            <header className="menu-header">
                <div className="header-content">
                    <h1>🍽 Maktab Oshxonasi Menyusi</h1>
                    <p className="subtitle">Har kungi yangi va mazali taomlar</p>
                </div>
                <div className="cart-summary" onClick={() => document.querySelector('.cart-sidebar').classList.add('open')}>
                    <span className="cart-icon">🛒</span>
                    <span className="cart-count">{cart.length}</span>
                    <span className="cart-total">{cartTotal.toLocaleString()} so'm</span>
                </div>
            </header>

            {/* Controls */}
            <div className="menu-controls">
                <div className="day-selector">
                    <h3>Kunni tanlang:</h3>
                    <div className="day-buttons">
                        {days.map((day, index) => (
                            <button
                                key={index}
                                className={`day-btn ${selectedDay === index ? 'active' : ''}`}
                                onClick={() => setSelectedDay(index)}
                            >
                                {day}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="category-selector">
                    <h3>Turkumni tanlang:</h3>
                    <div className="category-buttons">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(category.id)}
                            >
                                <span className="category-icon">{category.icon}</span>
                                <span>{category.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Today's Special */}
            <div className="special-offer">
                <div className="special-badge">🔥 Maxsus taklif</div>
                <div className="special-content">
                    <h3>Bugungi maxsus taom: {todaySpecial.special}</h3>
                    <p>{todaySpecial.description}</p>
                    <div className="special-price">
                        <span className="old-price">{(todaySpecial.price / (1 - todaySpecial.discount/100)).toLocaleString()} so'm</span>
                        <span className="new-price">{todaySpecial.price.toLocaleString()} so'm</span>
                        <span className="discount">-{todaySpecial.discount}%</span>
                    </div>
                    <button 
                        className="add-special-btn"
                        onClick={() => addToCart({...menuItems[0], price: todaySpecial.price})}
                    >
                        Maxsus taklifni qo'shish
                    </button>
                </div>
            </div>

            {/* Menu Items Grid */}
            <div className="menu-items">
                <h2>{days[selectedDay]} kuni menyusi</h2>
                <div className="items-grid">
                    {filteredItems.map(item => (
                        <div key={item.id} className="menu-item-card">
                            <div className="item-image">
                                {item.image}
                            </div>
                            <div className="item-content">
                                <div className="item-header">
                                    <h3>{item.name}</h3>
                                    <span className="item-price">{item.price.toLocaleString()} so'm</span>
                                </div>
                                <p className="item-description">{item.description}</p>
                                <div className="item-details">
                                    <span className="calories">🔥 {item.calories} kaloriya</span>
                                    <span className={`availability ${item.available.includes(selectedDay) ? 'available' : 'unavailable'}`}>
                                        {item.available.includes(selectedDay) ? '✅ Mavjud' : '❌ Mavjud emas'}
                                    </span>
                                </div>
                                <div className="item-actions">
                                    <button 
                                        className="add-to-cart-btn"
                                        onClick={() => addToCart(item)}
                                        disabled={!item.available.includes(selectedDay)}
                                    >
                                        Savatga qo'shish
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Nutrition Info */}
            <div className="nutrition-info">
                <h3>⚖️ Oziq-ovqat qiymatlari</h3>
                <div className="nutrition-grid">
                    <div className="nutrition-item">
                        <div className="nutrition-icon">🍎</div>
                        <div>
                            <h4>Vitaminlar</h4>
                            <p>Kunlik ehtiyojning 40%</p>
                        </div>
                    </div>
                    <div className="nutrition-item">
                        <div className="nutrition-icon">💪</div>
                        <div>
                            <h4>Protein</h4>
                            <p>Kunlik ehtiyojning 35%</p>
                        </div>
                    </div>
                    <div className="nutrition-item">
                        <div className="nutrition-icon">🔥</div>
                        <div>
                            <h4>Kaloriya</h4>
                            <p>O'rtacha 300-450 kal</p>
                        </div>
                    </div>
                    <div className="nutrition-item">
                        <div className="nutrition-icon">⏰</div>
                        <div>
                            <h4>Ovqatlanish vaqti</h4>
                            <p>12:00 - 14:00</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cart Sidebar */}
            <div className="cart-sidebar">
                <div className="cart-header">
                    <h3>🛒 Savatingiz</h3>
                    <button className="close-cart" onClick={() => document.querySelector('.cart-sidebar').classList.remove('open')}>
                        ✕
                    </button>
                </div>
                
                {cart.length === 0 ? (
                    <div className="empty-cart">
                        <div className="empty-icon">🛒</div>
                        <p>Savat bo'sh</p>
                        <button 
                            className="continue-shopping"
                            onClick={() => document.querySelector('.cart-sidebar').classList.remove('open')}
                        >
                            Xaridni davom ettirish
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cart.map(item => (
                                <div key={item.id} className="cart-item">
                                    <div className="cart-item-info">
                                        <span className="cart-item-name">{item.name}</span>
                                        <span className="cart-item-price">{item.price.toLocaleString()} so'm</span>
                                    </div>
                                    <div className="cart-item-controls">
                                        <button 
                                            className="quantity-btn minus"
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >
                                            -
                                        </button>
                                        <span className="quantity">{item.quantity}</span>
                                        <button 
                                            className="quantity-btn plus"
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                        <button 
                                            className="remove-btn"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            ❌
                                        </button>
                                    </div>
                                    <div className="cart-item-total">
                                        {(item.price * item.quantity).toLocaleString()} so'm
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        <div className="cart-total-section">
                            <div className="total-line">
                                <span>Jami:</span>
                                <span>{cartTotal.toLocaleString()} so'm</span>
                            </div>
                            <div className="total-line discount">
                                <span>Chegirma (10%):</span>
                                <span>-{(cartTotal * 0.1).toLocaleString()} so'm</span>
                            </div>
                            <div className="total-line final">
                                <span>To'lash miqdori:</span>
                                <span>{(cartTotal * 0.9).toLocaleString()} so'm</span>
                            </div>
                        </div>
                        
                        <div className="cart-actions">
                            <button className="clear-cart-btn" onClick={clearCart}>
                                Savatni tozalash
                            </button>
                            <button className="checkout-btn">
                                💳 To'lash
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Footer */}
            <footer className="menu-footer">
                <p>📍 Oshxona manzili: 2-qavat, 201-xona</p>
                <p>⏰ Ish vaqti: 8:00 - 16:00</p>
                <p>📞 Aloqa: +99871 123 45 67</p>
                <p className="copyright">© 2024 Maktab Oshxonasi. Barcha narxlar so'mda</p>
            </footer>
        </div>
    );
};

export default Menu;