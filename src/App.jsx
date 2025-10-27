import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- Utility: Audio Player Component ---
const AudioPlayer = ({ src, loop = false, autoPlay = false, volume = 0.5, onReady = () => { } }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.loop = loop;
      if (autoPlay) {
        audioRef.current.play().catch(e => console.warn("Autoplay prevented:", e));
      }
      onReady(audioRef.current);
    }
  }, [src, loop, autoPlay, volume, onReady]);

  return <audio ref={audioRef} src={src} preload="auto" />;
};

// --- Game Data ---
// Switched to reliable, themed placeholders to fix loading and alignment issues.
const GODDESS_DATA = [
  {
    id: 1,
    name: 'Shailaputri',
    day: 1,
    themeColor: 'red-500',
    bgColorClass: 'bg-red-900',
    description: "Journey into the serene mountains! Shailaputri, daughter of the Himalayas, embodies purity and unwavering strength. She rides Nandi, holding a trident and a lotus, guiding us with grace.",
    bgImage: 'https://placehold.co/1200x800/8b0000/fff?text=Shailaputri+Mountain+Temple',
    goddessImage: 'https://placehold.co/400x500/ef4444/white?text=Shailaputri',
    iconImage: 'https://placehold.co/150x150/ef4444/white?text=Day+1',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder for calm mountain music
    quiz: [
      { question: "What is Shailaputri's vahana (vehicle)?", options: ["Lion", "Bull (Nandi)", "Tiger", "Swan"], correctAnswer: "Bull (Nandi)" },
      { question: "Which weapon does she carry in her right hand?", options: ["Sword", "Lotus", "Trident", "Bow"], correctAnswer: "Trident" },
    ],
  },
  {
    id: 2,
    name: 'Brahmacharini',
    day: 2,
    themeColor: 'gray-300',
    bgColorClass: 'bg-gray-800',
    description: "Enter the path of penance! Brahmacharini symbolizes austerity and determination. Barefoot, with a japa mala and kamandalu, she illuminates the journey to spiritual enlightenment.",
    bgImage: 'https://placehold.co/1200x800/4a5568/fff?text=Brahmacharini+Hermitage',
    goddessImage: 'https://placehold.co/400x500/d1d5db/333?text=Brahmacharini',
    iconImage: 'https://placehold.co/150x150/d1d5db/333?text=Day+2',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', // Placeholder for meditative music
    quiz: [
      { question: "What does Brahmacharini carry in her left hand?", options: ["Book", "Kamandalu (Water Pot)", "Vina", "Mace"], correctAnswer: "Kamandalu (Water Pot)" },
      { question: "What does she represent?", options: ["Wealth", "Penance", "War", "Knowledge"], correctAnswer: "Penance" },
    ],
  },
  {
    id: 3,
    name: 'Chandraghanta',
    day: 3,
    themeColor: 'yellow-400',
    bgColorClass: 'bg-yellow-900',
    description: "Feel the warrior's spirit! Chandraghanta, with a crescent moon bell on her forehead, rides a tigress. She vanquishes evil, bringing peace and fearlessness to her devotees.",
    bgImage: 'https://placehold.co/1200x800/92400e/fff?text=Chandraghanta+Battleground',
    goddessImage: 'https://placehold.co/400x500/facc15/333?text=Chandraghanta',
    iconImage: 'https://placehold.co/150x150/facc15/333?text=Day+3',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', // Placeholder for triumphant music
    quiz: [
      { question: "What shape is the moon on her forehead?", options: ["Full", "Half", "Crescent", "New"], correctAnswer: "Crescent" },
      { question: "What is her mount?", options: ["Lion", "Horse", "Tiger", "Elephant"], correctAnswer: "Tiger" },
    ],
  },
  {
    id: 4,
    name: 'Kushmanda',
    day: 4,
    themeColor: 'green-500',
    bgColorClass: 'bg-green-900',
    description: "Witness the cosmic creation! Kushmanda, the creator of the universe with her gentle smile, is the source of all energy. She rides a lioness and blesses with prosperity.",
    bgImage: 'https://placehold.co/1200x800/105a2e/fff?text=Kushmanda+Cosmic+Garden',
    goddessImage: 'https://placehold.co/400x500/22c55e/white?text=Kushmanda',
    iconImage: 'https://placehold.co/150x150/22c55e/white?text=Day+4',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', // Placeholder for serene cosmic music
    quiz: [
      { question: "How did Kushmanda create the universe?", options: ["Through meditation", "With a cosmic egg", "With her divine smile", "By singing a hymn"], correctAnswer: "With her divine smile" },
    ],
  },
  {
    id: 5,
    name: 'Skandamata',
    day: 5,
    themeColor: 'purple-500',
    bgColorClass: 'bg-purple-900',
    description: "Embrace the nurturing mother! Skandamata, the mother of Lord Skanda (Kartikeya), is depicted with her son in her lap. She bestows blessings of motherhood and purity.",
    bgImage: 'https://placehold.co/1200x800/5b21b6/fff?text=Skandamata+Maternal+Realm',
    goddessImage: 'https://placehold.co/400x500/a78bfa/white?text=Skandamata',
    iconImage: 'https://placehold.co/150x150/a78bfa/white?text=Day+5',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', // Placeholder for gentle music
    quiz: [
      { question: "Who is the son of Skandamata?", options: ["Ganesha", "Krishna", "Skanda (Kartikeya)", "Hanuman"], correctAnswer: "Skanda (Kartikeya)" },
    ],
  },
  {
    id: 6,
    name: 'Katyayani',
    day: 6,
    themeColor: 'orange-500',
    bgColorClass: 'bg-orange-900',
    description: "Invoke the fierce protector! Katyayani, a fierce form of Durga, emerged to destroy evil. She grants courage and victory, especially to those seeking righteous partners.",
    bgImage: 'https://placehold.co/1200x800/9a3412/fff?text=Katyayani+Warrior+Fortress',
    goddessImage: 'https://placehold.co/400x500/f97316/white?text=Katyayani',
    iconImage: 'https://placehold.co/150x150/f97316/white?text=Day+6',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', // Placeholder for empowering music
    quiz: [
      { question: "Which sage's daughter is Katyayani considered to be?", options: ["Vishwamitra", "Vyasa", "Katyayana", "Agastya"], correctAnswer: "Katyayana" },
    ],
  },
  {
    id: 7,
    name: 'Kalaratri',
    day: 7,
    themeColor: 'indigo-500',
    bgColorClass: 'bg-indigo-900',
    description: "Face the darkness and find light! Kalaratri, the darkest and most ferocious form, destroys all evil and fear. She rides a donkey, symbolizing the removal of all obstacles.",
    bgImage: 'https://placehold.co/1200x800/312e81/fff?text=Kalaratri+Dark+Cavern',
    goddessImage: 'https://placehold.co/400x500/4f46e5/white?text=Kalaratri',
    iconImage: 'https://placehold.co/150x150/4f46e5/white?text=Day+7',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', // Placeholder for intense music
    quiz: [
      { question: "What is Kalaratri's skin color?", options: ["Golden", "Fair", "Dark Black", "Red"], correctAnswer: "Dark Black" },
    ],
  },
  {
    id: 8,
    name: 'Mahagauri',
    day: 8,
    themeColor: 'pink-300',
    bgColorClass: 'bg-pink-900',
    description: "Experience purity and peace! Mahagauri, 'the extremely white one', symbolizes purity, serenity, and compassion. She rides a bull and cleanses devotees of all sins.",
    bgImage: 'https://placehold.co/1200x800/be185d/fff?text=Mahagauri+Pure+Lands',
    goddessImage: 'https://placehold.co/400x500/f9a8d4/333?text=Mahagauri',
    iconImage: 'https://placehold.co/150x150/f9a8d4/333?text=Day+8',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', // Placeholder for peaceful music
    quiz: [
      { question: "What does 'Mahagauri' signify?", options: ["Great Strength", "Great Wealth", "Extremely White", "Great Intellect"], correctAnswer: "Extremely White" },
    ],
  },
  {
    id: 9,
    name: 'Siddhidhatri',
    day: 9,
    themeColor: 'purple-400',
    bgColorClass: 'bg-purple-900',
    description: "Attain ultimate perfection! Siddhidhatri is the granter of all 'siddhis' (supernatural powers). Seated on a lotus, she bestows wisdom and spiritual achievements.",
    bgImage: 'https://placehold.co/1200x800/581c87/fff?text=Siddhidhatri+Cosmic+Throne',
    goddessImage: 'https://placehold.co/400x500/c084fc/white?text=Siddhidhatri',
    iconImage: 'https://placehold.co/150x150/c084fc/white?text=Day+9',
    music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', // Placeholder for divine music
    quiz: [
      { question: "What does Siddhidhatri grant to her devotees?", options: ["Wealth", "Siddhis (Supernatural Powers)", "Good Health", "Long Life"], correctAnswer: "Siddhis (Supernatural Powers)" },
    ],
  },
];

