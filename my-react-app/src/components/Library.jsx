import { useState, useEffect } from 'react';
import './styles/Library.css';

const Library = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedGenre, setSelectedGenre] = useState('all');
    const [borrowedBooks, setBorrowedBooks] = useState([]);
    const [sortBy, setSortBy] = useState('title');

    const categories = [
        { id: 'all', name: 'Barcha kitoblar', icon: '📚' },
        { id: 'fiction', name: 'Badiiy adabiyot', icon: '📖' },
        { id: 'science', name: 'Ilmiy adabiyot', icon: '🔬' },
        { id: 'textbook', name: 'O\'quv qo\'llanmalar', icon: '📓' },
        { id: 'history', name: 'Tarixiy', icon: '🏛️' },
        { id: 'biography', name: 'Biografiya', icon: '👤' }
    ];

    const genres = [
        { id: 'all', name: 'Barcha janrlar' },
        { id: 'classic', name: 'Klassika' },
        { id: 'modern', name: 'Zamonaviy' },
        { id: 'poetry', name: 'She\'riyat' },
        { id: 'drama', name: 'Drama' },
        { id: 'fantasy', name: 'Fantastika' }
    ];

    const [books, setBooks] = useState([
        {
            id: 1,
            title: 'O\'tkan kunlar',
            author: 'Abdulla Qodiriy',
            category: 'fiction',
            genre: 'classic',
            year: 1926,
            pages: 320,
            isbn: '978-9943-480-00-5',
            available: true,
            copies: 5,
            borrowed: 2,
            cover: '📘',
            description: 'O\'zbek adabiyotining durdona asari. XX asr boshlaridagi turmushni aks ettiradi.',
            rating: 4.8
        },
        {
            id: 2,
            title: 'Kecha va kunduz',
            author: 'Cho\'lpon',
            category: 'fiction',
            genre: 'classic',
            year: 1936,
            pages: 280,
            isbn: '978-9943-480-01-2',
            available: false,
            copies: 3,
            borrowed: 3,
            cover: '📙',
            description: 'Yosh avlodning intilishlari va kurashlarini tasvirlaydi.',
            rating: 4.6
        },
        {
            id: 3,
            title: 'Matematika 9-sinf',
            author: 'Sh. Alimov',
            category: 'textbook',
            genre: 'modern',
            year: 2023,
            pages: 240,
            isbn: '978-9943-480-02-9',
            available: true,
            copies: 15,
            borrowed: 8,
            cover: '📐',
            description: '9-sinf o\'quvchilari uchun matematika darsligi.',
            rating: 4.2
        },
        {
            id: 4,
            title: 'Fizika asoslari',
            author: 'S. Xolmuhamedov',
            category: 'textbook',
            genre: 'modern',
            year: 2022,
            pages: 350,
            isbn: '978-9943-480-03-6',
            available: true,
            copies: 10,
            borrowed: 4,
            cover: '⚛️',
            description: 'Fizika fanining asosiy qonun va tamoyillari.',
            rating: 4.5
        },
        {
            id: 5,
            title: 'Buyuk ipak yo\'li',
            author: 'T. Qosimov',
            category: 'history',
            genre: 'modern',
            year: 2018,
            pages: 420,
            isbn: '978-9943-480-04-3',
            available: true,
            copies: 7,
            borrowed: 3,
            cover: '🛣️',
            description: 'Qadimgi savdo yo\'lining tarixi va ahamiyati.',
            rating: 4.7
        },
        {
            id: 6,
            title: 'Al-Xorazmiy hayoti',
            author: 'M. Yusupov',
            category: 'biography',
            genre: 'classic',
            year: 2020,
            pages: 380,
            isbn: '978-9943-480-05-0',
            available: true,
            copies: 6,
            borrowed: 1,
            cover: '👨‍🔬',
            description: 'Buyuk matematik va astronomning hayot yo\'li.',
            rating: 4.9
        },
        {
            id: 7,
            title: 'Sariq devni minib',
            author: 'Xudoyberdi To\'xtaboyev',
            category: 'fiction',
            genre: 'drama',
            year: 1958,
            pages: 310,
            isbn: '978-9943-480-06-7',
            available: true,
            copies: 4,
            borrowed: 2,
            cover: '📕',
            description: 'Urushdan keyingi davrning ijtimoiy hayoti.',
            rating: 4.4
        },
        {
            id: 8,
            title: 'Kimyo laboratoriyasi',
            author: 'Z. Nazarov',
            category: 'textbook',
            genre: 'modern',
            year: 2021,
            pages: 200,
            isbn: '978-9943-480-07-4',
            available: true,
            copies: 12,
            borrowed: 5,
            cover: '🧪',
            description: 'Kimyo laboratoriya mashg\'ulotlari uchun qo\'llanma.',
            rating: 4.3
        },
        {
            id: 9,
            title: 'O\'zbekiston geografiyasi',
            author: 'R. Qodirov',
            category: 'science',
            genre: 'modern',
            year: 2019,
            pages: 280,
            isbn: '978-9943-480-08-1',
            available: false,
            copies: 8,
            borrowed: 8,
            cover: '🗺️',
            description: 'O\'zbekistonning tabiiy geografik xususiyatlari.',
            rating: 4.6
        },
        {
            id: 10,
            title: 'Shaytanat',
            author: 'Tohir Malik',
            category: 'fiction',
            genre: 'drama',
            year: 2006,
            pages: 450,
            isbn: '978-9943-480-09-8',
            available: true,
            copies: 6,
            borrowed: 3,
            cover: '📗',
            description: 'Zamonaviy jamiyatdagi axloqiy muammolar.',
            rating: 4.7
        }
    ]);

    const borrowBook = (bookId) => {
        const book = books.find(b => b.id === bookId);
        if (book && book.available) {
            setBorrowedBooks([...borrowedBooks, book]);
            
            // Update book availability
            setBooks(books.map(b => 
                b.id === bookId 
                    ? { 
                        ...b, 
                        borrowed: b.borrowed + 1,
                        available: b.borrowed + 1 < b.copies
                    } 
                    : b
            ));
        }
    };

    const returnBook = (bookId) => {
        setBorrowedBooks(borrowedBooks.filter(b => b.id !== bookId));
        
        // Update book availability
        setBooks(books.map(b => 
            b.id === bookId 
                ? { 
                    ...b, 
                    borrowed: b.borrowed - 1,
                    available: true
                } 
                : b
        ));
    };

    const filteredBooks = books.filter(book => {
        if (selectedCategory !== 'all' && book.category !== selectedCategory) return false;
        if (selectedGenre !== 'all' && book.genre !== selectedGenre) return false;
        if (searchQuery && 
            !book.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
            !book.author.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }
        return true;
    });

    const sortedBooks = [...filteredBooks].sort((a, b) => {
        switch (sortBy) {
            case 'title':
                return a.title.localeCompare(b.title);
            case 'author':
                return a.author.localeCompare(b.author);
            case 'year':
                return b.year - a.year;
            case 'rating':
                return b.rating - a.rating;
            default:
                return 0;
        }
    });

    const stats = {
        totalBooks: books.length,
        availableBooks: books.filter(b => b.available).length,
        totalBorrowed: books.reduce((sum, b) => sum + b.borrowed, 0),
        totalCopies: books.reduce((sum, b) => sum + b.copies, 0)
    };

    return (
        <div className="library-container">
            {/* Header */}
            <header className="library-header">
                <div className="header-content">
                    <h1>📚 Online Kutubxona Katalogi</h1>
                    <p className="subtitle">Kitoblar olamiga sayohat</p>
                </div>
                <div className="library-stats">
                    <div className="stat-item">
                        <div className="stat-icon">📊</div>
                        <div className="stat-info">
                            <span className="stat-number">{stats.totalBooks}</span>
                            <span className="stat-label">Jami kitoblar</span>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon">✅</div>
                        <div className="stat-info">
                            <span className="stat-number">{stats.availableBooks}</span>
                            <span className="stat-label">Mavjud</span>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon">🔄</div>
                        <div className="stat-info">
                            <span className="stat-number">{stats.totalBorrowed}</span>
                            <span className="stat-label">Ijara</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Search and Filters */}
            <div className="library-controls">
                <div className="search-section">
                    <div className="search-box">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Kitob nomi yoki muallifni qidirish..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                        {searchQuery && (
                            <button 
                                className="clear-search"
                                onClick={() => setSearchQuery('')}
                            >
                                ✕
                            </button>
                        )}
                    </div>
                    
                    <div className="sort-section">
                        <label>Tartiblash:</label>
                        <select 
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="sort-select"
                        >
                            <option value="title">Nomi bo'yicha</option>
                            <option value="author">Muallif bo'yicha</option>
                            <option value="year">Yili bo'yicha</option>
                            <option value="rating">Reyting bo'yicha</option>
                        </select>
                    </div>
                </div>

                <div className="filter-section">
                    <div className="category-filters">
                        <h3>Kategoriyalar:</h3>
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

                    <div className="genre-filters">
                        <h3>Janrlar:</h3>
                        <div className="genre-buttons">
                            {genres.map(genre => (
                                <button
                                    key={genre.id}
                                    className={`genre-btn ${selectedGenre === genre.id ? 'active' : ''}`}
                                    onClick={() => setSelectedGenre(genre.id)}
                                >
                                    {genre.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Books Grid */}
            <div className="books-section">
                <h2>
                    {filteredBooks.length} ta kitob topildi
                    {selectedCategory !== 'all' && ` • ${categories.find(c => c.id === selectedCategory)?.name}`}
                    {selectedGenre !== 'all' && ` • ${genres.find(g => g.id === selectedGenre)?.name}`}
                </h2>
                
                <div className="books-grid">
                    {sortedBooks.map(book => (
                        <div key={book.id} className="book-card">
                            <div className="book-cover">
                                <div className="cover-icon">{book.cover}</div>
                                <div className="book-badges">
                                    {!book.available && (
                                        <span className="badge unavailable">❌ Mavjud emas</span>
                                    )}
                                    <span className="badge year">{book.year}</span>
                                    <span className="badge rating">⭐ {book.rating}</span>
                                </div>
                            </div>
                            
                            <div className="book-content">
                                <h3 className="book-title">{book.title}</h3>
                                <p className="book-author">✍️ {book.author}</p>
                                
                                <div className="book-meta">
                                    <span className="meta-item">
                                        <span className="meta-icon">📖</span>
                                        <span>{book.pages} bet</span>
                                    </span>
                                    <span className="meta-item">
                                        <span className="meta-icon">📋</span>
                                        <span>ISBN: {book.isbn}</span>
                                    </span>
                                </div>
                                
                                <p className="book-description">{book.description}</p>
                                
                                <div className="book-availability">
                                    <div className="availability-info">
                                        <span className="available-count">
                                            {book.copies - book.borrowed} dona mavjud
                                        </span>
                                        <div className="progress-bar">
                                            <div 
                                                className="progress-fill"
                                                style={{ width: `${((book.copies - book.borrowed) / book.copies) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    
                                    <div className="book-actions">
                                        <button 
                                            className={`borrow-btn ${!book.available ? 'disabled' : ''}`}
                                            onClick={() => borrowBook(book.id)}
                                            disabled={!book.available}
                                        >
                                            {book.available ? '📚 Ijara qilish' : 'Mavjud emas'}
                                        </button>
                                        <button className="details-btn">
                                            Batafsil
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Borrowed Books Section */}
            {borrowedBooks.length > 0 && (
                <div className="borrowed-section">
                    <h2>📥 Mening ijara kitoblarim ({borrowedBooks.length})</h2>
                    <div className="borrowed-books">
                        {borrowedBooks.map(book => (
                            <div key={book.id} className="borrowed-book-card">
                                <div className="borrowed-cover">{book.cover}</div>
                                <div className="borrowed-info">
                                    <h4>{book.title}</h4>
                                    <p>{book.author}</p>
                                    <div className="borrow-details">
                                        <span>Ijara muddati: 14 kun</span>
                                        <span>Qaytarish sanasi: 14.02.2024</span>
                                    </div>
                                </div>
                                <div className="borrowed-actions">
                                    <button 
                                        className="return-btn"
                                        onClick={() => returnBook(book.id)}
                                    >
                                        📤 Qaytarish
                                    </button>
                                    <button className="extend-btn">
                                        ⏳ Muddati uzaytirish
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Library Info */}
            <div className="library-info">
                <div className="info-card">
                    <div className="info-icon">⏰</div>
                    <div className="info-content">
                        <h3>Ish vaqti</h3>
                        <p>Dushanba - Juma: 8:00 - 18:00</p>
                        <p>Shanba: 9:00 - 15:00</p>
                        <p>Yakshanba: Dam olish kuni</p>
                    </div>
                </div>
                
                <div className="info-card">
                    <div className="info-icon">📋</div>
                    <div className="info-content">
                        <h3>Ijara qoidalari</h3>
                        <p>• Bir vaqtda maksimal 3 ta kitob</p>
                        <p>• Ijara muddati - 14 kun</p>
                        <p>• Muddati o'tgan kuniga 1000 so'm jarima</p>
                    </div>
                </div>
                
                <div className="info-card">
                    <div className="info-icon">📞</div>
                    <div className="info-content">
                        <h3>Aloqa</h3>
                        <p>📧 kutubxona@maktab.edu.uz</p>
                        <p>📱 +99871 123 45 67</p>
                        <p>📍 3-qavat, 305-xona</p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="library-footer">
                <p>© 2026 Maktab Kutubxonasi. Barcha kitoblar huquqlari himoyalangan.</p>
                <p className="disclaimer">
                    Iltimos, kitoblarni vaqtida qaytaring va ularga g'amxo'rlik bilan munosabatda bo'ling.
                </p>
            </footer>
        </div>
    );
};

export default Library;