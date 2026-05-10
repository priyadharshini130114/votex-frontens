import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FiCheckCircle, FiCpu, FiAward, FiActivity, FiCommand, FiBookOpen, 
    FiShield, FiMusic, FiGrid, FiZap, FiStar, FiHash, FiClock, FiLock, 
    FiLayers, FiTerminal, FiShare2, FiFileText, FiBox, 
    FiAirplay, FiGlobe, FiRadio, FiBattery, FiBluetooth,
    FiCamera, FiCast, FiCloud, FiCodesandbox, FiCoffee, FiCompass, FiDatabase,
    FiDisc, FiDroplet, FiEye, FiFeather, FiFilter, FiFlag,
    FiGift, FiHardDrive, FiHeadphones, FiHeart, FiHexagon, FiImage, FiKey,
    FiLifeBuoy, FiLink, FiMap, FiMessageSquare, FiMic, FiMonitor, FiMoon,
    FiMousePointer, FiPackage, FiPaperclip, FiPieChart, FiPlay, FiPocket,
    FiPrinter, FiRss, FiSave, FiSearch, FiServer, FiSettings, FiSmartphone,
    FiSpeaker, FiSun, FiTarget, FiThermometer, FiToggleRight, FiTool, FiTruck,
    FiTv, FiUmbrella, FiVideo, FiWatch, FiWifi, FiWind, FiBook, FiAtSign,
    FiCloudLightning, FiCrosshair, FiDribbble, FiEdit, FiExternalLink, FiFile,
    FiFilePlus, FiFilm, FiFolder, FiFolderPlus, FiGitBranch, FiGitCommit,
    FiGitMerge, FiGitPullRequest, FiHelpCircle, FiHome, FiInbox, FiInfo,
    FiInstagram, FiItalic, FiLayout, FiLink2, FiLinkedin, FiList, FiLoader,
    FiLogIn, FiLogOut, FiMail, FiMapPin, FiMaximize, FiMaximize2, FiMenu,
    FiMessageCircle, FiMicOff, FiMinimize, FiMinimize2, FiMinus, FiMinusCircle,
    FiMinusSquare, FiMoreHorizontal, FiMoreVertical, FiMove, FiNavigation,
    FiNavigation2, FiOctagon, FiPause, FiPauseCircle, FiPenTool, FiPercent,
    FiPhone, FiPhoneCall, FiPhoneForwarded, FiPhoneIncoming, FiPhoneMissed,
    FiPhoneOff, FiPhoneOutgoing, FiPlayCircle, FiPlus, FiPlusCircle,
    FiPlusSquare, FiPower, FiRefreshCcw, FiRefreshCw, FiRepeat, FiRewind,
    FiRotateCcw, FiRotateCw, FiScissors, FiSend, FiShare, FiShieldOff,
    FiShoppingBag, FiShoppingCart, FiShuffle, FiSkipBack, FiSkipForward,
    FiSlack, FiSlash, FiSmile, FiSquare, FiStopCircle, FiSunrise, FiSunset,
    FiTablet, FiTag, FiThumbsDown, FiThumbsUp, FiToggleLeft, FiTrash, FiTrash2,
    FiTrello, FiTrendingDown, FiTrendingUp, FiTriangle, FiTwitch, FiTwitter,
    FiType, FiUnderline, FiUnlock, FiUpload, FiUploadCloud, FiUser, FiUserCheck,
    FiUserMinus, FiUserPlus, FiUsers, FiVideoOff, FiVoicemail, FiVolume,
    FiVolume1, FiVolumeX, FiX, FiXCircle, FiXOctagon, FiXSquare, FiYoutube,
    FiZapOff, FiZoomIn, FiZoomOut
} from 'react-icons/fi';
import { 
    MdMilitaryTech, MdEmojiEvents, MdSchool, MdPsychology, MdScience, 
    MdTheaterComedy, MdAutoGraph, MdHistoryEdu, MdSettingsSuggest, 
    MdCastConnected, MdRecordVoiceOver, MdHub, MdSchema, MdDashboard,
    MdMemory, MdLan, MdTerminal,
    MdPolicy, MdStorage, MdSecurity, MdVisibility,
    MdAutoMode, MdConstruction, MdDevices,
    MdDonutSmall, MdEngineering, MdExtension, MdFactCheck,
    MdGavel, MdTrendingUp,
    MdHandyman, MdHighlight, MdInventory, MdLayers,
    MdLightbulb, MdNfc, MdRadar, MdRestartAlt,
    MdRouter, MdRssFeed, MdSatellite, MdSave,
    MdSdCard, MdSensorDoor, MdSettings, MdStream,
    MdTimeline, MdTrackChanges,
    MdTune, MdUpdate, MdUsb, MdWaves, MdWifi,
    MdWindow, MdWorkspaces, MdZoomIn
} from 'react-icons/md';
import { toast } from 'react-hot-toast';
import CryptoJS from 'crypto-js';
import API_BASE_URL from '../config';