// --- Sound Effect URLs (Placeholders) ---
const SFX = {
  click: 'https://www.soundjay.com/buttons/button-2.mp3',
  correct: 'https://www.soundjay.com/beep/beep-07.mp3',
  incorrect: 'https://www.soundjay.com/error/error-8.mp3',
  levelUp: 'https://www.soundjay.com/misc/fanfare.mp3',
  winGame: 'https://www.soundjay.com/misc/cheering.mp3',
  locked: 'https://www.soundjay.com/buttons/button-10.mp3',
  galleryOpen: 'https://www.soundjay.com/buttons/button-3.mp3',
  tabSwitch: 'https://www.soundjay.com/buttons/button-09.mp3', // New SFX
};


// --- 1. Header Component ---
const Header = ({ beads }) => (
  <nav className="fixed top-0 left-0 right-0 bg-gray-900/70 backdrop-blur-md shadow-lg z-50 h-16 flex items-center">
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center">
        <div className="flex-shrink-0">
          <h1 className="text-2xl font-bold text-orange-500">Navaratri Quest</h1>
        </div>
        <div className="flex items-center">
          <span className="text-xl font-semibold text-yellow-400 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M11.64 4.516a.75.75 0 0 1 1.72 0l3.876 5.814a.75.75 0 0 1-.515 1.27l-4.249.708 2.049 3.073a.75.75 0 0 1-1.299.864L10.75 12.188l-2.049 3.073a.75.75 0 0 1-1.3-.864l2.049-3.073-4.249-.708a.75.75 0 0 1-.515-1.27l3.876-5.814Z" />
            </svg>
            Beads: {beads}
          </span>
        </div>
      </div>
    </div>
  </nav>
);

