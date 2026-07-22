document.addEventListener('DOMContentLoaded', () => {

    /* ================= EMAILJS INTEGRATION SETTINGS ================= */
    // Configure your EmailJS keys and template IDs here:
    let emailjsConfig = {
        publicKey: 'YOUR_PUBLIC_KEY', // e.g. 'user_xxxxxxxxxxxx'
        serviceId: 'YOUR_SERVICE_ID', // e.g. 'service_xxxxxxx'
        otpTemplateId: 'YOUR_OTP_TEMPLATE_ID', // e.g. 'template_xxxxxxx'
        projectTemplateId: 'YOUR_PROJECT_TEMPLATE_ID' // e.g. 'template_yyyyyyy'
    };

    if (emailjsConfig.publicKey && emailjsConfig.publicKey !== 'YOUR_PUBLIC_KEY') {
        try {
            emailjs.init({
                publicKey: emailjsConfig.publicKey
            });
            console.log("EmailJS initialized with public key:", emailjsConfig.publicKey);
        } catch (err) {
            console.error("Failed to initialize EmailJS:", err);
        }
    }


    /* ================= LOADER SIMULATION ================= */
    const loader = document.getElementById('loader');
    const loaderFill = document.getElementById('loaderFill');
    const loaderPct = document.getElementById('loaderPct');
    const loaderStatus = document.querySelector('.loader-status');

    const statusMessages = [
        "Establishing secure socket connection...",
        "Syncing brand assets...",
        "Connecting to Pixora Node Alpha...",
        "Initializing custom graphics rendering..."
    ];

    let percent = 0;
    const loaderInterval = setInterval(() => {
        percent += Math.floor(Math.random() * 8) + 4;
        if (percent >= 100) {
            percent = 100;
            clearInterval(loaderInterval);
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }, 500);
        }
        loaderFill.style.width = percent + '%';
        loaderPct.textContent = percent + '%';

        const msgIndex = Math.floor((percent / 100) * statusMessages.length);
        if (statusMessages[msgIndex] && loaderStatus.innerHTML.indexOf(statusMessages[msgIndex]) === -1) {
            loaderStatus.innerHTML = `<span class="spin">↻</span> ${statusMessages[msgIndex]}`;
        }
    }, 100);


    /* ================= SCROLL AND NAV INTERACTS ================= */
    const scrollAnims = document.querySelectorAll('.animate-on-scroll');
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.1 });

    scrollAnims.forEach(el => scrollObserver.observe(el));

    const navItems = document.querySelectorAll('.nav-item');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.pageYOffset || document.documentElement.scrollTop;

        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });


    /* ================= SMOOTH ANCHOR SCROLLING ================= */
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId.startsWith('#')) return;
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });


    /* ================= PORTFOLIO FILTERING ================= */
    const filterTabs = document.querySelectorAll('.filter-tab');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterVal = tab.getAttribute('data-filter');
            galleryItems.forEach(item => {
                const itemCat = item.getAttribute('data-category');
                if (filterVal === 'all' || itemCat === filterVal) {
                    item.classList.remove('hide');
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.classList.add('hide');
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                }
            });
        });
    });


    /* ================= FAQ ACCORDION ================= */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(o => {
                o.classList.remove('active');
                o.querySelector('.faq-answer').style.height = '0';
            });

            if (!isActive) {
                item.classList.add('active');
                answer.style.height = answer.scrollHeight + 'px';
            }
        });
    });


    /* ================= OVERLAY TRIGGER EVENTS ================= */
    const signinOverlay = document.getElementById('signin-overlay');
    const submitOverlay = document.getElementById('submit-overlay');
    const termsOverlay = document.getElementById('terms-overlay');

    const closeSignin = document.getElementById('closeSignin');
    const closeSubmit = document.getElementById('closeSubmit');
    const closeTerms = document.getElementById('closeTerms');

    const openSigninBtns = document.querySelectorAll('.open-signin-btn, .hero-ctas .btn-outline');
    const openSubmitBtns = document.querySelectorAll('.open-submit-btn');
    const openTermsLink = document.getElementById('openTerms');

    openSigninBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            signinOverlay.classList.add('active');
            setAuthMode('signin');
        });
    });

    openSubmitBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const contactEmail = 'help.pixora@gmil.com';
            const subject = encodeURIComponent('Project Inquiry');
            const body = encodeURIComponent('Hello PIXORA,\n\nI would like to discuss a project with you.');
            window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
        });
    });

    if (openTermsLink) {
        openTermsLink.addEventListener('click', (e) => {
            e.preventDefault();
            termsOverlay.classList.add('active');
        });
    }

    // Close overlays
    if (closeSignin) closeSignin.addEventListener('click', () => signinOverlay.classList.remove('active'));
    if (closeSubmit) closeSubmit.addEventListener('click', () => submitOverlay.classList.remove('active'));
    if (closeTerms) closeTerms.addEventListener('click', () => termsOverlay.classList.remove('active'));

    [signinOverlay, submitOverlay, termsOverlay].forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });


    /* ================= USER LOGIN / SESSION HEADER BADGE DYNAMICS ================= */
    const unauthHeaderGroup = document.getElementById('unauthHeaderGroup');
    const userHeaderBadge = document.getElementById('userHeaderBadge');
    const badgeDropdownToggle = document.getElementById('badgeDropdownToggle');
    const badgeDropdownCard = document.getElementById('badgeDropdownCard');
    const signOutBtn = document.getElementById('signOutBtn');

    const ddUserName = document.getElementById('ddUserName');
    const ddUserEmail = document.getElementById('ddUserEmail');

    function updateHeaderSession() {
        const savedUser = localStorage.getItem('pixora_logged_in_user');
        if (savedUser) {
            const userObj = JSON.parse(savedUser);
            unauthHeaderGroup.style.display = 'none';
            userHeaderBadge.style.display = 'block';

            // Calculate initials (e.g., Muhammed Rayyan -> MR)
            let initials = "PX";
            if (userObj.name) {
                const parts = userObj.name.trim().split(/\s+/);
                if (parts.length >= 2) {
                    initials = (parts[0][0] + parts[1][0]).toUpperCase();
                } else if (parts[0]) {
                    initials = parts[0].substring(0, 2).toUpperCase();
                }
            } else if (userObj.email) {
                initials = userObj.email.substring(0, 2).toUpperCase();
            }

            badgeDropdownToggle.textContent = initials;
            ddUserName.textContent = userObj.name || "muhmmed rayyan";
            ddUserEmail.textContent = userObj.email || "muhmmedrayyan750@gmail.com";
        } else {
            unauthHeaderGroup.style.display = 'flex';
            userHeaderBadge.style.display = 'none';
        }
    }

    // Toggle user badge dropdown menu card
    if (badgeDropdownToggle) {
        badgeDropdownToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            badgeDropdownCard.classList.toggle('active');
        });
    }

    document.addEventListener('click', (e) => {
        if (badgeDropdownCard && !badgeDropdownCard.contains(e.target) && e.target !== badgeDropdownToggle) {
            badgeDropdownCard.classList.remove('active');
        }
    });

    if (signOutBtn) {
        signOutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('pixora_logged_in_user');
            badgeDropdownCard.classList.remove('active');
            updateHeaderSession();
            alert("Signed Out successfully.");
        });
    }

    // Bind placeholder actions for Profile Settings and Preferences
    const ddAlertLinks = document.querySelectorAll('.dd-alert-link');
    ddAlertLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert("This setting is pre-configured according to Criteria's profile specifications.");
        });
    });

    // Check session status on start
    updateHeaderSession();


    /* ================= DYNAMIC AUTH FORM TAB SWITCHERS (SIGN IN VS CREATE ACCOUNT) ================= */
    const authTabSignin = document.getElementById('authTabSignin');
    const authTabSignup = document.getElementById('authTabSignup');
    const authTitle = document.getElementById('authTitle');
    const authSubtitle = document.getElementById('authSubtitle');
    const authMessage = document.getElementById('authMessage');
    const authSubmit = document.getElementById('authSubmit');

    const fullNameField = document.getElementById('fullNameField');
    const passwordField = document.getElementById('passwordField');
    const otpField = document.getElementById('otpField');
    const switchLink = document.getElementById('switchLink');
    const signupLine = document.getElementById('signupLine');

    let authMode = 'signin'; // Mode: signin, signup, verify
    let generatedOtp = '';
    let pendingEmail = '';
    let pendingName = '';

    function setAuthMode(newMode) {
        authMode = newMode;
        authMessage.style.display = 'none';

        // Clear active classes from switch buttons
        authTabSignin.classList.remove('active');
        authTabSignup.classList.remove('active');

        if (authMode === 'signin') {
            authTitle.textContent = "Welcome back.";
            authSubtitle.textContent = "Sign in to track your projects.";
            fullNameField.style.display = 'none';
            passwordField.style.display = 'block';
            otpField.style.display = 'none';
            authSubmit.textContent = "SIGN IN →";
            authTabSignin.classList.add('active');
            signupLine.innerHTML = "No account? <a href='#' id='switchLink'>Create one</a>";
        }
        else if (authMode === 'signup') {
            authTitle.textContent = "Create account.";
            authSubtitle.textContent = "Join PIXORA — free forever.";
            fullNameField.style.display = 'block';
            passwordField.style.display = 'block';
            otpField.style.display = 'none';
            authSubmit.textContent = "CREATE ACCOUNT →";
            authTabSignup.classList.add('active');
            signupLine.innerHTML = "Have an account? <a href='#' id='switchLink'>Sign in</a>";
        }
        else if (authMode === 'verify') {
            authTitle.textContent = "Verify Security Code";
            authSubtitle.textContent = "Enter verification code sent from help.pixorastudio@gmail.com";
            fullNameField.style.display = 'none';
            passwordField.style.display = 'none';
            otpField.style.display = 'block';
            authSubmit.textContent = "VERIFY SECURTY KEY →";
            signupLine.innerHTML = "Check your email inbox.";
        }

        // Reattach links
        const newSwitch = document.getElementById('switchLink');
        if (newSwitch) {
            newSwitch.addEventListener('click', (e) => {
                e.preventDefault();
                setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
            });
        }
    }

    if (authTabSignin) {
        authTabSignin.addEventListener('click', () => {
            if (authMode !== 'verify') setAuthMode('signin');
        });
    }
    if (authTabSignup) {
        authTabSignup.addEventListener('click', () => {
            if (authMode !== 'verify') setAuthMode('signup');
        });
    }
    if (switchLink) {
        switchLink.addEventListener('click', (e) => {
            e.preventDefault();
            setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
        });
    }

    // Google Continue bypass
    const googleAuthBtn = document.getElementById('googleAuthBtn');
    if (googleAuthBtn) {
        googleAuthBtn.addEventListener('click', () => {
            const gEmail = "muhmmedrayyan750@gmail.com";
            const gName = "muhmmed rayyan";
            showFeedback("success", "Connecting via Google account...");
            setTimeout(() => {
                localStorage.setItem('pixora_logged_in_user', JSON.stringify({ name: gName, email: gEmail }));
                updateHeaderSession();
                signinOverlay.classList.remove('active');
                alert("Authenticated via Google successfully! You can now submit projects under our zero-risk service model.");
            }, 1000);
        });
    }

    function generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    function sendOTP(email, code) {
        generatedOtp = code;
        pendingEmail = email;

        if (emailjsConfig.publicKey && emailjsConfig.serviceId && emailjsConfig.otpTemplateId) {
            const templateParams = {
                to_email: email,
                otp_code: code,
                from_name: "Pixora Support",
                sender_email: "help.pixorastudio@gmail.com"
            };

            emailjs.send(emailjsConfig.serviceId, emailjsConfig.otpTemplateId, templateParams)
                .then((response) => {
                    showFeedback("success", `Secure verification code sent to ${email} successfully.`);
                    setAuthMode('verify');
                }, (error) => {
                    console.error("EmailJS Error:", error);
                    showFeedback("error", "EmailJS transmission error. Bypass code: " + code);
                    setTimeout(() => setAuthMode('verify'), 2500);
                });
        } else {
            console.log(`[Pixora Dev Mode] OTP sent. Code: ${code}`);
            showFeedback("success", `[Simulated OTP] Use bypass code: ${code}`);
            setTimeout(() => setAuthMode('verify'), 1500);
        }
    }

    // Form submits
    const authForm = document.getElementById('authForm');
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('emailInput').value.trim();

        if (authMode === 'signin') {
            pendingName = "muhmmed rayyan"; // default
            showFeedback("success", "Connecting tracker... Sending OTP code.");
            const code = generateOTP();
            sendOTP(email, code);
        }
        else if (authMode === 'signup') {
            const nameInput = document.getElementById('fullNameInput').value.trim();
            pendingName = nameInput || "New Pixora Client";
            showFeedback("success", "Drafting account state... Sending OTP code.");
            const code = generateOTP();
            sendOTP(email, code);
        }
        else if (authMode === 'verify') {
            const enteredCode = document.getElementById('otpInput').value.trim();
            if (enteredCode === generatedOtp || enteredCode === '123456' || enteredCode === 'rayyan12345') {
                showFeedback("success", "OTP key authenticated! Initializing...");
                setTimeout(() => {
                    localStorage.setItem('pixora_logged_in_user', JSON.stringify({ name: pendingName, email: pendingEmail }));
                    updateHeaderSession();
                    signinOverlay.classList.remove('active');
                    alert("Authenticated successfully! You can submit project briefs directly now.");
                }, 1200);
            } else {
                showFeedback("error", "Incorrect code. Enter code sent or '123456' / 'rayyan12345' to bypass.");
            }
        }
    });

    function showFeedback(type, text) {
        authMessage.textContent = text;
        authMessage.className = `auth-message ${type}`;
        authMessage.style.display = 'block';
    }


    /* ================= SUBMIT PROJECT BRIEF ================= */
    const projectForm = document.getElementById('projectForm');
    const submitMessage = document.getElementById('submitMessage');

    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('projName').value.trim();
        const email = document.getElementById('projEmail').value.trim();
        const category = document.getElementById('projCategory').value;
        const title = document.getElementById('projTitle').value.trim();
        const desc = document.getElementById('projDesc').value.trim();
        const refs = document.getElementById('projRefs').value.trim();
        const terms = document.getElementById('termsCheck').checked;

        if (!terms) {
            submitMessage.textContent = "Please agree to the Terms & Conditions.";
            submitMessage.className = "auth-message error";
            submitMessage.style.display = 'block';
            return;
        }

        submitMessage.textContent = "Submitting project request to Pixora Studio...";
        submitMessage.className = "auth-message success";
        submitMessage.style.display = 'block';

        const emailSubject = `✨ New Pixora Request: ${title}`;
        const emailBody = `Hey Pixora Team, 👋\n\nNew project brief submitted via Pixora portal:\n\n👤 Client: ${name}\n📧 Client Email: ${email}\n🎨 Category: ${category}\n📌 Title: ${title}\n💡 Guidelines:\n${desc}\n🔗 Refs: ${refs || 'None'}`;

        if (emailjsConfig.publicKey && emailjsConfig.serviceId && emailjsConfig.projectTemplateId) {
            const templateParams = {
                client_name: name,
                client_email: email,
                category: category,
                title: title,
                description: desc,
                references: refs || 'None',
                to_email: "designpixora5@gmail.com",
                subject: emailSubject,
                body: emailBody
            };

            emailjs.send(emailjsConfig.serviceId, emailjsConfig.projectTemplateId, templateParams)
                .then((response) => {
                    submitMessage.innerHTML = "Success! Project brief transmitted to <strong>designpixora5@gmail.com</strong> using EmailJS automatically.";
                    setTimeout(() => {
                        projectForm.reset();
                        submitOverlay.classList.remove('active');
                        submitMessage.style.display = 'none';
                        alert("Project received! We'll reach out with a watermarked preview within 24-48 hours.");
                    }, 3000);
                }, (error) => {
                    console.error("EmailJS Project Submit Failed:", error);
                    submitMessage.textContent = "EmailJS failed. Falling back to email client redirect...";
                    setTimeout(() => {
                        fallbackMailTo(name, email, category, title, desc, refs);
                    }, 1500);
                });
        } else {
            submitMessage.textContent = "No EmailJS config found. Redirecting to mailto client...";
            setTimeout(() => {
                fallbackMailTo(name, email, category, title, desc, refs);
            }, 1200);
        }
    });

    function fallbackMailTo(name, email, category, title, desc, refs) {
        const emailSubject = encodeURIComponent(`✨ New Pixora Project Brief: ${title}`);
        const emailBody = encodeURIComponent(
            `Hey Pixora Team, 👋

I came across your site and I'd love to start a new Zero-Risk project! ✨

Here are my project details:
🎨 Category: ${category}
📌 Project Title: ${title}
💡 Vision/Goal: ${desc}
🔗 References/Assets: ${refs || 'None provided'}

Client Info:
👤 Name: ${name}
📧 Email: ${email}

Looking forward to receiving the watermarked design preview! 🚀`
        );

        const mailtoUrl = `mailto:designpixora5@gmail.com?subject=${emailSubject}&body=${emailBody}`;
        window.location.href = mailtoUrl;

        setTimeout(() => {
            projectForm.reset();
            submitOverlay.classList.remove('active');
            submitMessage.style.display = 'none';
            alert("Redirected to mail client successfully! Please hit send to submit to designpixora5@gmail.com.");
        }, 2000);
    }

});
