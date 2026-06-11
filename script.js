// --- Supabase Configuration ---
const SUPABASE_URL = 'https://rddlvhmfwkwmycfjcirs.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkZGx2aG1md2t3bXljZmpjaXJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExODg5NTgsImV4cCI6MjA5Njc2NDk1OH0.liDUfi5m2jWtUpbWaCi6cocYyo5AZcHxXTMLhhfLLZA';

// Initialize the Supabase Client
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- CANDIDATE POOL DATA STORE ---
const candidatesData = {
    "Head Boy": [
        { id: "hb1", name: "Aarav Sharma", symbol: "Lion", img: "headboy1.jpg", symImg: "https://cdn-icons-png.flaticon.com/512/616/616412.png" },
        { id: "hb2", name: "Rahul Verma", symbol: "Eagle", img: "7825799.png", symImg: "https://cdn-icons-png.flaticon.com/512/616/616406.png" },
        { id: "hb3", name: "Aditya Nair", symbol: "Falcon", img: "9313308.png", symImg: "https://cdn-icons-png.flaticon.com/512/616/616422.png" }
    ],
    "Head Girl": [
        { id: "hg1", name: "Diya Iyer", symbol: "Lotus", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/1040/1040236.png" },
        { id: "hg2", name: "Ananya Rao", symbol: "Sun", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/869/869869.png" },
        { id: "hg3", name: "Sneha Reddy", symbol: "Star", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png" }
    ],
    "Sports Captain": [
        { id: "sc1", name: "Kabir Khan", symbol: "Tiger", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/616/616556.png" },
        { id: "sc2", name: "Rohan Das", symbol: "Cheetah", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/616/616560.png" },
        { id: "sc3", name: "Vikram Malhotra", symbol: "Panther", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/616/616562.png" }
    ],
    "Cultural Captain": [
        { id: "cc1", name: "Meera Joshi", symbol: "Peacock", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/3094/3094109.png" },
        { id: "cc2", name: "Kriti Sen", symbol: "Guitar", img: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/461/461238.png" },
        { id: "cc3", name: "Riya Kapoor", symbol: "Phoenix", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/3094/3094220.png" }
    ],
    "Agni House Captain": [
        { id: "ahc1", name: "Amit Raj", symbol: "Flame", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/785/785116.png" },
        { id: "ahc2", name: "Arjun Pillai", symbol: "Meteor", img: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/1804/1804184.png" },
        { id: "ahc3", name: "Devansh Bhat", symbol: "Lightning", img: "https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/1042/1042669.png" }
    ],
    "Agni Vice Captain": [
        { id: "avc1", name: "Aryan Sen", symbol: "Spark", img: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/4264/4264751.png" },
        { id: "avc2", name: "Ishaan Saha", symbol: "Torch", img: "https://images.unsplash.com/photo-1542345812-d98b5cd6cf98?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/4264/4264850.png" },
        { id: "avc3", name: "Pranav Goel", symbol: "Shield", img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/1042/1042553.png" }
    ],
    "Pruthvi House Captain": [
        { id: "phc1", name: "Bhumi Patel", symbol: "Tree", img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/490/490118.png" },
        { id: "phc2", name: "Gaurav Mishra", symbol: "Mountain", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2921/2921937.png" },
        { id: "phc3", name: "Harish Rao", symbol: "Leaf", img: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/490/490100.png" }
    ],
    "Pruthvi Vice Captain": [
        { id: "pvc1", name: "Chirag Hegde", symbol: "Plant", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/490/490105.png" },
        { id: "pvc2", name: "Deepak Chawla", symbol: "River", img: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2921/2921980.png" },
        { id: "pvc3", name: "Lalit Yadav", symbol: "Forest", img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2921/2921911.png" }
    ],
    "Shourya House Captain": [
        { id: "shc1", name: "Samir Joshi", symbol: "Wave", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/414/414974.png" },
        { id: "shc2", name: "Yashvardhan", symbol: "Trident", img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/414/414811.png" },
        { id: "shc3", name: "Varun Tej", symbol: "Anchor", img: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/414/414855.png" }
    ],
    "Shourya Vice Captain": [
        { id: "svc1", name: "Kunal Deshmukh", symbol: "Iceberg", img: "https://images.unsplash.com/photo-1542345812-d98b5cd6cf98?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/414/414900.png" },
        { id: "svc2", name: "Manish Pandey", symbol: "Cloud", img: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/414/414911.png" },
        { id: "svc3", name: "Nikhil Saxena", symbol: "Ocean", img: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/414/414960.png" }
    ],
    "Prahar House Captain": [
        { id: "prhc1", name: "Piyush Agrawal", symbol: "Comet", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2913/2913980.png" },
        { id: "prhc2", name: "Hardik Shah", symbol: "Diamond", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2913/2913562.png" },
        { id: "prhc3", name: "Utkarsh Misra", symbol: "Crown", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2913/2913447.png" }
    ],
    "Prahar Vice Captain": [
        { id: "prvc1", name: "Siddharth Jain", symbol: "Gold", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2913/2913411.png" },
        { id: "prvc2", name: "Vivek Khanna", symbol: "Compass", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2913/2913220.png" },
        { id: "prvc3", name: "Abhay Sharma", symbol: "Scepter", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80", symImg: "https://cdn-icons-png.flaticon.com/512/2913/2913110.png" }
    ]
};

// --- CORE SYSTEM STATES ---
let currentHouse = "";
let currentPostIndex = 0;
let activePostsSequence = [];
let selectedVotes = {}; 

// Faculty Password Gate (Base64 encoding of "121314")
const encodedGate = "MTIxMzE0";

// --- FLOW SWITCH ARCHITECTURE ---
function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToPortal() {
    resetThemeColors();
    switchScreen('screen-portal');
}

function resetThemeColors() {
    document.documentElement.style.setProperty('--primary', '#4A0E17');
    document.documentElement.style.setProperty('--primary-rgb', '74, 14, 23');
}

function selectHouse(houseName, colorHex) {
    currentHouse = houseName;
    document.documentElement.style.setProperty('--primary', colorHex);
    
    const rgb = colorHex === '#e53e3e' ? '229,62,62' : 
                colorHex === '#38a169' ? '56,161,105' : 
                colorHex === '#3182ce' ? '49,130,206' : '214,158,46';
    document.documentElement.style.setProperty('--primary-rgb', rgb);

    setupBallot();
    switchScreen('screen-voting');
}

function setupBallot() {
    activePostsSequence = [
        "Head Boy",
        "Head Girl",
        "Sports Captain",
        "Cultural Captain",
        `${currentHouse} House Captain`,
        `${currentHouse} Vice Captain`
    ];
    
    currentPostIndex = 0;
    selectedVotes = {};

    const container = document.getElementById('ballot-container');
    container.innerHTML = ""; 

    activePostsSequence.forEach((postTitle, index) => {
        const ballotBox = document.createElement('div');
        ballotBox.className = `ballot-box ${index === 0 ? 'active-post' : ''}`;
        ballotBox.id = `post-${index}`;

        ballotBox.innerHTML = `<h2 class="section-title">${postTitle}</h2>`;
        
        const grid = document.createElement('div');
        grid.className = 'candidate-grid';

        const candidates = candidatesData[postTitle];
        if (candidates) {
            candidates.forEach(candidate => {
                const card = document.createElement('div');
                card.className = 'candidate-card';
                card.id = `card-${candidate.id}`;
                card.onclick = () => castSelection(postTitle, candidate.id, index);

                card.innerHTML = `
                    <img src="${candidate.img}" class="avatar" alt="${candidate.name}">
                    <div class="candidate-name">${candidate.name}</div>
                    <img src="${candidate.symImg}" class="symbol" alt="${candidate.symbol}">
                    <div class="candidate-symbol-name">Symbol: ${candidate.symbol}</div>
                `;
                grid.appendChild(card);
            });
        }

        ballotBox.appendChild(grid);
        container.appendChild(ballotBox);
    });

    updateNavigationButtons();
}

function castSelection(postTitle, candidateId, postIndex) {
    const parent = document.getElementById(`post-${postIndex}`);
    parent.querySelectorAll('.candidate-card').forEach(card => card.classList.remove('selected'));

    document.getElementById(`card-${candidateId}`).classList.add('selected');
    selectedVotes[postTitle] = candidateId;

    updateNavigationButtons();
}

function navigatePost(direction) {
    if (direction === 1 && !selectedVotes[activePostsSequence[currentPostIndex]]) {
        alert("Please choose a candidate to proceed with your vote.");
        return;
    }

    document.getElementById(`post-${currentPostIndex}`).classList.remove('active-post');
    currentPostIndex += direction;

    if (currentPostIndex >= activePostsSequence.length) {
        commitVotesToStorage();
        switchScreen('screen-success');
    } else {
        document.getElementById(`post-${currentPostIndex}`).classList.add('active-post');
        updateNavigationButtons();
    }
}

function updateNavigationButtons() {
    document.getElementById('btn-prev').disabled = (currentPostIndex === 0);
    
    const nextBtn = document.getElementById('btn-next');
    if (currentPostIndex === activePostsSequence.length - 1) {
        nextBtn.innerText = "Submit Ballot";
    } else {
        nextBtn.innerText = "Next Post";
    }
}

// --- SECURE SUPABASE CLOUD SYNC ---
async function commitVotesToStorage() {
    // Transform selected data object into relational table arrays
    const votesToInsert = Object.entries(selectedVotes).map(([post, candidateId]) => ({
        post: post,
        candidate_id: candidateId
    }));

    // Securely stream entries into Supabase PostgreSQL Cloud instance
    const { data, error } = await supabaseClient
        .from('votes')
        .insert(votesToInsert);

    if (error) {
        console.error("Database connection failure:", error);
        alert("System Warning: Your ballot couldn't be recorded securely to the cloud. Please inform a structural coordinator.");
    } else {
        console.log("Ballot committed securely to the database cloud.");
    }
}

// --- SECURE TEACHER DASHBOARD PANEL ---
function accessTeacherDashboard() {
    const secretPrompt = prompt("Access Restricted to authorized Faculty. Enter Verification Password:");
    if (secretPrompt === null) return;

    if (btoa(secretPrompt) === encodedGate) {
        renderTallyReports();
        switchScreen('screen-results');
    } else {
        alert("Access Denied. Invalid Authorization Code.");
    }
}

async function renderTallyReports() {
    const container = document.getElementById('results-container');
    container.innerHTML = "<p style='text-align:center; padding:3rem; color:white; font-family:sans-serif;'>Fetching live ballots securely from Supabase database...</p>"; 

    // Retrieve all data points safely matching user RLS permissions
    const { data: votes, error } = await supabaseClient
        .from('votes')
        .select('post, candidate_id');

    if (error || !votes) {
        container.innerHTML = `<p style="text-align:center; padding:3rem; color:var(--gold-solid);">Failed to parse sync telemetry data metrics from remote engine infrastructure.</p>`;
        return;
    }

    // Accumulate cloud structural rows into readable runtime dictionary balances
    let liveVoteStore = {};
    votes.forEach(row => {
        if (!liveVoteStore[row.post]) liveVoteStore[row.post] = {};
        liveVoteStore[row.post][row.candidate_id] = (liveVoteStore[row.post][row.candidate_id] || 0) + 1;
    });

    // Reset container and generate structured HTML layout
    container.innerHTML = ""; 
    Object.keys(candidatesData).forEach(postKey => {
        let sectionHTML = `
            <h3 style="margin: 2rem 0 1rem 0; color:#800020; border-left:4px solid #D4AF37; padding-left:10px; font-size:1.4rem;">
                ${postKey} Records
            </h3>
            <table class="results-table">
                <thead>
                    <tr>
                        <th>Candidate Name</th>
                        <th>Symbol Identity</th>
                        <th style="text-align: right;">Total Ballots Received</th>
                    </tr>
                </thead>
                <tbody>
        `;

        const candidatesList = candidatesData[postKey];
        candidatesList.forEach(c => {
            const tallyCount = (liveVoteStore[postKey] && liveVoteStore[postKey][c.id]) ? liveVoteStore[postKey][c.id] : 0;
            sectionHTML += `
                <tr>
                    <td><strong>${c.name}</strong></td>
                    <td>${c.symbol}</td>
                    <td style="text-align: right; font-weight: bold; color: #4A0E17;">${tallyCount}</td>
                </tr>
            `;
        });

        sectionHTML += `</tbody></table>`;
        container.innerHTML += sectionHTML;
    });
}

async function clearVotes() {
    if (confirm("Are you absolutely sure you want to clear ALL cast votes from the cloud database? This action cannot be undone.")) {
        // Run SQL filter directly deleting all records on table targets
        const { error } = await supabaseClient
            .from('votes')
            .delete()
            .neq('id', 0); // Deletes everything where ID is not 0 (all rows)

        if (error) {
            console.error("Clear error details:", error);
            alert("Error: Database structure blocked the global wipe. Check your Supabase RLS delete privileges.");
        } else {
            renderTallyReports();
            alert("All cloud database records have been wiped clean successfully.");
        }
    }
}