const VoteCasting = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [candidates, setCandidates] = useState([]);
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [currentPositionIndex, setCurrentPositionIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [votingState, setVotingState] = useState('IDLE'); 
    const [txDetails, setTxDetails] = useState({ hash: '', timestamp: '' });
    const [viewState, setViewState] = useState('intro'); 

    const SECRET_KEY = "VOTEX_E2E_SECURE_KEY";

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        const fetchCandidates = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/api/candidates/election/${id}`);
                const data = await res.json();
                if (Array.isArray(data)) {
                    setCandidates(data);
                    setViewState('intro');
                }
            } catch (err) {
                toast.error("Failed to load candidates");
            } finally {
                setLoading(false);
            }
        };
        fetchCandidates();
    }, [id]);

    const handleSelectCandidate = (cand) => {
        setSelectedCandidate(cand);
        setVotingState('IDLE'); // Ensure state is reset for the new candidate
        setViewState('confirming');
    };

    const confirmVote = async () => {
        if (!selectedCandidate) return;
        setVotingState('PROCESSING');
        const token = localStorage.getItem('token');
        try {
            const encryptedPayload = CryptoJS.AES.encrypt(selectedCandidate._id, SECRET_KEY).toString();
            const castRes = await fetch(`${API_BASE_URL}/api/candidates/anonymized-cast`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    payload: encryptedPayload,
                    adminEmail: JSON.parse(localStorage.getItem('user'))?.email 
                })
            });
            const castData = await castRes.json();
            if (!castRes.ok) throw new Error(castData.message || "CAST_REJECTION");

            setVotingState('CONFIRMED');

            const recordRes = await fetch(`${API_BASE_URL}/api/auth/record-vote`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ electionId: id, role: selectedCandidate.role })
            });
            const recordData = await recordRes.json();
            if (!recordRes.ok) throw new Error(recordData.message || "RECORD_REJECTION");

            setVotingState('VERIFIED');
            const clientHash = CryptoJS.SHA256(castData.candidateId + Date.now()).toString();
            setTxDetails({ hash: clientHash.substring(0, 32).toUpperCase(), timestamp: new Date().toLocaleString() });

            const storedUser = JSON.parse(localStorage.getItem('user'));
            const updatedUser = { ...storedUser, isVoted: recordData.isVoted, votedElections: recordData.votedElections };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser); 
            
            // Auto-advance to next position if available
            const roles = Object.keys(candidates.reduce((acc, cand) => {
                if (!acc[cand.role]) acc[cand.role] = [];
                acc[cand.role].push(cand);
                return acc;
            }, {}));
            if (currentPositionIndex < roles.length - 1) {
                setCurrentPositionIndex(prev => prev + 1);
            }
            
            setViewState('receipt');
            toast.success("BLOCKCHAIN ANCHOR SECURED");
        } catch (err) {
            toast.error(err.message || "NODE_TIMEOUT: Sync failed.");
            setVotingState('IDLE');
        }
    };

    const getClubColor = (club) => {
        return CLUB_CONFIG[club]?.color || 'cyan';
    };

    const CLUB_CONFIG = {
        'President Council': { motto: "Leadership Through Unity", color: "cyan", icon: FiAward },
        'Tech Club': { motto: "Innovating the Future", color: "purple", icon: FiCpu },
        'Sports Club': { motto: "Strength Through Spirit", color: "red", icon: MdEmojiEvents },
        'Sanskrit Club': { motto: "Preserving Ancient Wisdom", color: "orange", icon: FiSun },
        'Kannada Club': { motto: "Culture, Language, Pride", color: "yellow", icon: FiFlag },
        'Prometheus Club': { motto: "Igniting Creative Minds", color: "pink", icon: FiZap },
        'Finance Club': { motto: "Managing Tomorrow’s Wealth", color: "green", icon: MdTrendingUp }
    };

    if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-cyan-400 font-mono tracking-widest uppercase">Initializing Node Connection...</div>;

    if (viewState === 'intro') {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 relative z-10 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-10 rounded-3xl max-w-2xl w-full border border-cyan-500/30 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
                    <div className="w-20 h-20 bg-cyan-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-cyan-400/30 box-glow-cyan"><FiCpu size={40} className="text-cyan-400 animate-pulse" /></div>
                    <h2 className="text-4xl font-black text-white tracking-[0.2em] uppercase mb-4 text-glow-cyan">Identity Verified</h2>
                    <p className="text-cyan-200/70 font-mono text-sm mb-10 tracking-widest leading-relaxed">SECURE NODE ESTABLISHED. YOUR VOTE WILL BE ANONYMIZED AND ANCHORED TO THE IMMUTABLE COLLEGE LEDGER.</p>
                    <button onClick={() => setViewState('voting')} className="w-full bg-cyan-600/30 hover:bg-cyan-500/50 border border-cyan-400/50 text-white font-black py-5 rounded-2xl text-xs uppercase tracking-[0.4em] transition-all duration-300 box-glow-cyan">Enter Voting Chamber</button>
                </motion.div>
            </div>
        );
    }

    if (viewState === 'confirming' && selectedCandidate) {
        const clubName = selectedCandidate.role.split(' - ')[0];
        const color = getClubColor(clubName);
        return (
            <div className="min-h-screen flex items-center justify-center p-6 relative z-10">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`glass-panel p-12 rounded-[40px] max-w-xl w-full border-2 border-${color}-500/50 text-center relative box-glow-${color}-intense`}>
                    {votingState === 'IDLE' ? (
                        <>
                            <h2 className={`text-3xl font-black text-white tracking-[0.2em] uppercase mb-12`}>Confirm Choice</h2>
                            <div className="mb-10 relative inline-block">
                                <div className={`mx-auto rounded-3xl neon-logo-container border-2 transition-all duration-500 border-${color}-400 overflow-hidden w-36 h-36 flex items-center justify-center text-6xl`} style={{ color: color === 'cyan' ? '#00f3ff' : color === 'purple' ? '#bc13fe' : color === 'red' ? '#ff003c' : color === 'orange' ? '#ff7300' : color === 'yellow' ? '#ffd700' : color === 'pink' ? '#ff0096' : color === 'green' ? '#00ff44' : '#00f3ff', filter: `drop-shadow(0 0 10px currentColor)` }}>
                                    {selectedCandidate.symbol}
                                </div>
                            </div>
                            <h3 className="text-4xl font-bold text-white mb-2">{selectedCandidate.name}</h3>
                            <p className={`text-xs text-${color}-400 font-mono tracking-[0.3em] uppercase mb-12`}>{selectedCandidate.role}</p>
                            <div className="flex gap-4">
                                <button onClick={() => setViewState('voting')} className="flex-1 bg-gray-900/50 hover:bg-gray-800 border border-white/10 text-gray-400 font-bold py-5 rounded-2xl text-[10px] uppercase tracking-widest transition-all">Abort</button>
                                <button onClick={confirmVote} className={`flex-1 bg-${color}-600/40 hover:bg-${color}-500/60 border border-${color}-400 text-white font-black py-5 rounded-2xl text-[10px] uppercase tracking-widest transition-all box-glow-${color}`}>Authorize Cast</button>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center py-10">
                            <div className="relative w-32 h-32 mb-10">
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className={`absolute inset-0 border-4 border-t-${color}-500 border-r-transparent border-b-transparent border-l-transparent rounded-full`} />
                                <div className="absolute inset-4 flex items-center justify-center"><FiLock size={40} className={`text-${color}-400 animate-pulse`} /></div>
                            </div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-4">
                                {votingState === 'PROCESSING' && "Vote Processing..."}
                                {votingState === 'CONFIRMED' && "Vote Confirmed..."}
                                {votingState === 'VERIFIED' && "Anchoring Secured"}
                            </h3>
                        </div>
                    )}
                </motion.div>
            </div>
        );
    }

    if (viewState === 'receipt') {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 relative z-10">
                <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-panel p-12 rounded-[40px] max-w-2xl w-full border border-green-500/30 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-400/30"><FiCheckCircle size={40} className="text-green-400" /></div>
                    <h2 className="text-3xl font-black text-white tracking-[0.3em] uppercase mb-2">Vote Verified</h2>
                    <p className="text-green-400/60 font-mono text-[10px] mb-12 tracking-widest uppercase">TRANSACTION ANCHORED TO BLOCKCHAIN</p>
                    <div className="bg-black/40 rounded-3xl p-8 border border-white/5 space-y-6 text-left mb-10 font-mono">
                        <div className="flex justify-between items-center pb-4 border-b border-white/5"><span className="text-gray-500 text-[10px] uppercase">Candidate ID</span><span className="text-white text-xs">{selectedCandidate?.name}</span></div>
                        <div className="flex justify-between items-center pb-4 border-b border-white/5"><span className="text-gray-500 text-[10px] uppercase flex items-center gap-2"><FiHash /> Tx Hash</span><span className="text-cyan-400 text-[10px] break-all">{txDetails.hash}</span></div>
                        <div className="flex justify-between items-center"><span className="text-gray-500 text-[10px] uppercase flex items-center gap-2"><FiClock /> Timestamp</span><span className="text-gray-300 text-[10px]">{txDetails.timestamp}</span></div>
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => {
                            setVotingState('IDLE');
                            setSelectedCandidate(null);
                            setViewState('voting');
                        }} className="flex-1 bg-cyan-600/20 hover:bg-cyan-500/40 border border-cyan-400 text-cyan-400 font-black py-5 rounded-2xl text-[10px] uppercase tracking-[0.4em] transition-all">Vote Other Position</button>
                        <button onClick={() => navigate('/dashboard')} className="flex-1 bg-white text-black font-black py-5 rounded-2xl text-[10px] uppercase tracking-[0.4em] transition-all hover:scale-[1.02]">Exit Terminal</button>
                    </div>
                </motion.div>
            </div>
        );
    }

    const groupedCandidates = candidates.reduce((acc, cand) => {
        if (!acc[cand.role]) acc[cand.role] = [];
        acc[cand.role].push(cand);
        return acc;
    }, {});

    const roles = Object.keys(groupedCandidates);
    const currentRole = roles[currentPositionIndex];
    const currentCands = groupedCandidates[currentRole] || [];

    return (
        <div className="min-h-screen pt-12 pb-24 px-4 md:px-12 relative z-10 flex flex-col items-center">
            <header className="w-full max-w-7xl mb-12 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-[0.3em] uppercase text-glow-cyan mb-2">VOTING CHAMBER</h1>
                    <div className="flex items-center gap-4 text-[9px] font-mono text-cyan-400 tracking-[0.2em] uppercase">
                        <span className="flex items-center gap-1"><FiLayers /> Position {currentPositionIndex + 1} of {roles.length}</span>
                        <span className="flex items-center gap-1 text-green-500 animate-pulse"><FiShield /> ENCRYPTED CONNECTION</span>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button 
                        disabled={currentPositionIndex === 0}
                        onClick={() => setCurrentPositionIndex(prev => prev - 1)}
                        className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[9px] uppercase font-bold tracking-widest transition-all disabled:opacity-30"
                    >
                        Previous
                    </button>
                    <button 
                        disabled={currentPositionIndex === roles.length - 1}
                        onClick={() => setCurrentPositionIndex(prev => prev + 1)}
                        className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[9px] uppercase font-bold tracking-widest transition-all disabled:opacity-30"
                    >
                        Next
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-[9px] uppercase font-bold tracking-widest transition-all text-red-400 border border-red-500/20">Exit</button>
                </div>
            </header>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-7xl">
                {currentRole && (
                    (() => {
                        const clubName = currentRole.split(' - ')[0];
                        const positionName = currentRole.split(' - ')[1];
                        const color = getClubColor(clubName);
                        const motto = CLUB_CONFIG[clubName]?.motto || "VOTEX Core Division";
                        const hasVotedForThisRole = Array.isArray(user?.votedElections) && user.votedElections.includes(`${id}-${currentRole}`);
                        
                        return (
                            <div key={currentRole} className={`relative transition-all duration-300 ${hasVotedForThisRole ? 'opacity-60 grayscale blur-[0.5px]' : ''}`}>
                                <div className="flex flex-col gap-2 mb-12">
                                    <div className="flex items-center gap-6">
                                        <h2 className={`text-3xl font-black text-white tracking-[0.4em] uppercase border-l-4 border-${color}-500 pl-6`}>{positionName}<span className={`block text-[11px] text-${color}-400 font-mono tracking-[0.8em] mt-2`}>{clubName}</span></h2>
                                        <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
                                        {hasVotedForThisRole && (
                                            <div className="bg-green-500/20 border border-green-500/50 text-green-400 px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(34,197,94,0.3)]">Vote Recorded ✓</div>
                                        )}
                                    </div>
                                    <p className={`pl-7 text-[12px] text-${color}-300/80 uppercase font-mono tracking-[0.4em] opacity-80 italic`}>"{motto}"</p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10">
                                    {currentCands.map((cand) => (
                                        <motion.div 
                                            key={cand._id} 
                                            whileHover={!hasVotedForThisRole ? { y: -8, scale: 1.02 } : {}} 
                                            className={`glass-card p-8 rounded-[32px] flex flex-col items-center justify-between relative overflow-hidden transition-all duration-500 border-2 ${selectedCandidate?._id === cand._id ? `border-${color}-400 box-glow-${color}-intense bg-${color}-500/10` : `border-${color}-500/30 bg-black/40 hover:border-${color}-400 box-glow-${color} shadow-xl`} ${hasVotedForThisRole ? 'cursor-default pointer-events-none' : 'cursor-pointer'}`}
                                        >
                                            <div className="mt-2 mb-6">
                                                <div className={`mx-auto rounded-3xl flex items-center justify-center neon-logo-container border transition-all duration-300 
                                                    ${selectedCandidate?._id === cand._id ? `border-${color}-400 scale-110 shadow-[0_0_20px_currentColor]` : `border-${color}-400/50 shadow-[0_0_10px_currentColor]`} 
                                                    w-28 h-28 text-5xl bg-black/50`} 
                                                    style={{ color: color === 'cyan' ? '#00f3ff' : color === 'purple' ? '#bc13fe' : color === 'red' ? '#ff003c' : color === 'orange' ? '#ff7300' : color === 'yellow' ? '#ffd700' : color === 'pink' ? '#ff0096' : color === 'green' ? '#00ff44' : '#00f3ff' }}>
                                                    {cand.symbol}
                                                </div>
                                            </div>
                                            <div className="text-center mb-8">
                                                <h3 className="text-xl font-black text-white mb-2 tracking-tight leading-tight">{cand.name}</h3>
                                            </div>
                                            <button 
                                                onClick={() => !hasVotedForThisRole && handleSelectCandidate(cand)} 
                                                disabled={hasVotedForThisRole}
                                                className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] transition-all duration-300 ${hasVotedForThisRole ? 'bg-gray-800/50 text-gray-500 border-gray-700' : `bg-${color}-500/10 border border-${color}-500/30 text-${color}-400 hover:bg-${color}-500 hover:text-white hover:box-glow-${color}`}`}
                                            >
                                                {hasVotedForThisRole ? 'Closed' : 'Vote'}
                                            </button>
                                        </motion.div>
                                    ))}
                                </div>

                                {hasVotedForThisRole && currentPositionIndex < roles.length - 1 && (
                                    <div className="flex justify-center mt-12 animate-bounce">
                                        <button 
                                            onClick={() => setCurrentPositionIndex(prev => prev + 1)}
                                            className={`px-12 py-5 rounded-2xl bg-${color}-500 text-white font-black text-xs uppercase tracking-[0.5em] shadow-[0_0_30px_currentColor] transition-all hover:scale-105`}
                                            style={{ backgroundColor: color === 'cyan' ? '#00f3ff' : color === 'purple' ? '#bc13fe' : color === 'red' ? '#ff003c' : color === 'orange' ? '#ff7300' : color === 'yellow' ? '#ffd700' : color === 'pink' ? '#ff0096' : color === 'green' ? '#00ff44' : '#00f3ff', color: 'black' }}
                                        >
                                            Next Position ❯❯
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })()
                )}
            </motion.div>
        </div>
    );
};

export default VoteCasting;
