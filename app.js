// ==========================================
// SW.CA1 LANDING PAGE INTERACTIVE ENGINE
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Theme Manager Logic ---
    const htmlElement = document.documentElement;
    const themeButtons = document.querySelectorAll('[data-set-theme]');
    const mobileTiles = document.querySelectorAll('.theme-tile');
    
    // Load existing theme or default to dark
    const activeTheme = localStorage.getItem('swca1-theme') || 'dark';
    applyTheme(activeTheme);
    
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-set-theme');
            applyTheme(theme);
        });
    });

    mobileTiles.forEach(tile => {
        tile.addEventListener('click', () => {
            const theme = tile.getAttribute('data-set-theme');
            applyTheme(theme);
        });
    });
    
    function applyTheme(themeName) {
        // Apply theme to document
        htmlElement.setAttribute('data-theme', themeName);
        localStorage.setItem('swca1-theme', themeName);
        
        // Sync active state in navbar buttons
        themeButtons.forEach(b => {
            if (b.getAttribute('data-set-theme') === themeName) {
                b.classList.add('active');
            } else {
                b.classList.remove('active');
            }
        });

        // Sync active state in mobile drawer tiles
        mobileTiles.forEach(t => {
            if (t.getAttribute('data-set-theme') === themeName) {
                t.classList.add('active');
            } else {
                t.classList.remove('active');
            }
        });
    }

    // --- 2. Mobile Drawer Navigation ---
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');

    if (mobileMenuToggle && mobileDrawer) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileDrawer.classList.toggle('open');
            mobileMenuToggle.classList.toggle('active');
            // Toggle hamburger icon animation
            const spans = mobileMenuToggle.querySelectorAll('span');
            if (mobileDrawer.classList.contains('open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.transform = 'none';
            }
        });

        // Close drawer when link clicked
        mobileDrawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                mobileMenuToggle.classList.remove('active');
                mobileMenuToggle.querySelectorAll('span').forEach(s => s.style.transform = 'none');
            });
        });
    }

    // --- 3. Premium 3D Parallax Mouse Tilt Effect ---
    // Configuration for tilt targets: [selector, maxTilt, scale, enableGlow]
    const tiltConfigs = [
        { selector: '.interactive-3d-tilt', maxTilt: 12, scale: 1.03, glow: true },
        { selector: '.simulator-card', maxTilt: 6, scale: 1.02, glow: true },
        { selector: '.pricing-card', maxTilt: 8, scale: 1.03, glow: true },
        { selector: '.timeline-body', maxTilt: 4, scale: 1.01, glow: false },
    ];
    
    const heroDevice = document.getElementById('heroDeviceCard');

    // Apply 3D tilt to all configured card types
    tiltConfigs.forEach(config => {
        document.querySelectorAll(config.selector).forEach(card => {
            card.addEventListener('mousemove', (e) => handleTilt(e, card, config.maxTilt, config.scale, config.glow));
            card.addEventListener('mouseleave', () => resetTilt(card));
        });
    });

    // Hero device gets a gentler tilt
    if (heroDevice) {
        heroDevice.addEventListener('mousemove', (e) => handleTilt(e, heroDevice, 8, 1.02, true));
        heroDevice.addEventListener('mouseleave', () => resetTilt(heroDevice));
    }

    function handleTilt(e, element, maxTilt = 12, scale = 1.03, enableGlow = true) {
        const rect = element.getBoundingClientRect();
        
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const w = rect.width;
        const h = rect.height;
        
        // Percentages from center (-0.5 to 0.5)
        const percentX = (x / w) - 0.5;
        const percentY = (y / h) - 0.5;
        
        // Calculate rotation angles
        const rotateY = percentX * maxTilt;
        const rotateX = -percentY * maxTilt;
        
        // Apply 3D transform with smooth interpolation
        element.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
        element.style.transition = 'transform 0.08s ease-out';
        
        // Add mouse-following radial glow for depth
        if (enableGlow) {
            const glowX = (x / w) * 100;
            const glowY = (y / h) * 100;
            element.style.background = `radial-gradient(circle at ${glowX}% ${glowY}%, var(--accent-glow) 0%, transparent 60%), var(--bg-glass)`;
        }
    }

    function resetTilt(element) {
        element.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        element.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), background 0.5s ease';
        element.style.background = '';
    }

    // --- 4. Interactive Compliance Grid Simulator ---
    const scenarios = {
        'scenario-1': {
            client: 'Apex Corp Pvt Ltd',
            service: 'GST',
            cellId: 'sim-cell-apex-gst',
            targetStatus: 'In Progress',
            statusClass: 'status-yellow',
            messageText: 'WhatsApp from Apex Corp: "Hi sir, I have uploaded the sales invoices for July to our Google Drive, please check."',
            logs: [
                { type: 'input', text: '[INCOMING]: WhatsApp from +91 98840 XXXXX (Apex Corp)' },
                { type: 'input', text: ' > "Hi sir, I have uploaded the sales invoices for July to our Google Drive, please check."' },
                { type: 'process', step: 1, text: '[STAGE 1: CLASSIFY]: Scanned message content. Matching classification: "Document Upload Notification" | Confidence: 98%.' },
                { type: 'process', step: 2, text: '[STAGE 2: EXTRACT]: Parsing tokens... Client: "Apex Corp Pvt Ltd". Service target: "GST". Month: "July 2026". Entity: "Sales Invoices".' },
                { type: 'process', step: 3, text: '[STAGE 3: RESOLVE]: Checking local SQLite records... GSTR-1 for July is currently "Docs Missing". Match found.' },
                { type: 'success', step: 3, text: '[SUCCESS]: Updating compliance cell client_id=1, service_column="gst" to "In Progress". Auto-alerting assigned CA.' }
            ],
            historyLog: 'July sales invoices parsed from Drive; GSTR-1 marked In Progress'
        },
        'scenario-2': {
            client: 'Karan Johar',
            service: 'ITR',
            cellId: 'sim-cell-karan-itr',
            targetStatus: 'Completed',
            statusClass: 'status-green',
            messageText: 'Email from Karan Johar: "Here is the interest certificate from SBI. Let\'s finish the ITR filing today itself."',
            logs: [
                { type: 'input', text: '[INCOMING]: Email from karan.johar@gmail.com' },
                { type: 'input', text: ' > "Here is the interest certificate from SBI. Let\'s finish the ITR filing today itself."' },
                { type: 'process', step: 1, text: '[STAGE 1: CLASSIFY]: Scanned message content. Matching classification: "Compliance Documentation Sent" | Confidence: 96%.' },
                { type: 'process', step: 2, text: '[STAGE 2: EXTRACT]: Extracting attachments... "SBI_Interest_Cert_2026.pdf" downloaded to local temp files. Matching customer: "Karan Johar". Filing Service: "ITR-1 (Income Tax)".' },
                { type: 'process', step: 3, text: '[STAGE 3: RESOLVE]: Matching document parameters. Document "Interest Certificate" maps to checklist subtask: "Assess external income sources".' },
                { type: 'success', step: 3, text: '[SUCCESS]: Subtask completed. All checklist files verified. ITR-1 auto-compiled and marked "Completed". Alerting CA for final review.' }
            ],
            historyLog: 'SBI interest certificate uploaded; ITR computation finalized & marked Completed'
        },
        'scenario-3': {
            client: 'Vanguard Logistics',
            service: 'TDS',
            cellId: 'sim-cell-vanguard-tds',
            targetStatus: 'In Progress',
            statusClass: 'status-yellow',
            messageText: 'WhatsApp from Vanguard Logistics: "URGENT: I paid the TDS challan of 45,000 for Q1. PDF receipt is attached here."',
            logs: [
                { type: 'input', text: '[INCOMING]: WhatsApp from +91 97720 XXXXX (Vanguard Logistics)' },
                { type: 'input', text: ' > "URGENT: I paid the TDS challan of 45,000 for Q1. PDF receipt is attached here."' },
                { type: 'process', step: 1, text: '[STAGE 1: CLASSIFY]: Scanned message content. Matching classification: "Tax Challan Payment Notification" | Confidence: 99%.' },
                { type: 'process', step: 2, text: '[STAGE 2: EXTRACT]: Scanning attachment receipt. Challan Amount: ₹45,000. Assessment: Q1. Service: "TDS Filing (26Q)". Challan Serial: 902148.' },
                { type: 'process', step: 3, text: '[STAGE 3: RESOLVE]: Local database lookup. TDS Q1 cell for Vanguard Logistics is "Not Started". Matching transaction with records.' },
                { type: 'success', step: 3, text: '[SUCCESS]: Challan payment registered. Column "TDS" status updated to "In Progress". Assigned subtask: "Verify Challan on Traces Portal".' }
            ],
            historyLog: '₹45,000 Q1 TDS Challan received; status marked In Progress'
        }
    };

    const presetBtns = document.querySelectorAll('.preset-btn');
    const terminalOutput = document.getElementById('terminalOutput');
    const progressBarFill = document.getElementById('progressBarFill');
    
    const step1P = document.getElementById('pstep-1');
    const step2P = document.getElementById('pstep-2');
    const step3P = document.getElementById('pstep-3');

    const timelineLogList = document.getElementById('timelineLogList');
    
    // Custom input handlers
    const customPromptInput = document.getElementById('customPromptInput');
    const sendCustomPrompt = document.getElementById('sendCustomPrompt');

    let isProcessing = false;

    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (isProcessing) return;
            
            // Set active scenario button
            presetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const scenarioKey = btn.getAttribute('data-scenario');
            runSimulation(scenarios[scenarioKey]);
        });
    });

    if (sendCustomPrompt) {
        sendCustomPrompt.addEventListener('click', () => {
            const promptText = customPromptInput.value.trim();
            if (!promptText || isProcessing) return;

            // De-select preset buttons
            presetBtns.forEach(b => b.classList.remove('active'));

            // Parse custom prompt and generate a dynamic scenario
            const customScenario = generateCustomScenario(promptText);
            runSimulation(customScenario);
            customPromptInput.value = '';
        });
    }

    function runSimulation(scenario) {
        isProcessing = true;
        
        // Reset terminal & progress UI
        terminalOutput.innerHTML = '';
        progressBarFill.style.width = '0%';
        step1P.className = 'p-step';
        step2P.className = 'p-step';
        step3P.className = 'p-step';

        let logIndex = 0;
        
        function printNextLog() {
            if (logIndex >= scenario.logs.length) {
                // Done! Update the actual grid cell
                finalizeSimGrid(scenario);
                isProcessing = false;
                return;
            }

            const log = scenario.logs[logIndex];
            const logLine = document.createElement('div');
            logLine.className = 'term-line';
            
            if (log.type === 'input') {
                logLine.className += ' input-line';
                logLine.textContent = log.text;
            } else if (log.type === 'process') {
                logLine.className += ' loading-line';
                logLine.textContent = log.text;
                
                // Update Progress Steps
                if (log.step === 1) {
                    step1P.className = 'p-step active';
                    progressBarFill.style.width = '33%';
                } else if (log.step === 2) {
                    step1P.className = 'p-step completed';
                    step2P.className = 'p-step active';
                    progressBarFill.style.width = '66%';
                } else if (log.step === 3) {
                    step2P.className = 'p-step completed';
                    step3P.className = 'p-step active';
                    progressBarFill.style.width = '90%';
                }
            } else if (log.type === 'success') {
                logLine.className += ' success-line';
                logLine.textContent = log.text;
                
                step3P.className = 'p-step completed';
                progressBarFill.style.width = '100%';
            }

            terminalOutput.appendChild(logLine);
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
            
            logIndex++;
            setTimeout(printNextLog, log.type === 'input' ? 800 : 1200);
        }

        // Start print loop
        printNextLog();
    }

    function finalizeSimGrid(scenario) {
        const cell = document.getElementById(scenario.cellId);
        if (cell) {
            // Apply glow animation
            cell.className = `status-pill ${scenario.statusClass} cell-glow-highlight`;
            cell.textContent = scenario.targetStatus;
            
            // Remove animation class after finish
            setTimeout(() => {
                cell.classList.remove('cell-glow-highlight');
            }, 2000);
        }

        // Add history timeline log
        const logItem = document.createElement('li');
        logItem.style.opacity = '0';
        logItem.style.transform = 'translateY(10px)';
        logItem.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        const now = new Date();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const dateStr = `${months[now.getMonth()]} ${now.getDate()}`;
        
        logItem.innerHTML = `<span class="log-time">${dateStr}</span><span class="log-event">${scenario.historyLog}</span>`;
        
        timelineLogList.insertBefore(logItem, timelineLogList.firstChild);
        
        // Trigger reflow & show
        setTimeout(() => {
            logItem.style.opacity = '1';
            logItem.style.transform = 'translateY(0)';
        }, 50);
    }

    function generateCustomScenario(text) {
        const lowText = text.toLowerCase();
        
        // Default target clients/services mapping
        let clientName = 'Apex Corp Pvt Ltd';
        let cellId = 'sim-cell-apex-gst';
        let service = 'GST';
        let logText = 'Sales invoices processed';
        let targetStatus = 'In Progress';
        let statusClass = 'status-yellow';
        
        if (lowText.includes('karan') || lowText.includes('itr') || lowText.includes('tax') || lowText.includes('interest')) {
            clientName = 'Karan Johar';
            cellId = 'sim-cell-karan-itr';
            service = 'ITR Assessment';
            logText = 'ITR documents parsed & verified';
            targetStatus = 'Completed';
            statusClass = 'status-green';
        } else if (lowText.includes('vanguard') || lowText.includes('tds') || lowText.includes('challan') || lowText.includes('receipt')) {
            clientName = 'Vanguard Logistics';
            cellId = 'sim-cell-vanguard-tds';
            service = 'TDS Filing';
            logText = 'TDS Challan received & integrated';
            targetStatus = 'In Progress';
            statusClass = 'status-yellow';
        }

        return {
            client: clientName,
            service: service,
            cellId: cellId,
            targetStatus: targetStatus,
            statusClass: statusClass,
            messageText: `Custom Query: "${text}"`,
            logs: [
                { type: 'input', text: `[INCOMING]: Local Query: "${text}"` },
                { type: 'process', step: 1, text: `[STAGE 1: CLASSIFY]: Analyzing query semantic structure... Matches target client "${clientName}" | Match Index: 92%` },
                { type: 'process', step: 2, text: `[STAGE 2: EXTRACT]: Parsing query tokens. Context: "${service}". Actions: Request Status / Upload file.` },
                { type: 'process', step: 3, text: `[STAGE 3: RESOLVE]: Interfacing local SQLite records. Query resolved: modifying status to "${targetStatus}".` },
                { type: 'success', step: 3, text: `[SUCCESS]: Database row updated for ${clientName} column ${service}.` }
            ],
            historyLog: `${logText} (Source: local custom prompt)`
        };
    }

    // --- 5. Comprehensive Scroll Animation System ---
    // Auto-apply entrance animations to ALL card types with staggered delays
    
    const animationMap = [
        // Simulator cards: slide in from left/center/right
        { selector: '.simulator-card.input-card', animClass: 'fade-in-left', delay: 0 },
        { selector: '.simulator-card.ai-process-card', animClass: 'fade-in-up', delay: 1 },
        { selector: '.simulator-card.result-card', animClass: 'fade-in-right', delay: 2 },
        
        // Feature cards: scale in with stagger
        { selector: '.feature-card', animClass: 'scale-in', stagger: true },
        
        // Pricing cards: rotate in with stagger
        { selector: '.pricing-card', animClass: 'rotate-in', stagger: true },
        
        // Timeline items: alternate left/right slide
        { selector: '.timeline-item', animClass: 'fade-in-left', alternateWith: 'fade-in-right', stagger: true },
        
        // Trust section points: blur in with stagger
        { selector: '.t-point', animClass: 'blur-in', stagger: true },
        
        // Trust graphic & content
        { selector: '.trust-graphic-wrapper', animClass: 'scale-in', delay: 0 },
        { selector: '.trust-content', animClass: 'fade-in-right', delay: 1 },
        
        // Preset scenario buttons: slide in
        { selector: '.preset-btn', animClass: 'fade-in-left', stagger: true },
        
        // Hero stats: blur in with stagger
        { selector: '.stat-item', animClass: 'blur-in', stagger: true },
        
        // Badges across sections
        { selector: '.section-header .badge', animClass: 'scale-in', delay: 0 },
        
        // Footer columns
        { selector: '.links-col', animClass: 'fade-in-up', stagger: true },
        
        // Footer brand
        { selector: '.footer-brand', animClass: 'fade-in-left', delay: 0 },
    ];
    
    // Apply animation classes dynamically
    animationMap.forEach(config => {
        const elements = document.querySelectorAll(config.selector);
        
        elements.forEach((el, index) => {
            // Skip if element already has an animation class
            if (el.classList.contains('fade-in') || el.classList.contains('fade-in-up') || 
                el.classList.contains('fade-in-left') || el.classList.contains('fade-in-right') ||
                el.classList.contains('scale-in') || el.classList.contains('rotate-in') || 
                el.classList.contains('blur-in')) {
                return;
            }
            
            // Determine animation class
            let animClass = config.animClass;
            if (config.alternateWith && index % 2 === 1) {
                animClass = config.alternateWith;
            }
            
            el.classList.add(animClass);
            
            // Apply stagger delay
            if (config.stagger) {
                const delayIndex = Math.min(index, 4); // cap at delay-4
                if (delayIndex > 0) {
                    el.classList.add(`delay-${delayIndex}`);
                }
            } else if (config.delay !== undefined && config.delay > 0) {
                el.classList.add(`delay-${config.delay}`);
            }
        });
    });
    
    // Now observe ALL elements that have any animation class
    const allAnimatedSelectors = '.fade-in, .fade-in-up, .fade-in-left, .fade-in-right, .scale-in, .rotate-in, .blur-in';
    const allAnimatedElements = document.querySelectorAll(allAnimatedSelectors);
    
    const observerOptions = {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    allAnimatedElements.forEach(el => {
        scrollObserver.observe(el);
    });
});
