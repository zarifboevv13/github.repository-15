import { useState, useEffect } from 'react';
import './styles/Rating.css';

const Rating = () => {
    const [students, setStudents] = useState([]);
    const [selectedClass, setSelectedClass] = useState('9A');
    const [selectedSubject, setSelectedSubject] = useState('all');
    const [sortBy, setSortBy] = useState('average');
    const [timePeriod, setTimePeriod] = useState('semester');
    const [selectedStudent, setSelectedStudent] = useState(null);

    const classes = ['9A', '9B', '10A', '10B', '11A'];
    
    const subjects = [
        { id: 'all', name: 'Barcha fanlar', icon: '📚' },
        { id: 'math', name: 'Matematika', icon: '📐' },
        { id: 'physics', name: 'Fizika', icon: '⚛️' },
        { id: 'chemistry', name: 'Kimyo', icon: '🧪' },
        { id: 'biology', name: 'Biologiya', icon: '🧬' },
        { id: 'english', name: 'Ingliz tili', icon: '🇬🇧' },
        { id: 'history', name: 'Tarix', icon: '📜' },
        { id: 'informatics', name: 'Informatika', icon: '💻' }
    ];

    const timePeriods = [
        { id: 'week', name: 'Haftalik' },
        { id: 'month', name: 'Oylik' },
        { id: 'quarter', name: 'Chorak' },
        { id: 'semester', name: 'Semestr' }
    ];

    // Generate mock student data
    useEffect(() => {
        const generateStudents = () => {
            const mockStudents = [];
            const names = [
                'Aliyev Aziz', 'Hasanova Dildora', 'Karimov Jasur', 'Yusupova Malika',
                'Turg\'unov Shohruh', 'Qodirov Bobur', 'Rahimova Farida', 'Sattorov Sardor',
                'Olimova Zulfiya', 'Jalilov Bahodir', 'Usmonova Madina', 'Fayzullayev Shoxrux',
                'Mahmudova Gulnora', 'Ismoilov Temur', 'Xolmirzayeva Sevinch'
            ];

            for (let i = 0; i < 15; i++) {
                const grades = {
                    math: Math.floor(Math.random() * 3) + 3, // 3-5
                    physics: Math.floor(Math.random() * 3) + 3,
                    chemistry: Math.floor(Math.random() * 3) + 3,
                    biology: Math.floor(Math.random() * 3) + 3,
                    english: Math.floor(Math.random() * 3) + 3,
                    history: Math.floor(Math.random() * 3) + 3,
                    informatics: Math.floor(Math.random() * 3) + 3
                };

                const average = Object.values(grades).reduce((a, b) => a + b, 0) / Object.values(grades).length;
                
                mockStudents.push({
                    id: i + 1,
                    name: names[i],
                    class: classes[Math.floor(Math.random() * classes.length)],
                    avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
                    grades,
                    average: parseFloat(average.toFixed(2)),
                    attendance: Math.floor(Math.random() * 20) + 80, // 80-100%
                    homework: Math.floor(Math.random() * 30) + 70, // 70-100%
                    participation: Math.floor(Math.random() * 25) + 75, // 75-100%
                    previousRank: i + 1,
                    change: Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'same',
                    changeAmount: Math.floor(Math.random() * 3)
                });
            }

            // Sort by average
            mockStudents.sort((a, b) => b.average - a.average);
            
            // Assign ranks
            mockStudents.forEach((student, index) => {
                student.rank = index + 1;
            });

            setStudents(mockStudents);
        };

        generateStudents();
    }, []);

    const filteredStudents = students
        .filter(student => student.class === selectedClass)
        .filter(student => {
            if (selectedSubject === 'all') return true;
            return student.grades[selectedSubject] !== undefined;
        });

    const sortedStudents = [...filteredStudents].sort((a, b) => {
        switch (sortBy) {
            case 'average':
                return b.average - a.average;
            case 'attendance':
                return b.attendance - a.attendance;
            case 'homework':
                return b.homework - a.homework;
            case 'name':
                return a.name.localeCompare(b.name);
            default:
                return a.rank - b.rank;
        }
    });

    const getSubjectAverage = (subjectId) => {
        if (subjectId === 'all') {
            return filteredStudents.reduce((sum, s) => sum + s.average, 0) / filteredStudents.length;
        }
        const subjectGrades = filteredStudents.map(s => s.grades[subjectId] || 0);
        return subjectGrades.reduce((a, b) => a + b, 0) / subjectGrades.length;
    };

    const getGradeColor = (grade) => {
        if (grade >= 4.5) return '#2ecc71';
        if (grade >= 3.5) return '#f1c40f';
        if (grade >= 2.5) return '#e67e22';
        return '#e74c3c';
    };

    const getRankColor = (rank) => {
        if (rank === 1) return '#FFD700'; // Gold
        if (rank === 2) return '#C0C0C0'; // Silver
        if (rank === 3) return '#CD7F32'; // Bronze
        return '#6c757d';
    };

    const calculateStats = () => {
        const classStudents = students.filter(s => s.class === selectedClass);
        return {
            total: classStudents.length,
            top3Average: classStudents.slice(0, 3).reduce((sum, s) => sum + s.average, 0) / 3,
            bestSubject: Object.keys(subjects.slice(1)).reduce((best, subject) => {
                const avg = getSubjectAverage(subject);
                return avg > best.avg ? { id: subject, avg } : best;
            }, { id: 'math', avg: 0 }),
            improvement: classStudents.filter(s => s.change === 'up').length
        };
    };

    const stats = calculateStats();

    return (
        <div className="rating-container">
            {/* Header */}
            <header className="rating-header">
                <div className="header-content">
                    <h1>🏆 O'quvchilar Reytingi</h1>
                    <p className="subtitle">Akademik ko'rsatkichlar va baholar</p>
                </div>
                <div className="header-stats">
                    <div className="stat-card">
                        <div className="stat-icon">👨‍🎓</div>
                        <div className="stat-info">
                            <span className="stat-number">{stats.total}</span>
                            <span className="stat-label">Jami o'quvchilar</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">⭐</div>
                        <div className="stat-info">
                            <span className="stat-number">{stats.top3Average.toFixed(1)}</span>
                            <span className="stat-label">Top-3 o'rtacha</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">📈</div>
                        <div className="stat-info">
                            <span className="stat-number">{stats.improvement}</span>
                            <span className="stat-label">Yaxshilangan</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Controls */}
            <div className="rating-controls">
                <div className="filters-section">
                    <div className="filter-group">
                        <label>Sinfni tanlang:</label>
                        <div className="class-buttons">
                            {classes.map(cls => (
                                <button
                                    key={cls}
                                    className={`class-btn ${selectedClass === cls ? 'active' : ''}`}
                                    onClick={() => setSelectedClass(cls)}
                                >
                                    {cls} sinf
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <label>Fanni tanlang:</label>
                        <div className="subject-buttons">
                            {subjects.map(subject => (
                                <button
                                    key={subject.id}
                                    className={`subject-btn ${selectedSubject === subject.id ? 'active' : ''}`}
                                    onClick={() => setSelectedSubject(subject.id)}
                                >
                                    <span className="subject-icon">{subject.icon}</span>
                                    <span>{subject.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="sort-section">
                    <div className="sort-group">
                        <label>Tartiblash:</label>
                        <select 
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="sort-select"
                        >
                            <option value="average">O'rtacha baho</option>
                            <option value="attendance">Davomat</option>
                            <option value="homework">Uy vazifasi</option>
                            <option value="name">Ism bo'yicha</option>
                        </select>
                    </div>

                    <div className="period-group">
                        <label>Davr:</label>
                        <div className="period-buttons">
                            {timePeriods.map(period => (
                                <button
                                    key={period.id}
                                    className={`period-btn ${timePeriod === period.id ? 'active' : ''}`}
                                    onClick={() => setTimePeriod(period.id)}
                                >
                                    {period.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Subject Averages */}
            <div className="subject-averages">
                <h3>📊 Fanlar bo'yicha o'rtacha baholar</h3>
                <div className="averages-grid">
                    {subjects.slice(1).map(subject => {
                        const avg = getSubjectAverage(subject.id);
                        return (
                            <div key={subject.id} className="average-card">
                                <div className="average-icon">{subject.icon}</div>
                                <div className="average-content">
                                    <h4>{subject.name}</h4>
                                    <div className="average-value" style={{ color: getGradeColor(avg) }}>
                                        {avg.toFixed(1)}
                                    </div>
                                    <div className="average-bar">
                                        <div 
                                            className="average-fill"
                                            style={{ 
                                                width: `${(avg / 5) * 100}%`,
                                                background: getGradeColor(avg)
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Top 3 Students */}
            <div className="top-students">
                <h2>🥇 Top 3 talaba</h2>
                <div className="top-three">
                    {sortedStudents.slice(0, 3).map((student, index) => (
                        <div 
                            key={student.id} 
                            className={`top-student-card rank-${index + 1}`}
                            onClick={() => setSelectedStudent(student)}
                        >
                            <div className="rank-badge" style={{ background: getRankColor(index + 1) }}>
                                {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                            </div>
                            <div className="student-avatar">
                                <img src={student.avatar} alt={student.name} />
                            </div>
                            <div className="student-info">
                                <h3>{student.name}</h3>
                                <div className="student-average">
                                    <span className="average-label">O'rtacha baho:</span>
                                    <span className="average-value" style={{ color: getGradeColor(student.average) }}>
                                        {student.average}
                                    </span>
                                </div>
                                <div className="student-subjects">
                                    <span>Mat: {student.grades.math}</span>
                                    <span>Fiz: {student.grades.physics}</span>
                                    <span>Kim: {student.grades.chemistry}</span>
                                </div>
                            </div>
                            <div className="student-change">
                                {student.change === 'up' && (
                                    <span className="change-up">📈 +{student.changeAmount}</span>
                                )}
                                {student.change === 'down' && (
                                    <span className="change-down">📉 -{student.changeAmount}</span>
                                )}
                                {student.change === 'same' && (
                                    <span className="change-same">➡️ O'zgarmadi</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Rating Table */}
            <div className="rating-table-section">
                <div className="section-header">
                    <h2>📋 Umumiy reyting jadvali</h2>
                    <div className="table-info">
                        <span>Jami: {filteredStudents.length} o'quvchi</span>
                        <span>O'rtacha: {(getSubjectAverage('all')).toFixed(2)}</span>
                    </div>
                </div>

                <div className="rating-table-container">
                    <table className="rating-table">
                        <thead>
                            <tr>
                                <th className="rank-col">O'rin</th>
                                <th className="student-col">O'quvchi</th>
                                <th className="subject-col">Mat</th>
                                <th className="subject-col">Fiz</th>
                                <th className="subject-col">Kim</th>
                                <th className="subject-col">Bio</th>
                                <th className="subject-col">Ing</th>
                                <th className="subject-col">Tar</th>
                                <th className="subject-col">Inf</th>
                                <th className="average-col">O'rtacha</th>
                                <th className="progress-col">O'zgarish</th>
                                <th className="details-col">Batafsil</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedStudents.map((student, index) => (
                                <tr 
                                    key={student.id} 
                                    className={selectedStudent?.id === student.id ? 'selected' : ''}
                                    onClick={() => setSelectedStudent(student)}
                                >
                                    <td className="rank-cell">
                                        <div className="rank-number" style={{ background: getRankColor(student.rank) }}>
                                            {student.rank}
                                        </div>
                                    </td>
                                    <td className="student-cell">
                                        <div className="student-info-cell">
                                            <img src={student.avatar} alt={student.name} className="avatar-small" />
                                            <div>
                                                <div className="student-name">{student.name}</div>
                                                <div className="student-class">{student.class}</div>
                                            </div>
                                        </div>
                                    </td>
                                    {['math', 'physics', 'chemistry', 'biology', 'english', 'history', 'informatics'].map(subject => (
                                        <td key={subject} className="grade-cell">
                                            <span 
                                                className="grade-value"
                                                style={{ color: getGradeColor(student.grades[subject]) }}
                                            >
                                                {student.grades[subject]}
                                            </span>
                                        </td>
                                    ))}
                                    <td className="average-cell">
                                        <div className="average-display">
                                            <div 
                                                className="average-circle"
                                                style={{ 
                                                    background: getGradeColor(student.average),
                                                    color: 'white'
                                                }}
                                            >
                                                {student.average}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="progress-cell">
                                        {student.change === 'up' && (
                                            <span className="progress-up">↑ {student.changeAmount}</span>
                                        )}
                                        {student.change === 'down' && (
                                            <span className="progress-down">↓ {student.changeAmount}</span>
                                        )}
                                        {student.change === 'same' && (
                                            <span className="progress-same">→</span>
                                        )}
                                    </td>
                                    <td className="details-cell">
                                        <button 
                                            className="view-details-btn"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedStudent(student);
                                            }}
                                        >
                                            Ko'rish
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Student Details Modal */}
            {selectedStudent && (
                <div className="student-modal">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>👨‍🎓 Talaba ma'lumotlari</h2>
                            <button 
                                className="close-modal"
                                onClick={() => setSelectedStudent(null)}
                            >
                                ✕
                            </button>
                        </div>
                        
                        <div className="modal-body">
                            <div className="student-profile">
                                <img src={selectedStudent.avatar} alt={selectedStudent.name} />
                                <div className="profile-info">
                                    <h3>{selectedStudent.name}</h3>
                                    <p>{selectedStudent.class} sinf</p>
                                    <div className="profile-stats">
                                        <div className="profile-stat">
                                            <span className="stat-label">O'rin:</span>
                                            <span className="stat-value rank" style={{ background: getRankColor(selectedStudent.rank) }}>
                                                {selectedStudent.rank}
                                            </span>
                                        </div>
                                        <div className="profile-stat">
                                            <span className="stat-label">O'rtacha:</span>
                                            <span className="stat-value" style={{ color: getGradeColor(selectedStudent.average) }}>
                                                {selectedStudent.average}
                                            </span>
                                        </div>
                                        <div className="profile-stat">
                                            <span className="stat-label">Davomat:</span>
                                            <span className="stat-value">{selectedStudent.attendance}%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="student-grades">
                                <h4>📝 Baholar</h4>
                                <div className="grades-grid">
                                    {Object.entries(selectedStudent.grades).map(([subject, grade]) => (
                                        <div key={subject} className="grade-item">
                                            <span className="subject-name">
                                                {subjects.find(s => s.id === subject)?.name || subject}
                                            </span>
                                            <span 
                                                className="grade-value"
                                                style={{ color: getGradeColor(grade) }}
                                            >
                                                {grade}
                                            </span>
                                            <div className="grade-progress">
                                                <div 
                                                    className="progress-fill"
                                                    style={{ 
                                                        width: `${(grade / 5) * 100}%`,
                                                        background: getGradeColor(grade)
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="student-performance">
                                <h4>📊 Ko'rsatkichlar</h4>
                                <div className="performance-grid">
                                    <div className="performance-item">
                                        <div className="performance-icon">📚</div>
                                        <div>
                                            <h5>Uy vazifasi</h5>
                                            <p>{selectedStudent.homework}% bajarilgan</p>
                                        </div>
                                    </div>
                                    <div className="performance-item">
                                        <div className="performance-icon">👥</div>
                                        <div>
                                            <h5>Faollik</h5>
                                            <p>{selectedStudent.participation}% ishtirok</p>
                                        </div>
                                    </div>
                                    <div className="performance-item">
                                        <div className="performance-icon">📈</div>
                                        <div>
                                            <h5>Reyting o'zgarishi</h5>
                                            <p>
                                                {selectedStudent.change === 'up' && `↑ ${selectedStudent.changeAmount} o'rin yaxshilandi`}
                                                {selectedStudent.change === 'down' && `↓ ${selectedStudent.changeAmount} o'rin pasaydi`}
                                                {selectedStudent.change === 'same' && `O'zgarishsiz`}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="performance-item">
                                        <div className="performance-icon">🎯</div>
                                        <div>
                                            <h5>Maqsad</h5>
                                            <p>Keyingi chorakda: {(selectedStudent.average + 0.2).toFixed(1)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="print-btn">🖨️ Chop etish</button>
                            <button className="export-btn">📥 Yuklab olish</button>
                            <button 
                                className="close-btn"
                                onClick={() => setSelectedStudent(null)}
                            >
                                Yopish
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="rating-footer">
                <p>© 2024 Maktab Reyting Tizimi. Barcha ma'lumotlar himoyalangan.</p>
                <p className="disclaimer">
                    Reyting faqat akademik ko'rsatkichlarga asoslanadi. Har chorak oxirida yangilanadi.
                </p>
            </footer>
        </div>
    );
};

export default Rating;