// --- 2. NEW: NavTabs Component ---
const NavTabs = ({ activeTab, onTabChange, playSfx }) => {
  const tabs = [
    { id: 'map', name: 'World Map', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m0-8.25a3 3 0 013 3h2.25M11.25 6H15m-3.75 9H15m0-9v8.25a3 3 0 01-3 3H9m6-12h2.25a3 3 0 013 3v8.25a3 3 0 01-3 3H15m-6 0v-2.25A3 3 0 009 15H6.75a3 3 0 00-3 3v2.25M6.75 15H3.75m3-3H3.75m3 0a3 3 0 00-3-3V6.75a3 3 0 003 3h2.25" /></svg> },
    { id: 'gallery', name: 'Goddess Gallery', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm16.5-1.5H3.75V6H21v12z" /></svg> },
    { id: 'about', name: 'About', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg> }
  ];

  return (
    <nav className="fixed top-16 left-0 right-0 bg-gray-800/90 backdrop-blur-md shadow-md z-40 h-14 flex justify-center">
      <div className="flex items-center space-x-2 md:space-x-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              playSfx('tabSwitch');
              onTabChange(tab.id);
            }}
            className={`
              flex items-center justify-center gap-2 px-3 md:px-5 py-3 text-sm md:text-base font-medium rounded-t-lg border-b-4 transition-all duration-300
              ${activeTab === tab.id
                ? 'border-orange-500 text-orange-400'
                : 'border-transparent text-gray-400 hover:border-gray-500 hover:text-white'
              }
            `}
          >
            {tab.icon}
            <span className="hidden md:inline">{tab.name}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

// --- 3. World Map Component ---
const WorldMap = ({ onTempleSelect, completedLevels, currentLevel, playSfx }) => {

  const handleTempleClick = (levelIndex) => {
    if (levelIndex === currentLevel) {
      playSfx('click');
      onTempleSelect(levelIndex);
    } else if (completedLevels.includes(levelIndex)) {
      playSfx('click');
      onTempleSelect(levelIndex); // Allow replaying completed levels
    } else {
      playSfx('locked');
    }
  };

  const placeholderError = (e) => { e.target.src = 'https://placehold.co/150x150/333/fff?text=Error'; };

  return (
    <div className="flex flex-col items-center pt-10 pb-20 px-4 text-center bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url('https://placehold.co/1920x1080/000/fff?text=Mystical+World+Map')` }}>
      <div className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl max-w-4xl mx-auto border-4 border-orange-500 animate-fade-in">
        <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
          Choose Your <span className="text-orange-500 drop-shadow-lg">Destination</span>
        </h2>
        <p className="mt-4 text-xl text-gray-300">
          Select a temple to begin your journey or revisit your completed quests.
        </p>

        {/* Temple Grid */}
        <div className="grid grid-cols-3 gap-4 md:gap-6 my-8">
          {GODDESS_DATA.map((goddess, index) => {
            const isCompleted = completedLevels.includes(index);
            const isCurrent = (index === currentLevel);
            const isLocked = !isCompleted && !isCurrent;

            let borderClass = 'border-gray-700';
            if (isCurrent) borderClass = 'border-orange-500 animate-pulse-slow';
            if (isCompleted) borderClass = 'border-green-500';

            return (
              <button
                key={goddess.id}
                onClick={() => handleTempleClick(index)}
                disabled={isLocked}
                className={`relative p-2 rounded-lg shadow-lg transition-all duration-300 transform 
                  ${borderClass} border-4
                  ${isLocked ? 'grayscale opacity-60 cursor-not-allowed' : 'hover:scale-105 cursor-pointer'}
                `}
              >
                <img
                  src={goddess.iconImage}
                  alt={goddess.name}
                  className="w-full h-24 md:h-32 object-cover rounded-md"
                  onError={placeholderError}
                />
                <span className="absolute bottom-2 left-2 right-2 text-center text-xs md:text-sm font-bold text-white bg-black/60 px-1 py-0.5 rounded">
                  {goddess.name}
                </span>
                {isCompleted && (
                  <span className="absolute -top-3 -right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold border-2 border-white">
                    &#10003;
                  </span>
                )}
                {isCurrent && (
                  <span className="absolute -top-3 -right-3 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold border-2 border-white animate-pulse">
                    !
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// --- 4. Temple View Component ---
const TempleView = ({ goddess, onQuizStart, onBackToMap, playSfx }) => (
  <div
    className="relative flex flex-col items-center justify-center min-h-screen pt-24 pb-12 px-4 bg-cover bg-center transition-all duration-1000 ease-in-out"
    style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('${goddess.bgImage}')` }}
  >
    {/* Back to Map Button */}
    <button
      onClick={() => { playSfx('click'); onBackToMap(); }}
      className="absolute top-20 left-4 md:left-8 px-4 py-2 bg-gray-700/80 text-white text-sm font-bold rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-400 z-10 flex items-center gap-2"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
      </svg>
      Back to Map
    </button>

    <div className="max-w-4xl w-full bg-gray-900/85 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border-4 border-orange-500 animate-fade-in-up">
      <div className="p-8 text-center relative">
        <span className="absolute top-4 left-4 text-xl font-bold text-gray-400">Day {goddess.day}</span>
        <h3 className="text-2xl text-gray-400">Welcome to the Temple of</h3>
        <h2 className={`text-6xl md:text-7xl font-bold text-${goddess.themeColor} drop-shadow-lg mt-2`}>{goddess.name}</h2>
      </div>
      <div className="flex flex-col md:flex-row items-center p-8 gap-8">
        <img
          src={goddess.goddessImage}
          alt={goddess.name}
          className="w-full md:w-1/2 h-64 md:h-80 object-cover rounded-lg shadow-lg border-2 border-gray-700 transform hover:scale-105 transition-transform duration-300"
          onError={(e) => { e.target.src = 'https://placehold.co/400x500/333/fff?text=Image+Not+Found'; }}
        />
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            {goddess.description}
          </p>
          <button
            onClick={() => { playSfx('click'); onQuizStart(); }}
            className={`px-10 py-3 ${goddess.bgColorClass} text-white text-xl font-bold rounded-lg shadow-xl transform transition-transform duration-300 hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-${goddess.themeColor} flex items-center justify-center gap-3 mx-auto md:mx-0`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 010-3.092l.813-2.846A4.5 4.5 0 0112 5.25c1.458 0 2.871.516 3.922 1.44l.813 2.846a4.5 4.5 0 010 3.092l-.813 2.846A4.5 4.5 0 0112 18.75c-1.458 0-2.871-.516-3.922-1.44zM12 8.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z" /></svg>
            Unlock Knowledge
          </button>
        </div>
      </div>
    </div>
  </div>
);

// --- 5. Quiz View Component ---
const QuizView = ({ goddess, onBeadGained, onQuizFinished, playSfx }) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [answered, setAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const currentQuestion = goddess.quiz[questionIndex];

  const handleAnswer = (option) => {
    if (answered) return;
    playSfx('click');
    setSelectedOption(option);
    setAnswered(true);

    const isCorrect = option === currentQuestion.correctAnswer;

    if (isCorrect) {
      setFeedback('Correct! You gained a Knowledge Bead!');
      playSfx('correct');
      onBeadGained();
    } else {
      setFeedback(`Incorrect. The correct answer was: "${currentQuestion.correctAnswer}".`);
      playSfx('incorrect');
    }

    setTimeout(() => {
      setFeedback('');
      setAnswered(false);
      setSelectedOption(null);

      const isLastQuestion = questionIndex === goddess.quiz.length - 1;
      if (isLastQuestion) {
        onQuizFinished();
      } else {
        setQuestionIndex(q => q + 1);
      }
    }, 2500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen pt-20 pb-12 px-4 bg-cover bg-center transition-all duration-1000 ease-in-out"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('${goddess.bgImage}')` }}>
      <div className="max-w-2xl w-full bg-gray-900/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border-4 border-orange-500 animate-fade-in-up">
        <h2 className="text-4xl font-bold text-center mb-4">
          <span className={`text-${goddess.themeColor}`}>{goddess.name}</span> Quiz
        </h2>
        <p className="text-center text-gray-400 mb-8 text-lg">
          Question {questionIndex + 1} of {goddess.quiz.length}
        </p>

        <div className="bg-gray-800 p-6 rounded-lg mb-8 shadow-inner border border-gray-700 min-h-[100px] flex items-center justify-center">
          <h3 className="text-2xl font-semibold text-white text-center leading-relaxed">
            {currentQuestion.question}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              disabled={answered}
              className={`
                p-4 w-full text-lg font-medium rounded-lg transition-all duration-300 transform
                ${answered ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105 active:scale-95'}
                ${!answered && 'bg-gray-700 hover:bg-gray-600 text-white'}
                ${answered && option === currentQuestion.correctAnswer && 'bg-green-600 text-white shadow-lg border-2 border-green-400 scale-105'}
                ${answered && option === selectedOption && option !== currentQuestion.correctAnswer && 'bg-red-600 text-white shadow-lg border-2 border-red-400 scale-105'}
                ${answered && option !== selectedOption && 'bg-gray-700 text-gray-400 opacity-60'}
              `}
            >
              {option}
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`mt-8 p-4 rounded-lg text-center text-xl font-bold border-2
            ${feedback.includes('Correct') ? 'bg-green-700 text-white border-green-400' : 'bg-red-700 text-white border-red-400'}
            animate-fade-in
          `}>
            {feedback}
          </div>
        )}
      </div>
    </div>
  );
};

// --- 6. End Screen Component ---
const EndScreen = ({ beads, onRestart, playSfx }) => (
  <div className="flex flex-col items-center justify-center min-h-screen pt-16 px-4 text-center bg-cover bg-center bg-fixed"
    style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('https://placehold.co/1920x1080/0d9488/fff?text=Victory+Celebration')` }}>
    <div className="bg-gray-900/80 backdrop-blur-sm p-10 rounded-2xl shadow-xl max-w-3xl mx-auto border-4 border-yellow-400 animate-fade-in">
      <h2 className="text-6xl md:text-7xl font-extrabold text-yellow-400 leading-tight drop-shadow-lg">
        Quest Complete!
      </h2>
      <p className="mt-4 text-2xl text-gray-300">
        You have successfully completed the Navaratri Quest and unveiled the wisdom of all nine forms of Goddess Durga.
      </p>
      <div className="mt-8 bg-gray-800 p-8 rounded-lg shadow-xl border-2 border-yellow-500 animate-pulse-fast">
        <h3 className="text-3xl font-bold text-white">Your Final Knowledge Beads</h3>
        <p className="text-8xl font-bold text-yellow-400 my-4 drop-shadow-lg animate-bounce-slow">
          {beads}
        </p>
        <p className="text-xl text-gray-400">Divine Wisdom Achieved!</p>
      </div>
      <button
        onClick={() => { playSfx('click'); onRestart(); }}
        className="mt-10 px-12 py-4 bg-orange-600 text-white text-2xl font-bold rounded-lg shadow-xl transform transition-transform duration-300 hover:scale-105 hover:bg-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-300 flex items-center justify-center gap-3 animate-pulse-slow"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.181m0 0at14.715 14.715 0 0112.795-3.555A4.5 4.5 0 0118 8.945v-.52A7.5 7.5 0 00.999 7.5H4.118c-.885.083-1.78.26-2.622.464M14.242 12.022L12 14.264m0 0l-2.242 2.242" />
        </svg>
        Replay Quest
      </button>
    </div>
  </div>
);

// --- 7. Goddess Gallery Component ---
const GalleryView = ({ completedLevels, onTempleSelect, playSfx }) => {

  const placeholderError = (e) => { e.target.src = 'https://placehold.co/150x150/333/fff?text=Error'; };

  return (
    <div className="flex flex-col items-center pt-10 pb-20 px-4 text-center bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url('https://placehold.co/1920x1080/1a202c/fff?text=Goddess+Gallery')` }}>
      <div className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl max-w-4xl mx-auto border-4 border-purple-500 animate-fade-in">
        <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
          <span className="text-purple-400 drop-shadow-lg">Goddess Gallery</span>
        </h2>
        <p className="mt-4 text-xl text-gray-300">
          Review the Goddesses whose wisdom you have unlocked.
        </p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-3 gap-4 md:gap-6 my-8">
          {GODDESS_DATA.map((goddess, index) => {
            const isUnlocked = completedLevels.includes(index);
            return (
              <div
                key={goddess.id}
                onClick={() => {
                  if (isUnlocked) {
                    playSfx('click');
                    onTempleSelect(index);
                  } else {
                    playSfx('locked');
                  }
                }}
                className={`relative p-2 rounded-lg shadow-lg transition-all duration-300 transform border-4
                  ${isUnlocked ? 'border-purple-400 hover:scale-105 cursor-pointer' : 'border-gray-700 grayscale opacity-60 cursor-not-allowed'}
                `}
              >
                <img
                  src={goddess.goddessImage}
                  alt={goddess.name}
                  className="w-full h-32 md:h-48 object-cover rounded-md"
                  onError={placeholderError}
                />
                <span className="absolute bottom-2 left-2 right-2 text-center text-sm font-bold text-white bg-black/60 px-1 py-0.5 rounded">
                  {isUnlocked ? goddess.name : '???'}
                </span>
                {!isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12 text-white">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// --- 8. NEW: About View Component ---
const AboutView = () => (
  <div className="flex flex-col items-center pt-10 pb-20 px-4 text-center bg-cover bg-center bg-fixed"
    style={{ backgroundImage: `url('https://placehold.co/1920x1080/064e3b/fff?text=Ancient+Library')` }}>
    <div className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl max-w-4xl mx-auto border-4 border-green-500 animate-fade-in">
      <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
        <span className="text-green-400 drop-shadow-lg">About the Quest</span>
      </h2>
      <p className="mt-6 text-xl text-gray-300 leading-relaxed text-left">
        Welcome, seeker, to the Navaratri Quest! This is an interactive game-based learning portal designed to guide you through the nine divine forms of Goddess Durga, celebrated during the sacred festival of Navaratri.
      </p>
      <p className="mt-4 text-xl text-gray-300 leading-relaxed text-left">
        Your journey will take you to 9 mystical temples, each representing a day of Navaratri and a unique form of the Goddess.
      </p>
      <ul className="list-disc list-inside text-left text-xl text-gray-300 mt-4 space-y-2">
        <li>Explore the <strong className="text-orange-400">World Map</strong> to see your progress.</li>
        <li>Visit each temple to learn the <strong className="text-yellow-400">lore and significance</strong> of the Goddess.</li>
        <li>Answer the <strong className="text-green-400">Quiz</strong> to unlock Knowledge Beads.</li>
        <li>Revisit your achievements in the <strong className="text-purple-400">Goddess Gallery</strong>.</li>
      </ul>
      <p className="mt-6 text-xl text-gray-300 leading-relaxed text-left">
        This quest is a celebration of wisdom, strength, and the divine feminine. May your journey be enlightening!
      </p>
    </div>
  </div>
);


// --- Main App Component ---
export default function App() {
  const [activeTab, setActiveTab] = useState('map'); // 'map', 'gallery', 'about'
  const [immersiveView, setImmersiveView] = useState(null); // null, 'temple', 'quiz', 'end'

  const [currentLevel, setCurrentLevel] = useState(0); // Index 0-8
  const [beadsCollected, setBeadsCollected] = useState(0);
  const [completedLevels, setCompletedLevels] = useState([]); // Tracks completed levels

  const bgMusicRef = useRef(null);
  const sfxRefs = useRef({});

  // Function to play sound effects
  const playSfx = useCallback((sfxName) => {
    if (sfxRefs.current[sfxName]) {
      sfxRefs.current[sfxName].currentTime = 0; // Rewind to start
      sfxRefs.current[sfxName].play().catch(e => console.warn(`Failed to play ${sfxName} SFX:`, e));
    }
  }, []);

  // Effect to manage background music changes
  useEffect(() => {
    if (bgMusicRef.current) {
      bgMusicRef.current.pause();
    }

    let musicUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3'; // Default map/menu music

    if (immersiveView === 'temple' || immersiveView === 'quiz') {
      const currentGoddess = GODDESS_DATA[currentLevel];
      if (currentGoddess && currentGoddess.music) {
        musicUrl = currentGoddess.music;
      }
    } else if (activeTab === 'gallery') {
      musicUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'; // Calm gallery music
    } else if (activeTab === 'about') {
      musicUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'; // Calm about music
    } else if (immersiveView === 'end') {
      musicUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'; // Victory music
    }

    // Create and play new audio element
    const newAudio = new Audio(musicUrl);
    newAudio.loop = true;
    newAudio.volume = 0.3;
    newAudio.play().catch(e => console.warn("Background music autoplay prevented:", e));
    bgMusicRef.current = newAudio;

    // Cleanup function for music
    return () => {
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current.src = ''; // Clear source to free memory
      }
    };
  }, [activeTab, immersiveView, currentLevel]);


  // --- Game Logic Functions ---
  const handleTempleSelect = (levelIndex) => {
    setCurrentLevel(levelIndex);
    setImmersiveView('temple');
  };

  const goToQuiz = () => {
    setImmersiveView('quiz');
  };

  const handleBeadGained = () => {
    setBeadsCollected(b => b + 1);
  };

  const handleQuizFinished = () => {
    const justCompletedLevel = currentLevel;
    const newCompletedLevels = [...new Set([...completedLevels, justCompletedLevel])];
    setCompletedLevels(newCompletedLevels);

    const isLastLevel = justCompletedLevel === GODDESS_DATA.length - 1;
    if (isLastLevel) {
      playSfx('winGame');
      setImmersiveView('end');
    } else {
      playSfx('levelUp');
      // Advance to the next level ONLY if they just completed the highest level they had access to
      if (justCompletedLevel === Math.max(...newCompletedLevels)) {
        setCurrentLevel(l => l + 1);
      }
      setImmersiveView(null); // Go back to map
      setActiveTab('map');
    }
  };

  const handleRestart = () => {
    setBeadsCollected(0);
    setCurrentLevel(0);
    setCompletedLevels([]);
    setImmersiveView(null);
    setActiveTab('map');
  };

  const handleBackToMap = () => {
    setImmersiveView(null);
    setActiveTab('map');
  };

  // --- Render Functions ---

  // Renders the main tabbed content (Map, Gallery, About)
  const renderTabContent = () => {
    switch (activeTab) {
      case 'map':
        return (
          <WorldMap
            onTempleSelect={handleTempleSelect}
            completedLevels={completedLevels}
            currentLevel={currentLevel}
            playSfx={playSfx}
          />
        );
      case 'gallery':
        return (
          <GalleryView
            completedLevels={completedLevels}
            onTempleSelect={handleTempleSelect}
            playSfx={playSfx}
          />
        );
      case 'about':
        return <AboutView />;
      default:
        return null;
    }
  };

  // Renders the immersive game views (Temple, Quiz, End)
  const renderImmersiveView = () => {
    const goddess = GODDESS_DATA[currentLevel];

    switch (immersiveView) {
      case 'temple':
        return (
          <TempleView
            goddess={goddess}
            onQuizStart={goToQuiz}
            onBackToMap={handleBackToMap}
            playSfx={playSfx}
          />
        );
      case 'quiz':
        return (
          <QuizView
            goddess={goddess}
            onBeadGained={handleBeadGained}
            onQuizFinished={handleQuizFinished}
            playSfx={playSfx}
          />
        );
      case 'end':
        return <EndScreen beads={beadsCollected} onRestart={handleRestart} playSfx={playSfx} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative font-sans antialiased h-screen flex flex-col">
      {/* SFX Audio Players (Hidden) */}
      {Object.entries(SFX).map(([name, src]) => (
        <AudioPlayer
          key={name}
          src={src}
          volume={name === 'winGame' ? 0.7 : 0.4}
          onReady={(audioElement) => { sfxRefs.current[name] = audioElement; }}
        />
      ))}

      {/* Show header always, except on End screen */}
      {immersiveView !== 'end' && <Header beads={beadsCollected} />}

      {/* Show Tabs only when not in immersive view */}
      {immersiveView === null && (
        <NavTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          playSfx={playSfx}
        />
      )}

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 h-full">
        {immersiveView ? (
          // If in immersive view, render that component
          <div className="h-full">
            {renderImmersiveView()}
          </div>
        ) : (
          // Otherwise, render the tabbed content in a scrollable container
          <div className="h-full pt-30 overflow-y-auto"> {/* pt-16 (header) + pt-14 (tabs) = pt-30 */}
            {renderTabContent()}
          </div>
        )}
      </main>

      {/* Global Styling */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Poppins:wght@300;400;600;700&display=swap');

        html, body, #root {
          height: 100%;
          margin: 0;
          background-color: #0f172a; /* Fallback for main app background */
        }
        body {
          font-family: 'Poppins', sans-serif;
        }
        h1, h2, h3 {
          font-family: 'Cinzel Decorative', serif;
        }

        /* Custom Animations */
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(20px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-20px); }
        }
        .animate-fade-in-up {
          animation: fadeIn 0.7s ease-out forwards;
        }
        @keyframes pulseSlow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }
        .animate-pulse-slow {
          animation: pulseSlow 3s infinite ease-in-out;
        }
        @keyframes pulseFast {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.01); }
        }
        .animate-pulse-fast {
          animation: pulseFast 1.5s infinite ease-in-out;
        }
        @keyframes bounceSlow {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        .animate-bounce-slow {
          animation: bounceSlow 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}

