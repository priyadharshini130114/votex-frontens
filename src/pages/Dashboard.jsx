import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHome, FiBox, FiActivity, FiUser, FiLogOut, FiUsers, FiPieChart, FiCpu, FiAward } from 'react-icons/fi';
import API_BASE_URL from '../config';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [elections, setElections] = useState([
        { id: 1, title: 'President Council Election 2026', isActive: true, endTime: '2026-05-10 (11:59 PM)' },
        { id: 2, title: 'Tech Club Election 2026', isActive: true, endTime: '2026-05-10 (11:59 PM)' },
        { id: 3, title: 'Sports Club Election 2026', isActive: true, endTime: '2026-05-10 (11:59 PM)' },
        { id: 4, title: 'Sanskrit Club Election 2026', isActive: true, endTime: '2026-05-10 (11:59 PM)' },
        { id: 5, title: 'Kannada Club Election 2026', isActive: true, endTime: '2026-05-10 (11:59 PM)' },
        { id: 6, title: 'Prometheus Club Election 2026', isActive: true, endTime: '2026-05-10 (11:59 PM)' },
        { id: 7, title: 'Finance Club Election 2026', isActive: true, endTime: '2026-05-10 (11:59 PM)' }
    ]);
    const [expandedClubs, setExpandedClubs] = useState({ 1: true }); // Default first one open
    const [selectedElection, setSelectedElection] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
            return;
        }

        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setLoading(false);

        // Synchronize status with backend to ensure the Vote button locks immediately if already voted
        const syncProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await fetch(`${API_BASE_URL}/api/auth/profile`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const latestUser = await res.json();
                    
                    const updatedUser = { 
                        ...parsedUser, 
                        ...latestUser,
                        isVoted: latestUser.isVoted || parsedUser.isVoted || (latestUser.votedElections?.length > 0),
                        votedElections: latestUser.votedElections?.length > (parsedUser.votedElections?.length || 0) 
                            ? latestUser.votedElections 
                            : parsedUser.votedElections,
                        token 
                    };
                    
                    setUser(updatedUser);
                    localStorage.setItem('user', JSON.stringify(updatedUser));
                }
            } catch (err) {
                console.error("Status Sync Failed:", err);
            }
        };

        syncProfile();

        const handleStorageUpdate = () => {
            const freshUser = localStorage.getItem('user');
            if (freshUser) {
                setUser(JSON.parse(freshUser));
            }
        };

        window.addEventListener('storage', handleStorageUpdate);
        return () => {
            window.removeEventListener('storage', handleStorageUpdate);
        };
    }, [navigate]);

    const handleVoteClick = (election) => {
        setSelectedElection(election);
        navigate(`/vote/${election.id}`);
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const handleHardReset = async () => {
        if (window.confirm("ADMIN ACTION: Are you sure you want to wipe ALL standard registered users from the database?")) {
            try {
                const response = await fetch(`${API_BASE_URL}/api/auth/dev/clear-db`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${user.token}`
                    }
                });
                const data = await response.json();
                if (response.ok) {
                    alert(data.message);
                    localStorage.clear();
                    navigate('/');
                } else {
                    alert(data.message || "Reset failed.");
                }
            } catch (err) {
                console.error(err);
                alert("Critical Protocol Error: Connection refused.");
            }
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center font-mono text-cyan-400">
                <div className="text-center">
                    <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="animate-pulse tracking-widest text-xs">SYNCHRONIZING SECURE TUNNEL...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen relative z-10 flex text-white overflow-hidden">
            {/* Sidebar Navigation */}
            <div className="w-20 md:w-64 glass-panel border-r border-cyan-500/30 flex flex-col items-center md:items-start py-8 relative">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-cyan-900/20 to-black/80 pointer-events-none"></div>
                <div className="px-6 mb-12 w-full flex justify-center md:justify-start items-center gap-3 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center box-glow-cyan">
                        <FiCpu className="text-cyan-400" size={24} />
                    </div>
                    <h1 className="text-2xl font-black text-glow-cyan hidden md:block tracking-widest">VOTEX</h1>
                </div>

                <div className="flex-1 w-full flex flex-col gap-4 px-4 relative z-10">
                    <button className="flex items-center gap-4 p-4 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 box-glow-cyan transition-all">
                        <FiHome size={20} /> <span className="hidden md:block font-bold tracking-widest text-xs uppercase">Dashboard</span>
                    </button>
                    <button onClick={() => navigate('/live-results')} className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-400 hover:text-white transition-all group">
                        <FiActivity size={20} className="group-hover:text-purple-400 transition-colors" /> <span className="hidden md:block font-bold tracking-widest text-xs uppercase">Live Status</span>
                    </button>
                    <button className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-400 hover:text-white transition-all group">
                        <FiUser size={20} className="group-hover:text-green-400 transition-colors" /> <span className="hidden md:block font-bold tracking-widest text-xs uppercase">My Profile</span>
                    </button>
                </div>

                <div className="w-full px-4 relative z-10">
                    <button onClick={handleLogout} className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-red-500/20 border border-transparent hover:border-red-400/50 text-gray-400 hover:text-red-400 transition-all group">
                        <FiLogOut size={20} /> <span className="hidden md:block font-bold tracking-widest text-xs uppercase">Disconnect</span>
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 h-screen overflow-y-auto custom-scrollbar p-6 md:p-10 relative">
                <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute top-[40%] right-[-10%] w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>
                
                <header className="flex justify-between items-end mb-10 pb-6 border-b border-white/10">
                    <div>
                        <h2 className="text-3xl font-black tracking-[0.2em] text-white mb-2 uppercase">Welcome, {user?.fullName}</h2>
                        <p className="text-xs text-cyan-400 font-mono tracking-widest uppercase">System Clearance: {user?.role || 'STUDENT'}</p>
                    </div>
                    {user?.role === 'Admin' && (
                        <button onClick={handleHardReset} className="bg-red-900/30 hover:bg-red-800/50 border border-red-500/50 text-red-400 font-bold py-3 px-6 rounded-xl text-[10px] uppercase tracking-widest transition-all">
                            Admin Reset
                        </button>
                    )}
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col relative overflow-hidden group hover:border-cyan-500/30 transition-all">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/10 rounded-bl-full group-hover:scale-150 transition-transform"></div>
                        <FiUsers className="text-cyan-400 mb-4" size={24} />
                        <span className="text-3xl font-black text-white">112</span>
                        <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-1">Total Candidates</span>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col relative overflow-hidden group hover:border-purple-500/30 transition-all">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/10 rounded-bl-full group-hover:scale-150 transition-transform"></div>
                        <FiBox className="text-purple-400 mb-4" size={24} />
                        <span className="text-3xl font-black text-white">7</span>
                        <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-1">Active Clubs</span>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col relative overflow-hidden group hover:border-green-500/30 transition-all">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/10 rounded-bl-full group-hover:scale-150 transition-transform"></div>
                        <FiAward className="text-green-400 mb-4" size={24} />
                        <span className="text-3xl font-black text-white">84%</span>
                        <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-1">Voter Turnout</span>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col relative overflow-hidden group hover:border-pink-500/30 transition-all">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-pink-500/10 rounded-bl-full group-hover:scale-150 transition-transform"></div>
                        <FiPieChart className="text-pink-400 mb-4" size={24} />
                        <span className="text-3xl font-black text-white">14,203</span>
                        <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-1">Total Votes Cast</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
                    <div className="lg:col-span-2">
                    <div className="glass-panel p-8 rounded-3xl border border-cyan-500/50 box-glow-cyan mb-8 relative overflow-hidden bg-black/40">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px]"></div>
                        
                        <h2 className="text-4xl font-black text-white tracking-[0.3em] uppercase mb-2 text-glow-cyan">VOTEX ELECTION PORTAL</h2>
                        <p className="text-[10px] text-cyan-400 font-mono tracking-[0.5em] mb-8 border-b border-cyan-500/20 pb-6 uppercase">Unified College Voting Terminal</p>
                        
                        <div className="space-y-4">
                            {elections.filter(e => e.isActive).map((elec) => (
                                <div key={elec.id} className={`border rounded-2xl transition-all duration-500 ${expandedClubs[elec.id] ? 'border-cyan-500/40 bg-cyan-900/10 shadow-[0_0_20px_rgba(0,243,255,0.1)]' : 'border-white/5 bg-black/20 hover:border-white/20'}`}>
                                    <button 
                                        onClick={() => setExpandedClubs(prev => ({...prev, [elec.id]: !prev[elec.id]}))}
                                        className="w-full flex items-center justify-between p-5 transition-all group"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`w-2 h-2 rounded-full transition-all duration-500 ${expandedClubs[elec.id] ? 'bg-cyan-400 shadow-[0_0_10px_#00f3ff] animate-pulse' : 'bg-gray-600'}`}></div>
                                            <span className={`text-sm font-bold uppercase tracking-[0.2em] transition-all ${expandedClubs[elec.id] ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                                                {elec.title.replace(' Election 2026', '')}
                                            </span>
                                        </div>
                                        <span className={`text-xs transition-transform duration-500 ${expandedClubs[elec.id] ? 'rotate-180 text-cyan-400' : 'text-gray-600'}`}>▼</span>
                                    </button>

                                    {expandedClubs[elec.id] && (
                                        <div className="px-6 pb-6 animate-fadeIn">
                                            <div className="h-[1px] w-full bg-gradient-to-r from-cyan-500/50 to-transparent mb-4"></div>
                                            <p className="text-[10px] text-gray-500 mb-6 font-mono tracking-widest uppercase flex items-center gap-2">
                                                <span className="w-1 h-1 bg-red-500 rounded-full animate-ping"></span>
                                                Status: Live Terminal • Closes: {elec.endTime}
                                            </p>
                                            
                                            {(() => {
                                                const now = new Date();
                                                const start = new Date('2026-05-08T00:00:00'); 
                                                const end = new Date('2026-05-10T23:59:59');
                                                const isWindowOpen = (now >= start && now <= end) || user?.role === 'Admin';
                                                const positionsInElection = 8; // Based on our seed script
                                                const votedPositionsInThisElection = Array.isArray(user?.votedElections) ? user.votedElections.filter(key => key.startsWith(`${elec.id}-`)).length : 0;
                                                const isVoteAnchored = votedPositionsInThisElection >= positionsInElection && user?.role !== 'Admin'; 

                                                if (!isWindowOpen) {
                                                    const message = now < start ? "Node Dormant: Opens 09:00 AM" : "Election Window Sealed";
                                                    return (
                                                        <button disabled className="w-full bg-gray-800/30 text-gray-600 border border-white/5 font-bold py-4 rounded-xl text-[10px] uppercase tracking-[0.3em] cursor-not-allowed">
                                                            {message}
                                                        </button>
                                                    );
                                                }

                                                if (isVoteAnchored) {
                                                    return (
                                                        <div className="space-y-3">
                                                            <button disabled className="w-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold py-4 rounded-xl text-[10px] uppercase tracking-[0.3em] cursor-not-allowed flex items-center justify-center gap-2">
                                                                Dossier Locked ✓ All Votes Anchored
                                                            </button>
                                                        </div>
                                                    );
                                                }

                                                if (votedPositionsInThisElection > 0) {
                                                    return (
                                                        <button
                                                            onClick={() => handleVoteClick(elec)}
                                                            className="w-full bg-green-600/20 hover:bg-green-500/40 border border-green-400/50 text-white font-black py-4 rounded-xl text-[10px] uppercase tracking-[0.4em] transition-all duration-300 flex justify-between items-center px-8 box-glow-green group/btn"
                                                        >
                                                            Continue Sequence ({votedPositionsInThisElection}/8)
                                                            <span className="group-hover/btn:translate-x-2 transition-transform text-green-300">❯❯</span>
                                                        </button>
                                                    );
                                                }

                                                return (
                                                    <button
                                                        onClick={() => handleVoteClick(elec)}
                                                        className="w-full bg-cyan-600/20 hover:bg-cyan-500/40 border border-cyan-400/50 text-white font-black py-4 rounded-xl text-[10px] uppercase tracking-[0.4em] transition-all duration-300 flex justify-between items-center px-8 box-glow-cyan group/btn"
                                                    >
                                                        Initiate Sequence
                                                        <span className="group-hover/btn:translate-x-2 transition-transform text-cyan-300">❯❯</span>
                                                    </button>
                                                );
                                            })()}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <h2 className="text-xl font-bold mt-10 mb-6 text-gray-500 border-b border-gray-700 pb-2">Closed Elections</h2>
                    <div className="space-y-4 opacity-70">
                        {elections.filter(e => !e.isActive).map((elec) => (
                            <div key={elec.id} className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden grayscale">
                                <h3 className="text-lg font-bold text-gray-300 mb-1">{elec.title}</h3>
                                <p className="text-xs text-gray-500 mb-4 font-mono">Ended: {elec.endTime}</p>
                                <button disabled className="w-full bg-gray-800/50 text-gray-500 font-semibold py-2.5 px-4 rounded text-sm cursor-not-allowed border border-gray-700/50">
                                    ARCHIVED
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-panel p-8 rounded-xl h-fit border border-purple-500/20 box-glow relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>

                    <h2 className="text-xl font-bold mb-6 text-purple-300 border-b border-purple-500/30 pb-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
                        Voter Dossier
                    </h2>

                    <div className="space-y-4 text-sm font-mono text-gray-300 relative z-10">
                        <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-purple-200/70 uppercase text-xs tracking-widest mt-0.5">Full Name</span>
                            <span className="text-white text-right font-sans font-medium">{user?.fullName || 'Loading...'}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-purple-200/70 uppercase text-xs tracking-widest mt-0.5">Clearance</span>
                            <span className="text-blue-400 border border-blue-400/30 bg-blue-900/20 px-2 py-0.5 rounded text-xs">{user?.role || 'STUDENT'}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                            <span className="text-purple-200/70 uppercase text-xs tracking-widest mt-0.5">Entity ID</span>
                            <span className="text-white font-bold">{user?.registrationNumber ? user.registrationNumber.slice(-2) : 'XX'}</span>
                        </div>
                        <div className="flex justify-between pt-2">
                            <span>Voting Status</span>
                            <div className="flex items-center gap-2">
                                {user?.isVoted || user?.isVoted === 'true' || (Array.isArray(user?.votedElections) && user.votedElections.length > 0) ? (
                                    <span className="text-cyan-400 font-bold drop-shadow-[0_0_5px_#00ffff]">VOTED</span>
                                ) : (
                                    <span className="text-yellow-400 font-bold animate-pulse">PENDING</span>
                                )}
                                <button 
                                    onClick={() => window.location.reload()} 
                                    className="p-1 hover:text-cyan-400 transition-colors text-[10px] border border-white/10 rounded bg-white/5"
                                    title="Refresh Status"
                                >
                                    SYNC
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-between pt-1">
                            <span>Identity</span>
                            <span className="text-green-400 font-bold drop-shadow-[0_0_5px_#00ff00]">VERIFIED</span>
                        </div>
                        {user?.role === 'Admin' && (
                            <div className="mt-6 pt-4 border-t border-white/5">
                                <button
                                    onClick={() => navigate('/admin')}
                                    className="w-full py-2 bg-red-900/20 hover:bg-red-800/40 border border-red-500/30 text-red-400 text-[10px] uppercase tracking-[0.2em] font-bold rounded transition-all"
                                >
                                    Access Admin Console ❯❯
                                </button>
                            </div>
                        )}
                    </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
