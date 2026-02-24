document.addEventListener('DOMContentLoaded', () => {
    const viewContainer = document.getElementById('view-container');
    const pageTitleWrap = document.getElementById('current-page-title');
    const navItems = document.querySelectorAll('.nav-links li');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const sidebar = document.querySelector('.sidebar');

    // Initial Load
    loadView('dashboard');

    // Navigation Logic
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const viewName = item.getAttribute('data-view');

            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Close sidebar on mobile
            if (window.innerWidth <= 900) {
                sidebar.classList.remove('open');
            }

            // Load new view
            loadView(viewName);
        });
    });

    // Mobile Menu Toggle
    mobileMenuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // View Routing
    function loadView(viewName) {
        viewContainer.innerHTML = ''; // Clear current
        viewContainer.style.animation = 'none';
        viewContainer.offsetHeight; // trigger reflow
        viewContainer.style.animation = null;

        switch (viewName) {
            case 'dashboard':
                pageTitleWrap.textContent = 'Dashboard';
                renderDashboard();
                break;
            case 'training':
                pageTitleWrap.textContent = 'My Training (Scenario A)';
                renderTraining();
                break;
            case 'certifications':
                pageTitleWrap.textContent = 'Certifications (Scenario B)';
                renderCertifications();
                break;
            case 'catalog':
                pageTitleWrap.textContent = 'Course Catalog (Scenario C)';
                renderCatalog();
                break;
            case 'library':
                pageTitleWrap.textContent = 'Textbook Library';
                renderLibrary();
                break;
            default:
                renderDashboard();
        }
    }

    // ==========================================
    // VIEW IMPLEMENTATIONS
    // ==========================================

    function renderDashboard() {
        const html = `
            <!-- Scenario D: Blended Super Dashboard -->
            <div class="dashboard-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                
                <!-- Stat Card 1 -->
                <div class="glass-card stat-card">
                    <div class="stat-header" style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                        <h3 style="color: var(--gray-text); font-size: 0.9rem;">Active Courses</h3>
                        <i class="fa-solid fa-book-open text-primary" style="font-size: 1.2rem; background: rgba(32,157,215,0.1); padding: 8px; border-radius: 8px;"></i>
                    </div>
                    <div class="stat-value" style="font-size: 2rem; font-weight: 700; color: var(--dark-navy);">4</div>
                    <div class="stat-trend" style="font-size: 0.8rem; color: #28a745; margin-top: 5px;">
                        <i class="fa-solid fa-arrow-up"></i> 1 completed this week
                    </div>
                </div>

                <!-- Stat Card 2 -->
                <div class="glass-card stat-card">
                    <div class="stat-header" style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                        <h3 style="color: var(--gray-text); font-size: 0.9rem;">CEU Credits Needed</h3>
                        <i class="fa-solid fa-clock-rotate-left text-accent" style="font-size: 1.2rem; background: rgba(236,173,10,0.1); padding: 8px; border-radius: 8px;"></i>
                    </div>
                    <div class="stat-value" style="font-size: 2rem; font-weight: 700; color: var(--dark-navy);">12 hr</div>
                    <div class="stat-trend" style="font-size: 0.8rem; color: #dc3545; margin-top: 5px;">
                        <i class="fa-solid fa-circle-exclamation"></i> Due in 45 days
                    </div>
                </div>

                <!-- Stat Card 3 -->
                <div class="glass-card stat-card">
                    <div class="stat-header" style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                        <h3 style="color: var(--gray-text); font-size: 0.9rem;">Certificates</h3>
                        <i class="fa-solid fa-certificate" style="color: var(--purple-secondary); font-size: 1.2rem; background: rgba(117,57,145,0.1); padding: 8px; border-radius: 8px;"></i>
                    </div>
                    <div class="stat-value" style="font-size: 2rem; font-weight: 700; color: var(--dark-navy);">9</div>
                    <div class="stat-trend" style="font-size: 0.8rem; color: var(--gray-text); margin-top: 5px;">
                        All current
                    </div>
                </div>
            </div>

            <!-- Main Content Area Grid -->
            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
                
                <!-- Left Column -->
                <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                    <div class="glass-card">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                            <h2>Continue Learning</h2>
                            <button class="btn btn-outline" style="padding: 5px 10px; font-size: 0.8rem;">View All</button>
                        </div>
                        
                        <!-- Course Item list -->
                        <div style="display: flex; flex-direction: column; gap: 1rem;">
                            <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; border: 1px solid var(--glass-border); border-radius: var(--radius-md); background: rgba(255,255,255,0.5);">
                                <div style="width: 60px; height: 60px; border-radius: 8px; background: url('https://images.unsplash.com/photo-1587556930799-8dca6aae3d82?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80') center/cover;"></div>
                                <div style="flex: 1;">
                                    <div style="display: flex; justify-content: space-between;">
                                        <h4 class="text-dark">Pediatric Advanced Life Support (PALS)</h4>
                                        <span class="status-badge status-active">In Progress</span>
                                    </div>
                                    <p style="font-size: 0.85rem; margin-top: 4px;">Module 3: Arrhythmias</p>
                                    <div class="progress-wrapper">
                                        <div class="progress-text">
                                            <span>65% Complete</span>
                                        </div>
                                        <div class="progress-bar-bg">
                                            <div class="progress-bar-fill" style="width: 65%;"></div>
                                        </div>
                                    </div>
                                </div>
                                <button class="btn btn-primary" onclick="alert('Resuming course...')"><i class="fa-solid fa-play"></i></button>
                            </div>

                            <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; border: 1px solid var(--glass-border); border-radius: var(--radius-md); background: rgba(255,255,255,0.5);">
                                <div style="width: 60px; height: 60px; border-radius: 8px; background: url('https://images.unsplash.com/photo-1582719471384-894fbb16e074?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80') center/cover;"></div>
                                <div style="flex: 1;">
                                    <div style="display: flex; justify-content: space-between;">
                                        <h4 class="text-dark">Annual Bloodborne Pathogens</h4>
                                        <span class="status-badge status-alert">Due Soon</span>
                                    </div>
                                    <p style="font-size: 0.85rem; margin-top: 4px;">Compliance Requirement</p>
                                    <div class="progress-wrapper">
                                        <div class="progress-text">
                                            <span>0% Complete</span>
                                        </div>
                                        <div class="progress-bar-bg">
                                            <div class="progress-bar-fill" style="width: 0%;"></div>
                                        </div>
                                    </div>
                                </div>
                                <button class="btn btn-secondary" onclick="alert('Starting compliance training...')">Start</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Right Column (Shift/Mobile preview) -->
                <div>
                     <div class="glass-card" style="background: linear-gradient(145deg, var(--dark-navy) 0%, #0a356b 100%); color: white; border: none;">
                        <h3 style="color: white; margin-bottom: 1rem;">Shift Briefing</h3>
                        <p style="color: rgba(255,255,255,0.8); font-size: 0.9rem; margin-bottom: 1.5rem;">New protocols for pre-hospital trauma care released today.</p>
                        <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: var(--radius-sm); margin-bottom: 1rem;">
                            <h4 style="color: var(--accent-yellow); margin-bottom: 5px;"><i class="fa-solid fa-mobile-screen"></i> 5-Min Microlearning</h4>
                            <p style="color: white; font-size: 0.85rem;">Tourniquet Application Update</p>
                        </div>
                        <button class="btn btn-accent" style="width: 100%;">View Shift Module</button>
                    </div>
                </div>
            </div>
        `;
        viewContainer.innerHTML = html;

        // Mobile layout adjustment
        if (window.innerWidth <= 900) {
            viewContainer.querySelector('div[style*="grid-template-columns: 2fr 1fr"]').style.gridTemplateColumns = '1fr';
        }
    }

    function renderTraining() {
        // Scenario A: Mobile-focused micro-learning
        const html = `
            <div style="max-width: 600px; margin: 0 auto; padding-bottom: 80px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <span class="status-badge status-active"><i class="fa-solid fa-cloud-arrow-down"></i> Downloaded for Offline</span>
                </div>
                
                <div class="glass-card" style="padding: 0; overflow: hidden; margin-bottom: 1.5rem;">
                    <div style="height: 200px; background: url('https://images.unsplash.com/photo-1599839619722-39751411ea63?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80') center/cover; position: relative;">
                        <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(3,33,71,0.9)); padding: 20px;">
                            <h2 style="color: white;">Advanced Airway Management</h2>
                            <p style="color: rgba(255,255,255,0.8); font-size: 0.9rem;">Micro-module • 8 mins</p>
                        </div>
                    </div>
                    
                    <div style="padding: 1.5rem;">
                        <p style="margin-bottom: 1.5rem; line-height: 1.6;">Review the latest indications and contraindications for endotracheal intubation vs. supraglottic airways in the field setting.</p>
                        
                        <h4 style="margin-bottom: 1rem;">Lesson Contents</h4>
                        
                        <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px;">
                            <li style="display: flex; align-items: center; gap: 15px; padding: 12px; background: rgba(3,33,71,0.05); border-radius: var(--radius-sm);">
                                <i class="fa-regular fa-circle-check text-primary" style="font-size: 1.2rem;"></i>
                                <span class="text-dark" style="flex: 1; font-weight: 500;">1. Video Briefing</span>
                                <span style="font-size: 0.8rem;">2:00</span>
                            </li>
                            <li style="display: flex; align-items: center; gap: 15px; padding: 12px; background: rgba(3,33,71,0.05); border-radius: var(--radius-sm);">
                                <i class="fa-regular fa-circle-play text-primary" style="font-size: 1.2rem;"></i>
                                <span class="text-dark" style="flex: 1; font-weight: 500;">2. Interactive Scenario</span>
                                <span style="font-size: 0.8rem;">4:00</span>
                            </li>
                            <li style="display: flex; align-items: center; gap: 15px; padding: 12px; opacity: 0.5;">
                                <i class="fa-regular fa-circle" style="font-size: 1.2rem;"></i>
                                <span class="text-dark" style="flex: 1; font-weight: 500;">3. Quick Quiz (3 Qs)</span>
                                <span style="font-size: 0.8rem;">2:00</span>
                            </li>
                        </ul>

                        <button class="btn btn-primary" style="width: 100%; margin-top: 1.5rem; padding: 15px;" onclick="document.querySelector('.offline-indicator').classList.remove('hidden'); alert('Simulating offline shift learning environment...')">
                            Resume Lesson
                        </button>
                    </div>
                </div>
            </div>
        `;
        viewContainer.innerHTML = html;
    }

    function renderCertifications() {
        // Scenario B: Certs & Compliance Tracking
        const html = `
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                <!-- Compliance Summary -->
                <div class="glass-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <h2>Compliance Status</h2>
                        <p>All mandatory credentials are up to date.</p>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <div style="text-align: center; padding: 10px 20px; background: rgba(40, 167, 69, 0.1); border-radius: var(--radius-sm);">
                            <div style="font-size: 1.5rem; font-weight: 700; color: #28a745;">100%</div>
                            <div style="font-size: 0.8rem; color: #28a745;">State Req</div>
                        </div>
                        <div style="text-align: center; padding: 10px 20px; background: rgba(32, 157, 215, 0.1); border-radius: var(--radius-sm);">
                            <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary-blue);">3</div>
                            <div style="font-size: 0.8rem; color: var(--primary-blue);">CEUs pending</div>
                        </div>
                    </div>
                </div>

                <!-- Certificates List -->
                <h3>My Earned Certificates</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem;">
                    <!-- Cert 1 -->
                    <div class="glass-card" style="position: relative; overflow: hidden; text-align: center; padding-top: 2rem;">
                        <div style="position: absolute; top: -20px; right: -20px; font-size: 6rem; color: rgba(236, 173, 10, 0.1); z-index: 0;">
                            <i class="fa-solid fa-award"></i>
                        </div>
                        <div style="position: relative; z-index: 1;">
                            <i class="fa-solid fa-certificate" style="font-size: 2.5rem; color: var(--accent-yellow); margin-bottom: 1rem;"></i>
                            <h4 class="text-dark" style="margin-bottom: 5px;">AHA BLS Provider</h4>
                            <p style="font-size: 0.85rem; margin-bottom: 15px;">Issued: Jan 15, 2026<br>Expires: Jan 15, 2028</p>
                            <div style="display: flex; gap: 10px; justify-content: center;">
                                <button class="btn btn-outline" style="font-size: 0.8rem; padding: 5px 15px;" onclick="alert('Viewing high-res certificate...')">View</button>
                                <button class="btn btn-primary" style="font-size: 0.8rem; padding: 5px 15px;"><i class="fa-solid fa-download"></i> PDF</button>
                            </div>
                        </div>
                    </div>

                    <!-- Cert 2 -->
                    <div class="glass-card" style="position: relative; overflow: hidden; text-align: center; padding-top: 2rem;">
                        <div style="position: absolute; top: -20px; right: -20px; font-size: 6rem; color: rgba(32, 157, 215, 0.1); z-index: 0;">
                            <i class="fa-solid fa-shield-halved"></i>
                        </div>
                        <div style="position: relative; z-index: 1;">
                            <i class="fa-solid fa-shield-cat" style="font-size: 2.5rem; color: var(--primary-blue); margin-bottom: 1rem;"></i>
                            <h4 class="text-dark" style="margin-bottom: 5px;">HIPAA & Privacy 2026</h4>
                            <p style="font-size: 0.85rem; margin-bottom: 15px;">Issued: Feb 01, 2026<br>Expires: Feb 01, 2027</p>
                            <div style="display: flex; gap: 10px; justify-content: center;">
                                <button class="btn btn-outline" style="font-size: 0.8rem; padding: 5px 15px;">View</button>
                                <button class="btn btn-primary" style="font-size: 0.8rem; padding: 5px 15px;"><i class="fa-solid fa-download"></i> PDF</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        viewContainer.innerHTML = html;
    }

    function renderCatalog() {
        // Scenario C: E-commerce Public Facing
        const html = `
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                
                <!-- Hero Banner -->
                <div class="glass-card" style="background: linear-gradient(135deg, rgba(32,157,215,0.8) 0%, rgba(117,57,145,0.8) 100%), url('https://images.unsplash.com/photo-1516542076529-1ea3854896f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80') center/cover; padding: 3rem 2rem; border: none; text-align: center; border-radius: var(--radius-lg);">
                    <h2 style="color: white; font-size: 2.2rem; margin-bottom: 1rem; text-shadow: 0 2px 10px rgba(0,0,0,0.3);">Advance Your EMS Career</h2>
                    <p style="color: rgba(255,255,255,0.9); font-size: 1.1rem; max-width: 600px; margin: 0 auto 1.5rem auto;">Nationally registered continuing education courses. Enroll today and learn at your own pace.</p>
                    <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                        <input type="text" placeholder="Search courses..." style="padding: 12px 20px; border-radius: 25px; border: none; width: 300px; outline: none; box-shadow: var(--shadow-sm);">
                        <button class="btn btn-accent" style="border-radius: 25px; padding: 12px 25px;">Search</button>
                    </div>
                </div>

                <!-- Course Grid -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                    <h3>Featured Programs</h3>
                    <div style="display: flex; gap: 10px;">
                        <span class="status-badge status-active" style="cursor: pointer;">All</span>
                        <span class="status-badge" style="background: rgba(0,0,0,0.05); color: var(--gray-text); cursor: pointer;">Trauma</span>
                        <span class="status-badge" style="background: rgba(0,0,0,0.05); color: var(--gray-text); cursor: pointer;">Medical</span>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
                    
                    <!-- Product 1 -->
                    <div class="glass-card" style="padding: 0; overflow: hidden; display: flex; flex-direction: column;">
                        <div style="height: 180px; background: url('https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80') center/cover;"></div>
                        <div style="padding: 1.5rem; display: flex; flex-direction: column; flex: 1;">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px;">
                                <h4 class="text-dark" style="font-size: 1.1rem;">12-Lead ECG Interpretation Mastery</h4>
                            </div>
                            <p style="font-size: 0.85rem; margin-bottom: 15px; flex: 1;">Comprehensive guide to identifying STEMIs, bundle branch blocks, and tricky arrhythmias in the field.</p>
                            
                            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px; font-size: 0.8rem; color: var(--gray-text);">
                                <span><i class="fa-solid fa-clock"></i> 4 Hours</span>
                                <span><i class="fa-solid fa-star text-accent"></i> 4.9 (120)</span>
                            </div>

                            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--glass-border); padding-top: 15px;">
                                <div style="font-size: 1.3rem; font-weight: 700; color: var(--dark-navy);">$89.00</div>
                                <button class="btn btn-secondary" onclick="alert('Adding to WooCommerce cart simulator...')"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    <!-- Product 2 -->
                    <div class="glass-card" style="padding: 0; overflow: hidden; display: flex; flex-direction: column;">
                        <div style="height: 180px; background: url('https://images.unsplash.com/photo-1542884748-2b87b36c6b90?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80') center/cover;"></div>
                        <div style="padding: 1.5rem; display: flex; flex-direction: column; flex: 1;">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px;">
                                <h4 class="text-dark" style="font-size: 1.1rem;">Prehospital Trauma Life Support (PHTLS)</h4>
                            </div>
                            <p style="font-size: 0.85rem; margin-bottom: 15px; flex: 1;">NAEMT approved blended learning program. Covers kinematic theory and rapid extrication.</p>
                            
                            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px; font-size: 0.8rem; color: var(--gray-text);">
                                <span><i class="fa-solid fa-clock"></i> 16 Hours</span>
                                <span><i class="fa-solid fa-star text-accent"></i> 4.8 (85)</span>
                            </div>

                            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--glass-border); padding-top: 15px;">
                                <div style="font-size: 1.3rem; font-weight: 700; color: var(--dark-navy);">$249.00</div>
                                <button class="btn btn-secondary"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        `;
        viewContainer.innerHTML = html;
    }

    function renderLibrary() {
        const chapters = [
            "Chapter_01_Introduction_to_EMS_Systems",
            "Chapter_02_Legal_and_Ethical_Principles",
            "Chapter_03_Wellness_and_Safety",
            "Chapter_04_Medical_Terminology_and_Anatomy",
            "Chapter_05_Pathophysiology",
            "Chapter_06_Lifting_and_Moving_Patients",
            "Chapter_07_Effective_Communication",
            "Chapter_08_Documentation",
            "Chapter_09_Airway_Management",
            "Chapter_10_Oxygen_Therapy",
            "Chapter_11_Resuscitation",
            "Chapter_12_Medical_History_and_Vitals",
            "Chapter_13_Patient_Assessment",
            "Chapter_14_Cardiac_Emergencies",
            "Chapter_15_Respiratory_Emergencies",
            "Chapter_16_Medical_Emergencies",
            "Chapter_17_Environmental_Emergencies",
            "Chapter_18_Soft_Tissue_Injuries",
            "Chapter_19_Shock",
            "Chapter_20_Muscle_and_Bone_Injuries",
            "Chapter_21_Head_and_Spine_Injuries",
            "Chapter_22_Chest_and_Abdominal_Emergencies",
            "Chapter_23_Pregnancy_and_Childbirth",
            "Chapter_24_Infants_and_Children",
            "Chapter_25_Geriatric_Patient",
            "Chapter_26_EMS_Operations",
            "Chapter_27_MCI_ICS_and_Triage"
        ];

        const html = `
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                <!-- Hero Banner -->
                <div class="glass-card" style="background: linear-gradient(135deg, rgba(3,33,71,0.85) 0%, rgba(32,157,215,0.85) 100%), url('https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80') center/cover; padding: 3rem 2rem; border: none; text-align: center; border-radius: var(--radius-lg);">
                    <h2 style="color: white; font-size: 2.2rem; margin-bottom: 1rem; text-shadow: 0 2px 10px rgba(0,0,0,0.3);">EMS Textbook Library</h2>
                    <p style="color: rgba(255,255,255,0.9); font-size: 1.1rem; max-width: 600px; margin: 0 auto;">Access all your required reading materials and reference PDF documents offline.</p>
                </div>

                <!-- PDF Grid -->
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem;">
                    ${chapters.map((ch, index) => `
                    <div class="glass-card" style="display: flex; gap: 15px; align-items: center; transition: transform 0.2s; cursor: pointer;" onclick="window.open('file:///Users/mercgen/Downloads/ChaptersEMS/chapters/${ch}.pdf', '_blank')" onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='var(--shadow-lg)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='var(--shadow-md)'">
                        <div style="background: rgba(32,157,215,0.1); width: 55px; height: 55px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--primary-blue); font-size: 1.8rem; flex-shrink: 0;">
                            <i class="fa-regular fa-file-pdf"></i>
                        </div>
                        <div style="flex: 1; min-width: 0;">
                            <h4 class="text-dark" style="font-size: 1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 3px;" title="Chapter ${index + 1}: ${ch.split('_').slice(2).join(' ')}">Chapter ${index + 1}</h4>
                            <p style="font-size: 0.85rem; color: var(--gray-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${ch.split('_').slice(2).join(' ')}</p>
                        </div>
                        <div style="background: var(--bg-light); width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <i class="fa-solid fa-download text-primary" style="font-size: 0.9rem;"></i>
                        </div>
                    </div>
                    `).join('')}
                </div>
            </div>
        `;
        viewContainer.innerHTML = html;
    }
});
