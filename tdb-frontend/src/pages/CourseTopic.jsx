import React, { useState, useEffect, useRef } from 'react';
import { 
    Home, ClipboardList, BookOpen, Settings, LogOut, User, Sun, Moon, Search, 
    Clock, FileText, Save, Plus 
} from 'lucide-react';
import NavItem from '../components/NavItem';
import DropdownNavItem from '../components/DropdownNavItem';
import LogoutModal from '../components/LogoutModal';
import '../styles/Dashboard.css'; // Standardized CSS import

import TDBLogo from '../assets/TDB logo.png';
import UPHSL from '../assets/uphsl.png';
import CCS from '../assets/CCS.png';

const MOCK_USER = "Dr. Dela Cruz";
const dataEntryItems = ["Course - Topic", "Test Encoding", "Test Question Editing"];

const courses = [
    { code: "BSCS", name: "Bachelor of Science in Computer Science" },
    { code: "BSIT", name: "Bachelor of Science in Information Technology" },
    { code: "BSEMC", name: "Bachelor of Science in Entertainment and Multimedia Computing" },
    { code: "BSCF", name: "Bachelor of Information Technology, Major in Cybersecurity" }
];

const topicCodes = ["T001", "T002", "T003"];
const values = ["10", "20", "30"];

const CourseTopic = () => {
    // Setting active tab to 'Course - Topic' for initial component state
    const [activeTab, setActiveTab] = useState('Course - Topic'); 
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const userMenuRef = useRef(null);

    // Course topic form states (renamed for clarity)
    const [courseCode, setCourseCode] = useState("");
    const [topicCode, setTopicCode] = useState("");
    const [topicValue, setTopicValue] = useState(""); // Renamed from 'value'
    const [topicDescription, setTopicDescription] = useState(""); // Renamed from 'topicDesc'
    const [hours, setHours] = useState("");
    const [history, setHistory] = useState([]);

    const isDataEntryActive = dataEntryItems.includes(activeTab) || activeTab === 'Data Entry';

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) setIsUserMenuOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        document.body.className = isDarkMode ? 'dark' : '';
    }, [isDarkMode]);

    const handleUserAction = (action) => {
        setIsUserMenuOpen(false);
        if (action === 'Logout') setIsLogoutModalOpen(true);
        else console.log('Navigate to', action);
    };

    const handleConfirmLogout = () => {
        setIsLogoutModalOpen(false);
        console.log('Logged out (placeholder)');
    };
    
    const handleClear = () => {
        setCourseCode(""); 
        setTopicCode(""); 
        setTopicValue(""); 
        setTopicDescription(""); 
        setHours("");
    };

    const handleSave = () => {
        if (!courseCode || !topicCode || !topicValue || !topicDescription || !hours) {
            alert("Please fill out all fields before saving.");
            return;
        }
        
        const fullCourseName = courses.find(c => c.code === courseCode)?.name || courseCode;

        setHistory([
            ...history, 
            { 
                course: courseCode, 
                courseName: fullCourseName,
                topicCode, 
                topicDescription, 
                hours, 
                value: topicValue 
            }
        ]);
        handleClear();
        alert(`Topic ${topicCode} saved successfully for ${courseCode}!`);
    };

    return (
        <div className={`dashboard ${isDarkMode ? 'dark' : ''}`}>
            <div className="background" style={{ backgroundImage: `url(${UPHSL})` }} />

            <div className="main-container">
                {/* --- NAVIGATION BAR --- */}
                <nav className={`navbar ${isDarkMode ? 'dark' : ''}`}>
                    <div className="nav-left">
                        <button onClick={() => setActiveTab('Home')} className="logo-btn">
                            <img src={TDBLogo} alt="TDB Logo" className="logo" />
                            <span className="logo-text">TEST DATABANK</span>
                        </button>
                    </div>

                    <div className="nav-center">
                        <NavItem icon={Home} label="Home" isActive={activeTab === 'Home'} onClick={() => setActiveTab('Home')} />
                        <DropdownNavItem
                            icon={ClipboardList}
                            label="Data Entry"
                            isActive={isDataEntryActive}
                            dropdownItems={dataEntryItems}
                            onSelect={(item) => setActiveTab(item)}
                        />
                        <NavItem icon={BookOpen} label="Reports" isActive={activeTab === 'Reports'} onClick={() => setActiveTab('Reports')} />
                    </div>

                    <div className="nav-right" ref={userMenuRef}>
                        <button onClick={() => setIsDarkMode(!isDarkMode)} className={`mode-switch ${isDarkMode ? 'dark' : ''}`}>
                            <div className="circle">{isDarkMode ? <Moon /> : <Sun />}</div>
                        </button>

                        <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className={`user-btn ${isUserMenuOpen ? 'active' : ''}`}>
                            <div className="user-pic">{MOCK_USER.charAt(4)}</div>
                            <span className="user-name">{MOCK_USER}</span>
                        </button>

                        {isUserMenuOpen && (
                            <div className="user-dropdown show">
                                <button onClick={() => handleUserAction('User Management')}><Settings /> User Management</button>
                                <button onClick={() => handleUserAction('Edit Account')}><User /> Edit Account</button>
                                <button className="logout-btn" onClick={() => handleUserAction('Logout')}><LogOut /> Logout</button>
                            </div>
                        )}
                    </div>
                </nav>

                {/* --- SEARCH BAR --- */}
                <div className="search-and-view" style={{ maxWidth: '1140px', margin: '1rem auto' }}>
                    <div className="search-bar">
                        <Search className="search-icon" />
                        <input type="text" placeholder="Search Program/Course..." />
                    </div>
                </div>

                {/* --- MAIN CONTENT CARD --- */}
                <div className="main-card data-entry-view">
                    
                    {/* === HEADER SECTION === */}
                    <div className="header-section">
                        <img src={CCS} alt="Department Logo" className="dept-logo" />

                        <div className="title-block">
                            <hr />
                            <h1 className="page-title">Course/Topic Data Entry</h1>
                            <hr />
                        </div>
                        <div className="logo-spacer"></div>
                    </div>

                    {/* === SELECTION FIELDS (Standard 3-Column Layout) === */}
                    <div className="selection-fields">
                        <div className="input-group">
                            <label htmlFor="course">Select Course</label>
                            <select id="course" value={courseCode} onChange={(e) => setCourseCode(e.target.value)}>
                                <option value="" disabled>Select Course Code</option>
                                {courses.map(c => (
                                    <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                                ))}
                            </select>
                        </div>
                        
                        <div className="input-group">
                            <label htmlFor="topicCode">Topic Code</label>
                            <select id="topicCode" value={topicCode} onChange={(e) => setTopicCode(e.target.value)}>
                                <option value="" disabled>Select Code (e.g., T001)</option>
                                {topicCodes.map(tc => <option key={tc} value={tc}>{tc}</option>)}
                            </select>
                        </div>
                        
                        <div className="input-group">
                            <label htmlFor="value">Value</label>
                            <select id="value" value={topicValue} onChange={(e) => setTopicValue(e.target.value)}>
                                <option value="" disabled>Select Value (e.g., 10)</option>
                                {values.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                        </div>
                    </div>
                    
                    {/* === TOPIC DESCRIPTION BLOCK (Full Name) === */}
                    <div className="question-block">
                        <label>
                            <FileText size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                            Topic Description (Full Name)
                        </label>
                        <input 
                            type="text" 
                            placeholder="Enter the full name of the Topic/Module" 
                            value={topicDescription} 
                            onChange={(e) => setTopicDescription(e.target.value)} 
                        />
                    </div>

                    {/* === HOURS INPUT BLOCK === */}
                    <div className="question-block" style={{maxWidth: '300px'}}>
                        <label>
                            <Clock size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                            Hours Per Topic
                        </label>
                        <input 
                            type="number" 
                            placeholder="e.g., 5"
                            value={hours} 
                            onChange={(e) => setHours(e.target.value)} 
                        />
                    </div>


                    {/* === ACTION BUTTONS === */}
                    <div className="action-buttons list-actions">
                        <button className="btn-cancel" onClick={handleClear}>
                            <Plus size={20} /> Clear Fields
                        </button>
                        <button className="btn-save" onClick={handleSave}>
                            <Save size={20} /> Save Topic Details
                        </button>
                    </div>


                    {/* === HISTORY TABLE === */}
                    <h3 style={{ marginTop: '2rem', color: isDarkMode ? '#FFC63E' : '#1C4DA1' }}>Recently Added Topics</h3>
                    <div className="history-table">
                        <div className="history-row header">
                            <span>#</span>
                            <span className='col-course'>Course Code</span>
                            <span>Topic Code</span>
                            <span>Topic Description</span>
                            <span className='col-hours'>Hours</span>
                        </div>
                        {history.length === 0 ? (
                            <div className="history-row empty-row">
                                <span style={{ gridColumn: '1 / -1' }}>No topics have been added yet.</span>
                            </div>
                        ) : (
                            history.map((item, index) => (
                                <div key={index} className="history-row">
                                    <span>{index + 1}</span>
                                    <span className='col-course'>{item.course}</span>
                                    <span>{item.topicCode}</span>
                                    <span>{item.topicDescription}</span>
                                    <span className='col-hours'>{item.hours}</span>
                                </div>
                            ))
                        )}
                    </div>

                </div>
            </div>

            {/* Logout Modal */}
            <LogoutModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={handleConfirmLogout}
                isDarkMode={isDarkMode}
            />
        </div>
    );
};

export default CourseTopic;