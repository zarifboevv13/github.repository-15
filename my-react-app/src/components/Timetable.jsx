import { useState } from 'react';
import './styles/Timetable.css';

const Timetable = () => {
    const [selectedClass, setSelectedClass] = useState('9A');
    const [selectedWeek, setSelectedWeek] = useState(1);
    
    const timetableData = {
        '9A': {
            1: [
                { time: '8:00-9:30', days: ['Matematika', 'Fizika', 'Ingliz tili', 'Biologiya', 'Tarix', 'Kimyo'] },
                { time: '9:50-11:20', days: ['Ona tili', 'Informatika', 'Matematika', 'Geografiya', 'Fizika', 'Jismoniy tarbiya'] },
                { time: '11:40-13:10', days: ['Tasviriy san\'at', 'Kimyo', 'Adabiyot', 'Jismoniy tarbiya', 'Informatika', 'Ona tili'] }
            ],
            2: [
                { time: '8:00-9:30', days: ['Fizika', 'Matematika', 'Biologiya', 'Ingliz tili', 'Kimyo', 'Tarix'] },
                { time: '9:50-11:20', days: ['Geografiya', 'Ona tili', 'Informatika', 'Matematika', 'Adabiyot', 'Jismoniy tarbiya'] },
                { time: '11:40-13:10', days: ['Tasviriy san\'at', 'Kimyo', 'Fizika', 'Informatika', 'Ona tili', 'Biologiya'] }
            ]
        },
        '10A': {
            1: [
                { time: '8:00-9:30', days: ['Fizika', 'Kimyo', 'Matematika', 'Tarix', 'Biologiya', 'Ingliz tili'] },
                { time: '9:50-11:20', days: ['Geografiya', 'Ona tili', 'Informatika', 'Matematika', 'Kimyo', 'Jismoniy tarbiya'] },
                { time: '11:40-13:10', days: ['Adabiyot', 'Fizika', 'Biologiya', 'Ingliz tili', 'Matematika', 'Informatika'] }
            ],
            2: [
                { time: '8:00-9:30', days: ['Matematika', 'Fizika', 'Kimyo', 'Biologiya', 'Ingliz tili', 'Tarix'] },
                { time: '9:50-11:20', days: ['Informatika', 'Geografiya', 'Ona tili', 'Matematika', 'Jismoniy tarbiya', 'Adabiyot'] },
                { time: '11:40-13:10', days: ['Kimyo', 'Fizika', 'Ingliz tili', 'Informatika', 'Biologiya', 'Tasviriy san\'at'] }
            ]
        }
    };

    const weekDays = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];

    return (
        <div className="timetable-container">
            <div className="timetable-header">
                <h1>📅 Maktab Dars Jadvali</h1>
                <div className="controls">
                    <div className="control-group">
                        <label>Sinfni tanlang:</label>
                        <select 
                            value={selectedClass} 
                            onChange={(e) => setSelectedClass(e.target.value)}
                            className="class-select"
                        >
                            <option value="9A">9-A sinf</option>
                            <option value="9B">9-B sinf</option>
                            <option value="10A">10-A sinf</option>
                            <option value="10B">10-B sinf</option>
                            <option value="11A">11-A sinf</option>
                        </select>
                    </div>
                    <div className="control-group">
                        <label>Haftani tanlang:</label>
                        <div className="week-buttons">
                            <button 
                                className={`week-btn ${selectedWeek === 1 ? 'active' : ''}`}
                                onClick={() => setSelectedWeek(1)}
                            >
                                1-Hafta
                            </button>
                            <button 
                                className={`week-btn ${selectedWeek === 2 ? 'active' : ''}`}
                                onClick={() => setSelectedWeek(2)}
                            >
                                2-Hafta
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="timetable-table">
                <table>
                    <thead>
                        <tr>
                            <th className="time-header">Vaqt</th>
                            {weekDays.map((day, index) => (
                                <th key={index}>{day}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {timetableData[selectedClass][selectedWeek].map((lesson, rowIndex) => (
                            <tr key={rowIndex}>
                                <td className="time-cell">{lesson.time}</td>
                                {lesson.days.map((subject, colIndex) => (
                                    <td key={colIndex} className="subject-cell">
                                        <div className="subject-content">
                                            <span className="subject-name">{subject}</span>
                                            <span className="teacher-info">O'qituvchi: {['Aliyev A.', 'Hasanova D.', 'Karimov J.', 'Yusupova M.', 'Turg\'unov S.', 'Qodirov B.'][colIndex]}</span>
                                            <span className="room-info">Xona: {['101', '102', '103', '104', '105', '106'][colIndex]}</span>
                                        </div>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="timetable-footer">
                <div className="legend">
                    <div className="legend-item">
                        <div className="color-box math"></div>
                        <span>Matematika</span>
                    </div>
                    <div className="legend-item">
                        <div className="color-box physics"></div>
                        <span>Fizika</span>
                    </div>
                    <div className="legend-item">
                        <div className="color-box language"></div>
                        <span>Tillar</span>
                    </div>
                    <div className="legend-item">
                        <div className="color-box science"></div>
                        <span>Tabiiy fanlar</span>
                    </div>
                </div>
                <p className="update-info">Oxirgi yangilanish: Bugun 14:30</p>
            </div>
        </div>
    );
};

export default Timetable;