import { useState } from 'react';
import './styles/Portfolio.css';

const Portfolio = () => {
    const [activeTab, setActiveTab] = useState('about');
    
    const projects = [
        { 
            id: 1, 
            title: 'Dars Jadvali Ilovasi', 
            description: 'Maktab uchun interaktiv dars jadvali veb-ilovasi',
            technologies: ['React', 'CSS3', 'JavaScript'],
            link: '#',
            image: '📅'
        },
        { 
            id: 2, 
            title: 'Kutubxona Katalogi', 
            description: 'Online kutubxona boshqaruvi',
            technologies: ['React', 'Node.js', 'MongoDB'],
            link: '#',
            image: '📚'
        },
        { 
            id: 3, 
            title: 'Portfolio Sayti', 
            description: 'Shaxsiy portfolio veb-sayti',
            technologies: ['React', 'Bootstrap', 'Vite'],
            link: '#',
            image: '👨‍💻'
        },
        { 
            id: 4, 
            title: 'Oshxona Menyusi', 
            description: 'Maktab oshxonasi menyusi',
            technologies: ['React', 'CSS Grid', 'API'],
            link: '#',
            image: '🍽'
        }
    ];

    const skills = [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'React', level: 80 },
        { name: 'Node.js', level: 70 },
        { name: 'Git', level: 85 },
        { name: 'Bootstrap', level: 90 },
        { name: 'Figma', level: 75 }
    ];

    return (
        <div className="portfolio-container">
            {/* Header Section */}
            <header className="portfolio-header">
                <div className="profile-section">
                    <div className="avatar">A</div>
                    <div className="profile-info">
                        <h1>Aliyev Aziz</h1>
                        <p className="title">Frontend Developer</p>
                        <p className="location">📍 Toshkent, Uzbekistan</p>
                        <div className="contact-info">
                            <span>📧 aziz@example.com</span>
                            <span>📱 +99890 123 45 67</span>
                        </div>
                    </div>
                </div>
                <div className="social-links">
                    <a href="#" className="social-btn github">GitHub</a>
                    <a href="#" className="social-btn linkedin">LinkedIn</a>
                    <a href="#" className="social-btn telegram">Telegram</a>
                </div>
            </header>

            {/* Navigation Tabs */}
            <nav className="portfolio-nav">
                <button 
                    className={`nav-tab ${activeTab === 'about' ? 'active' : ''}`}
                    onClick={() => setActiveTab('about')}
                >
                    👤 Men haqimda
                </button>
                <button 
                    className={`nav-tab ${activeTab === 'skills' ? 'active' : ''}`}
                    onClick={() => setActiveTab('skills')}
                >
                    💼 Ko'nikmalar
                </button>
                <button 
                    className={`nav-tab ${activeTab === 'projects' ? 'active' : ''}`}
                    onClick={() => setActiveTab('projects')}
                >
                    📂 Loyihalar
                </button>
                <button 
                    className={`nav-tab ${activeTab === 'contact' ? 'active' : ''}`}
                    onClick={() => setActiveTab('contact')}
                >
                    📞 Aloqa
                </button>
            </nav>

            {/* Main Content */}
            <main className="portfolio-content">
                {activeTab === 'about' && (
                    <section className="about-section">
                        <h2>👨‍💻 Men haqimda</h2>
                        <div className="about-content">
                            <p>
                                Men 2 yildan beri web dasturlash bilan shug'ullanaman. Asosan frontend 
                                texnologiyalari bo'yicha loyihalar yarataman. Maktab o'quvchilariga 
                                yordam berish maqsadida turli veb-ilovalar ishlab chiqyapman.
                            </p>
                            <div className="education">
                                <h3>🎓 Ta'lim</h3>
                                <div className="edu-item">
                                    <h4>Toshkent Axborot Texnologiyalari Universiteti</h4>
                                    <p>Kompyuter injiniringi, 2022-2026</p>
                                </div>
                            </div>
                            <div className="experience">
                                <h3>💼 Tajriba</h3>
                                <div className="exp-item">
                                    <h4>Frontend Developer - IT Academy</h4>
                                    <p>2024 yildan - hozirgacha</p>
                                    <p>Veb-ilovalar va landing pagelar yaratish</p>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {activeTab === 'skills' && (
                    <section className="skills-section">
                        <h2>🛠 Ko'nikmalar</h2>
                        <div className="skills-grid">
                            {skills.map((skill, index) => (
                                <div key={index} className="skill-item">
                                    <div className="skill-header">
                                        <span className="skill-name">{skill.name}</span>
                                        <span className="skill-percent">{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar">
                                        <div 
                                            className="skill-progress" 
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {activeTab === 'projects' && (
                    <section className="projects-section">
                        <h2>🚀 Loyihalar</h2>
                        <div className="projects-grid">
                            {projects.map(project => (
                                <div key={project.id} className="project-card">
                                    <div className="project-icon">{project.image}</div>
                                    <div className="project-content">
                                        <h3>{project.title}</h3>
                                        <p>{project.description}</p>
                                        <div className="project-tech">
                                            {project.technologies.map((tech, idx) => (
                                                <span key={idx} className="tech-tag">{tech}</span>
                                            ))}
                                        </div>
                                        <div className="project-actions">
                                            <a href={project.link} className="view-btn">Ko'rish</a>
                                            <a href={project.link} className="code-btn">Kod</a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {activeTab === 'contact' && (
                    <section className="contact-section">
                        <h2>📞 Bog'lanish</h2>
                        <div className="contact-content">
                            <form className="contact-form">
                                <div className="form-group">
                                    <label>Ismingiz</label>
                                    <input type="text" placeholder="Ismingizni kiriting" />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" placeholder="email@example.com" />
                                </div>
                                <div className="form-group">
                                    <label>Xabar</label>
                                    <textarea rows="4" placeholder="Xabaringizni yozing..."></textarea>
                                </div>
                                <button type="submit" className="submit-btn">Xabarni yuborish</button>
                            </form>
                            <div className="contact-info">
                                <h3>📬 Kontaktlar</h3>
                                <p><strong>Manzil:</strong> Toshkent shahar, Yunusobod tumani</p>
                                <p><strong>Telefon:</strong> +99890 123 45 67</p>
                                <p><strong>Email:</strong> aziz@example.com</p>
                                <p><strong>Ish vaqti:</strong> 9:00 - 18:00, Dushanba - Juma</p>
                            </div>
                        </div>
                    </section>
                )}
            </main>

            <footer className="portfolio-footer">
                <p>© 2024 Aliyev Aziz. Barcha huquqlar himoyalangan.</p>
                <p>Portfolio ReactJS va Vite bilan yaratilgan</p>
            </footer>
        </div>
    );
};

export default Portfolio;