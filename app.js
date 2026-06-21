// Work Permit Application State & Logic - PT. SAMUDERA ATLANTIS INTERNATIONAL (F-SAI-HSE-30.01)
const STATE_KEYS = {
    PERMITS: 'ptw_permits',
    SESSION: 'ptw_session_user'
};

const ROLES = {
    CONTRACTOR: 'Contractor',
    HSE: 'HSE Safety Inspector',
    MANAGER: 'Area Manager'
};

const PERMIT_STATUS = {
    DRAFT: 'DRAFT',
    PENDING_HSE: 'PENDING HSE',
    PENDING_MGR: 'PENDING MGR',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    CLOSED: 'CLOSED'
};

// Projects list (F-SAI-HSE-30.01)
const PROJECTS = [
    { id: 'Project Alpha', name: 'Project Alpha (Kilang Area 1)', defaultLocation: 'Kawasan Kilang Area 1', projectNo: 'PRJ-SAI-04A' },
    { id: 'Project Beta', name: 'Project Beta (Kilang Area 3 - Boiler Room)', defaultLocation: 'Kawasan Kilang Area 3 - Boiler Room', projectNo: 'PRJ-SAI-04B' },
    { id: 'Project Gamma', name: 'Project Gamma (Gedung Administrasi Utama)', defaultLocation: 'Gedung Administrasi Utama', projectNo: 'PRJ-SAI-11A' }
];

// Mapping of Risks (F-SAI-HSE-30.01)
const RISKS_COL1 = [
    { id: 'r_oxygen', text: 'Sesak nafas karena kurang oksigen' },
    { id: 'r_back_pain', text: 'Punggung nyeri / terkilir' },
    { id: 'r_chemical', text: 'Terpapar bahan kimia' },
    { id: 'r_congested', text: 'Daerah padat / terbatas' },
    { id: 'r_falling_obj', text: 'Benda jatuh' },
    { id: 'r_drowning', text: 'Tenggelam' },
    { id: 'r_entanglement', text: 'Terjerat / Terbelit' },
    { id: 'r_env_incident', text: 'Insiden Terkait Lingkungan' },
    { id: 'r_equip_failure', text: 'Kegagalan Peralatan' },
    { id: 'r_dust_gas', text: 'Terpapar debu / Uap / Asap / Gas' },
    { id: 'r_falling_person', text: 'Potensi Bahaya Terjatuh' },
    { id: 'r_fire_explosion', text: 'Kebakaran / Ledakan / Sumber Api' },
    { id: 'r_noise', text: 'Kebisingan' },
    { id: 'r_wrong_tools', text: 'Pemilihan Peralatan yang Salah' },
    { id: 'r_comm_lack', text: 'Kurangnya Komunikasi' },
    { id: 'r_light_lack', text: 'Kurangnya Penerangan' },
    { id: 'r_vent_lack', text: 'Kurangnya ventilasi' },
    { id: 'r_weather', text: 'Kondisi Cuaca Buruk' },
    { id: 'r_training_lack', text: 'Kurangnya informasi / Instruksi' },
    { id: 'r_tools_lack', text: 'Kurangnya Perkakas & Peralatan' },
    { id: 'r_new_person', text: 'Personil Baru / Belum Berpengalaman' },
    { id: 'r_pinch_point', text: 'Terjepit / Titik Jepit' },
    { id: 'r_injury', text: 'Cedera Anggota Tubuh' }
];

const RISKS_COL2 = [
    { id: 'r_energy_release', text: 'Potensi Energi / Tekanan Terlepas' },
    { id: 'r_wrong_operation', text: 'Pengoperasian Peralatan yang salah' },
    { id: 'r_rigging_wrong', text: 'Praktek Rigging yang salah' },
    { id: 'r_pressure', text: 'Tekanan' },
    { id: 'r_radiation', text: 'Terpapar Radiasi' },
    { id: 'r_blind_spot', text: 'Resiko Benturan/Titik buta' },
    { id: 'r_rotating_machine', text: 'Mesin-mesin berputar' },
    { id: 'r_sharp_object', text: 'Benda Tajam/Tertusuk' },
    { id: 'r_electrocution', text: 'Tersetrum/bahaya listrik' },
    { id: 'r_slip_trip', text: 'Tergelincir/Tersandung' },
    { id: 'r_spill_leak', text: 'Tumpahan/Kebocoran' },
    { id: 'r_vibration', text: 'Getaran' },
    { id: 'r_collision', text: 'Menabrak material/Struktur' },
    { id: 'r_other_risk', text: 'Lain-lain' }
];

// Mapping of Controls (F-SAI-HSE-30.01)
const CONTROLS_COL1 = [
    { id: 'c_access_exit', text: 'Jalan Masuk / Keluar yang memadai' },
    { id: 'c_comm_ok', text: 'Komunikasi yang memadai' },
    { id: 'c_warning_signs', text: 'Tanda peringatan yang sesuai' },
    { id: 'c_supervision', text: 'Pengawasan yang memadai' },
    { id: 'c_ventilation', text: 'Ventilasi yang cukup' },
    { id: 'c_extra_man', text: 'Bantuan (Tambahan Orang)' },
    { id: 'c_ear_protection', text: 'Pelindung Pendengaran' },
    { id: 'c_loto', text: 'Isolasi Energi (LOTO)' },
    { id: 'c_eye_face', text: 'Pelindung mata / muka' },
    { id: 'c_eyewash_shower', text: 'Eye Wash / Shower Station' },
    { id: 'c_fire_watcher', text: 'Petugas Penjaga / APAR / Selimut' },
    { id: 'c_gas_monitor', text: 'Deteksi / Monitor Gas' },
    { id: 'c_gloves', text: 'Sarung Tangan yang sesuai' },
    { id: 'c_hand_position', text: 'Penempatan tangan yang aman' },
    { id: 'c_housekeeping', text: 'Kebersihan tempat kerja' },
    { id: 'c_mechanical_tools', text: 'Penggunaan alat bantu mekanik' },
    { id: 'c_guide_rope', text: 'Pengendalian tali pandu' },
    { id: 'c_rubber_mat', text: 'Keset karet / grab hook' }
];

const CONTROLS_COL2 = [
    { id: 'c_inspect_before', text: 'Inspeksi sebelum & sesudah kerja' },
    { id: 'c_proper_storage', text: 'Penyimpanan alat & material benar' },
    { id: 'c_tripod_rescue', text: 'Winch penyelamat/Tripod rescue' },
    { id: 'c_dust_mask', text: 'Masker pelindung debu/uap/asap' },
    { id: 'c_spill_contain', text: 'Tempat penampungan tumpahan' },
    { id: 'c_shelter', text: 'Penutup Tempat kerja (shelter, dsb)' },
    { id: 'c_waste_handle', text: 'Alat penanganan limbah' },
    { id: 'c_competent_person', text: 'Personil berkompeten' },
    { id: 'c_scaffolding', text: 'Penggunaan perancah yang sesuai' },
    { id: 'c_whip_check', text: 'Whip check/safety pin' },
    { id: 'c_fall_preventer', text: 'Pencegah jatuh (handrail, dsb)' },
    { id: 'c_rigging_tools', text: 'Alat rigging yang tepat' },
    { id: 'c_awareness', text: 'Waspada kegiatan benar/tepat' },
    { id: 'c_lifejacket', text: 'Baju pelampung penyelamat' },
    { id: 'c_simops', text: 'SIMOPS dikomunikasikan' },
    { id: 'c_signalman', text: 'Signalman / Flagman' },
    { id: 'c_calibrated', text: 'Alat Tersertifikasi / kalibrasi' },
    { id: 'c_other_control', text: 'Lain-lain / APD Khusus' }
];

// Mock database matching F-SAI layouts
const MOCK_PERMITS = [
    {
        id: "PTW-2026-001",
        projectNo: "PRJ-SAI-04B",
        department: "Maintenance & Engineering",
        title: "Pemasangan Jalur Pipa Uap Baru",
        contractor: "PT. Global Mandiri Teknik",
        location: "Kawasan Kilang Area 3 - Boiler Room",
        applicant: "Budi Santoso",
        startDate: "2026-06-15T08:00",
        endDate: "2026-06-18T17:00",
        workTypes: ["hot-work", "confined-space"],
        checkedRisks: ["r_oxygen", "r_chemical", "r_dust_gas", "r_fire_explosion", "r_pinch_point"],
        checkedControls: ["c_access_exit", "c_comm_ok", "c_supervision", "c_ventilation", "c_gas_monitor", "c_gloves", "c_inspect_before"],
        description: "Melakukan pengelasan dan penyambungan pipa uap tekanan tinggi berdiameter 4 inch. Pekerjaan melibatkan memasuki area terbatas di dekat tangki penampung air boiler.",
        status: PERMIT_STATUS.APPROVED,
        history: [
            { role: ROLES.CONTRACTOR, action: "Dibuat", time: "2026-06-14T09:00", note: "Pengajuan awal untuk pekerjaan boiler area 3" },
            { role: ROLES.HSE, action: "Disetujui Inspeksi", time: "2026-06-14T11:30", note: "Pengecekan gas menunjukkan kadar oksigen 20.9% dan LEL 0%. APD lengkap." },
            { role: ROLES.MANAGER, action: "Disetujui Final", time: "2026-06-14T14:15", note: "Disetujui. Pastikan safety officer terus mendampingi selama pekerjaan." }
        ],
        signatures: {
            contractor: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='50'><path d='M10,25 Q30,10 50,25 T90,25' stroke='blue' stroke-width='2' fill='none'/></svg>",
            hse: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='50'><path d='M10,15 L30,40 L60,10 L90,30' stroke='green' stroke-width='2' fill='none'/></svg>",
            manager: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='50'><path d='M10,30 C30,10 40,45 90,20' stroke='black' stroke-width='2' fill='none'/></svg>",
            hseName: "Fahmi Hidayat",
            mgrName: "Ir. Hermawan"
        },
        revalidations: {}
    },
    {
        id: "PTW-2026-002",
        projectNo: "PRJ-SAI-11A",
        department: "Kelistrikan & Instrumentasi",
        title: "Perbaikan Kabel Panel Listrik Utama",
        contractor: "CV. Sinar Kelistrikan",
        location: "Gedung Administrasi - Ruang Server",
        applicant: "Agus Wijaya",
        startDate: "2026-06-14T10:00",
        endDate: "2026-06-14T18:00",
        workTypes: ["electrical-work"],
        checkedRisks: ["r_electrocution", "r_sharp_object"],
        checkedControls: ["c_warning_signs", "c_loto", "c_inspect_before", "c_competent_person"],
        description: "Mengganti kabel sirkuit pemutus daya server utama yang mengalami kegagalan insulasi dan pemanasan berlebih.",
        status: PERMIT_STATUS.PENDING_MGR,
        history: [
            { role: ROLES.CONTRACTOR, action: "Dibuat", time: "2026-06-13T16:00", note: "Penggantian kabel aus" },
            { role: ROLES.HSE, action: "Disetujui Inspeksi", time: "2026-06-14T08:30", note: "LOTO sudah terpasang di sakelar utama. Siap disetujui manager." }
        ],
        signatures: {
            contractor: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='50'><path d='M20,40 Q40,20 60,30 T80,10' stroke='blue' stroke-width='2' fill='none'/></svg>",
            hse: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='50'><path d='M10,20 L30,40 L90,15' stroke='green' stroke-width='2' fill='none'/></svg>",
            hseName: "Fahmi Hidayat"
        },
        revalidations: {}
    }
];

class PermitApp {
    constructor() {
        this.permits = [];
        this.currentUser = null;
        this.activeView = 'dashboard';
        this.draftPermit = this.getEmptyPermitTemplate();
        this.currentWizardStep = 1;
        this.selectedPermitId = null;
        this.selectedWorkTypes = new Set();
        
        this.init();
    }

    init() {
        // Load users database or seed
        this.initUsers();

        // Load permits from localStorage
        const storedPermits = localStorage.getItem(STATE_KEYS.PERMITS);
        if (storedPermits) {
            this.permits = JSON.parse(storedPermits);
            // Ensure project is populated for old records
            this.permits.forEach(p => {
                if (!p.project) {
                    if (p.projectNo === 'PRJ-SAI-04A') p.project = 'Project Alpha';
                    else if (p.projectNo === 'PRJ-SAI-04B') p.project = 'Project Beta';
                    else if (p.projectNo === 'PRJ-SAI-11A') p.project = 'Project Gamma';
                    else p.project = 'Project Beta'; // fallback
                }
            });
        } else {
            this.permits = JSON.parse(JSON.stringify(MOCK_PERMITS));
            this.permits[0].project = 'Project Beta';
            this.permits[1].project = 'Project Gamma';
            localStorage.setItem(STATE_KEYS.PERMITS, JSON.stringify(this.permits));
        }

        // Bind DOM Events
        this.bindEvents();

        // Check active session
        const storedSession = localStorage.getItem(STATE_KEYS.SESSION);
        if (storedSession) {
            this.currentUser = JSON.parse(storedSession);
            if (!this.currentUser.project) {
                const user = this.users[this.currentUser.username];
                this.currentUser.project = user ? (user.project || 'Project Beta') : 'Project Beta';
                localStorage.setItem(STATE_KEYS.SESSION, JSON.stringify(this.currentUser));
            }
            this.showMainLayout();
        } else {
            this.showLoginView();
        }
    }

    getEmptyPermitTemplate() {
        return {
            id: '',
            projectNo: '',
            department: '',
            title: '',
            contractor: '',
            location: '',
            applicant: '',
            startDate: '',
            endDate: '',
            workTypes: [],
            checkedRisks: [],
            checkedControls: [],
            description: '',
            status: PERMIT_STATUS.DRAFT,
            history: [],
            signatures: {},
            gasTest: null,
            revalidations: {}
        };
    }

    showLoginView() {
        document.getElementById('loginView').style.display = 'flex';
        document.getElementById('appMainLayout').style.display = 'none';
        this.activeView = 'login';
    }

    showMainLayout() {
        document.getElementById('loginView').style.display = 'none';
        document.getElementById('appMainLayout').style.display = 'block';
        
        // Update header user profiles
        document.getElementById('headerUsername').textContent = this.currentUser.name;
        document.getElementById('headerUserRole').textContent = this.currentUser.role;
        document.getElementById('headerUserProject').textContent = this.currentUser.project || 'Project Beta';
        
        this.navigateTo('dashboard');
    }

    bindEvents() {
        // Login Submit
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Quick-Fill Developer Shortcuts
        document.querySelectorAll('.quick-fill-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const username = e.currentTarget.dataset.user;
                const password = e.currentTarget.dataset.pass;
                
                document.getElementById('loginUser').value = username;
                document.getElementById('loginPass').value = password;
                
                this.handleLogin();
            });
        });

        // Logout Event
        const logoutBtn = document.getElementById('btnLogout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }

        // Global search & filters on Dashboard
        document.addEventListener('input', (e) => {
            if (e.target.id === 'searchBar') {
                this.handleFilterChange();
            }
        });

        document.addEventListener('change', (e) => {
            if (e.target.id === 'statusFilter' || e.target.id === 'workTypeFilter') {
                this.handleFilterChange();
            }
        });

        // Navigation
        document.addEventListener('click', (e) => {
            const navBtn = e.target.closest('[data-nav]');
            if (navBtn) {
                e.preventDefault();
                const view = navBtn.dataset.nav;
                this.navigateTo(view);
            }
        });

        // Delegate interactions
        document.addEventListener('click', (e) => {
            const target = e.target;
            
            // Action: View Permit Detail
            const viewDetailBtn = target.closest('.btn-view-detail');
            if (viewDetailBtn) {
                const permitId = viewDetailBtn.dataset.id;
                this.viewPermitDetails(permitId);
                return;
            }

            // Action: Toggle Hazard / Work Type card in Wizard
            const selectionCard = target.closest('.selection-card');
            if (selectionCard && this.activeView === 'create-permit') {
                const type = selectionCard.dataset.type;
                if (this.selectedWorkTypes.has(type)) {
                    this.selectedWorkTypes.delete(type);
                    selectionCard.classList.remove('selected');
                } else {
                    this.selectedWorkTypes.add(type);
                    selectionCard.classList.add('selected');
                }
                this.updateDynamicFieldsInWizard();
                return;
            }

            // Action: Toggle custom Checklist item
            const checklistItem = target.closest('.checklist-item');
            if (checklistItem) {
                checklistItem.classList.toggle('checked');
                return;
            }

            // Action: Clear signature pads
            const clearSigBtn = target.closest('.btn-clear-sig');
            if (clearSigBtn) {
                const canvasId = clearSigBtn.dataset.canvas;
                this.clearSignatureCanvas(canvasId);
                return;
            }

            // Action: Print Permit
            const printBtn = target.closest('.btn-print-permit');
            if (printBtn) {
                window.print();
                return;
            }

            // Action: Approve or Reject triggers
            const actionBtn = target.closest('[data-permit-action]');
            if (actionBtn) {
                const action = actionBtn.dataset.permitAction;
                const permitId = actionBtn.dataset.id;
                this.handleWorkflowAction(permitId, action);
                return;
            }

            // Action: Click Revalidation grid cell
            const revalBtn = target.closest('.btn-reval-trigger');
            if (revalBtn) {
                const day = revalBtn.dataset.day;
                const roleType = revalBtn.dataset.roleType; // 'supv' or 'hse'
                const permitId = revalBtn.dataset.id;
                this.handleRevalidationClick(permitId, day, roleType);
                return;
            }
            
            // Reset Database button
            const resetDbBtn = target.closest('#btnResetDB');
            if (resetDbBtn) {
                if(confirm("Apakah Anda yakin ingin menyetel ulang database ke kondisi awal?")) {
                    localStorage.removeItem(STATE_KEYS.PERMITS);
                    this.permits = JSON.parse(JSON.stringify(MOCK_PERMITS));
                    this.permits[0].project = 'Project Beta';
                    this.permits[1].project = 'Project Gamma';
                    localStorage.setItem(STATE_KEYS.PERMITS, JSON.stringify(this.permits));
                    this.showToast("Database berhasil di-reset.", "success");
                    this.navigateTo('dashboard');
                }
            }

            // Action: Delete custom user
            const deleteUserBtn = target.closest('.btn-delete-user');
            if (deleteUserBtn) {
                const username = deleteUserBtn.dataset.username;
                if (confirm(`Apakah Anda yakin ingin menghapus akun "${username}"?`)) {
                    delete this.users[username];
                    localStorage.setItem('ptw_users_db', JSON.stringify(this.users));
                    this.showToast(`Akun "${username}" berhasil dihapus.`, "info");
                    this.renderUserListTable();
                }
                return;
            }
        });
    }

    handleLogin() {
        const userField = document.getElementById('loginUser').value.trim().toLowerCase();
        const passField = document.getElementById('loginPass').value;
        const loginCard = document.querySelector('.login-card');

        const user = this.users[userField];
        if (user && user.pass === passField) {
            this.currentUser = {
                username: user.username,
                name: user.name,
                role: user.role,
                project: user.project || 'Project Beta'
            };
            localStorage.setItem(STATE_KEYS.SESSION, JSON.stringify(this.currentUser));
            
            this.showToast(`Selamat datang, ${user.name}!`, "success");
            this.showMainLayout();
            
            document.getElementById('loginUser').value = '';
            document.getElementById('loginPass').value = '';
        } else {
            if (loginCard) {
                loginCard.classList.add('shake-animation');
                setTimeout(() => {
                    loginCard.classList.remove('shake-animation');
                }, 500);
            }
            this.showToast("Username atau password salah.", "warning");
        }
    }

    handleLogout() {
        localStorage.removeItem(STATE_KEYS.SESSION);
        this.currentUser = null;
        this.showToast("Berhasil keluar dari sesi.", "info");
        this.showLoginView();
    }

    navigateTo(view) {
        if (view === 'create-permit' && this.currentUser.role !== ROLES.CONTRACTOR) {
            this.showToast("Akses ditolak: Hanya Kontraktor yang dapat mengajukan.", "warning");
            return;
        }

        this.activeView = view;
        this.renderView();
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = '';
        if (type === 'success') {
            icon = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>`;
        } else if (type === 'info') {
            icon = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
        } else if (type === 'warning') {
            icon = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`;
        }

        toast.innerHTML = `${icon} <span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s reverse forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    renderView() {
        const main = document.getElementById('mainContent');
        if (!main) return;

        if (this.activeView === 'dashboard') {
            this.renderDashboard(main);
        } else if (this.activeView === 'create-permit') {
            this.renderCreatePermit(main);
        } else if (this.activeView === 'permit-detail') {
            this.renderPermitDetail(main);
        } else if (this.activeView === 'analytics') {
            this.renderAnalytics(main);
        } else if (this.activeView === 'user-management') {
            this.renderUserManagement(main);
        }
    }

    // Dashboard view
    renderDashboard(container) {
        const activeCount = this.permits.filter(p => p.status === PERMIT_STATUS.APPROVED).length;
        const pendingCount = this.permits.filter(p => p.status === PERMIT_STATUS.PENDING_HSE || p.status === PERMIT_STATUS.PENDING_MGR).length;
        const rejectedCount = this.permits.filter(p => p.status === PERMIT_STATUS.REJECTED).length;
        const closedCount = this.permits.filter(p => p.status === PERMIT_STATUS.CLOSED).length;

        container.innerHTML = `
            <div class="view-container">
                <div class="metrics-grid">
                    <div class="card metric-card active-permits">
                        <div class="metric-icon-wrap">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        </div>
                        <div class="metric-info">
                            <h4>Izin Aktif (Approved)</h4>
                            <div class="value">${activeCount}</div>
                        </div>
                    </div>
                    <div class="card metric-card pending-permits">
                        <div class="metric-icon-wrap">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        </div>
                        <div class="metric-info">
                            <h4>Menunggu Review</h4>
                            <div class="value">${pendingCount}</div>
                        </div>
                    </div>
                    <div class="card metric-card rejected-permits">
                        <div class="metric-icon-wrap">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                        </div>
                        <div class="metric-info">
                            <h4>Ditolak</h4>
                            <div class="value">${rejectedCount}</div>
                        </div>
                    </div>
                    <div class="card metric-card expired-permits">
                        <div class="metric-icon-wrap">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                        </div>
                        <div class="metric-info">
                            <h4>Selesai/Tutup</h4>
                            <div class="value">${closedCount}</div>
                        </div>
                    </div>
                </div>

                <div class="dashboard-actions">
                    <div class="filter-bar">
                        <div class="search-input-wrapper">
                            <svg fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                            <input type="text" id="searchBar" class="search-input" placeholder="Cari nomor izin, kontraktor, lokasi...">
                        </div>
                        
                        <select id="statusFilter" class="filter-select">
                            <option value="ALL">Semua Status</option>
                            <option value="${PERMIT_STATUS.PENDING_HSE}">Menunggu HSE</option>
                            <option value="${PERMIT_STATUS.PENDING_MGR}">Menunggu Manager</option>
                            <option value="${PERMIT_STATUS.APPROVED}">Aktif / Disetujui</option>
                            <option value="${PERMIT_STATUS.REJECTED}">Ditolak</option>
                            <option value="${PERMIT_STATUS.CLOSED}">Selesai / Ditutup</option>
                        </select>
                        
                        <select id="workTypeFilter" class="filter-select">
                            <option value="ALL">Semua Jenis Pekerjaan</option>
                            <option value="hot-work">Pekerjaan Panas (Hot Work)</option>
                            <option value="confined-space">Ruang Terbatas</option>
                            <option value="electrical-work">Pekerjaan Kelistrikan</option>
                            <option value="height-work">Bekerja di Ketinggian</option>
                        </select>
                    </div>

                    <div class="floating-actions">
                        ${this.currentUser.role === ROLES.CONTRACTOR ? `
                            <button class="btn btn-primary" data-nav="create-permit">
                                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
                                Ajukan Izin Baru
                            </button>
                        ` : ''}
                        <button class="btn btn-secondary" id="btnResetDB">Reset DB</button>
                    </div>
                </div>

                <div class="card" style="padding: 0;">
                    <div class="table-responsive">
                        <table class="permit-table" id="permitTable">
                            <thead>
                                <tr>
                                    <th>No. Izin</th>
                                    <th>Nama Pekerjaan</th>
                                    <th>Kontraktor</th>
                                    <th>Lokasi</th>
                                    <th>Tanggal Mulai</th>
                                    <th>Status</th>
                                    <th style="text-align: right;">Aksi</th>
                                </tr>
                            </thead>
                            <tbody></tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        
        this.handleFilterChange();
    }

    handleFilterChange() {
        const tbody = document.querySelector('#permitTable tbody');
        if (!tbody) return;

        const searchQuery = document.getElementById('searchBar')?.value.toLowerCase() || '';
        const statusFilter = document.getElementById('statusFilter')?.value || 'ALL';
        const workTypeFilter = document.getElementById('workTypeFilter')?.value || 'ALL';

            let isAuthorized = p.project === this.currentUser.project;

            return matchesSearch && matchesStatus && matchesType && isAuthorized;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 3rem;">Tidak ada pengajuan izin kerja.</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(p => {
            let badgeClass = 'badge-draft';
            if (p.status === PERMIT_STATUS.APPROVED) badgeClass = 'badge-approved';
            else if (p.status === PERMIT_STATUS.PENDING_HSE) badgeClass = 'badge-pending-hse';
            else if (p.status === PERMIT_STATUS.PENDING_MGR) badgeClass = 'badge-pending-mgr';
            else if (p.status === PERMIT_STATUS.REJECTED) badgeClass = 'badge-rejected';
            else if (p.status === PERMIT_STATUS.CLOSED) badgeClass = 'badge-closed';

            const formattedDate = new Date(p.startDate).toLocaleDateString('id-ID', {
                day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
            });

            return `
                <tr>
                    <td style="font-weight: 700; color: var(--primary);">${p.id}</td>
                    <td style="font-weight: 600; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                        ${p.title}
                        <br>
                        <span class="project-badge-inline" style="font-size: 0.65rem; color: var(--accent); font-weight: 700; text-transform: uppercase;">${p.project || 'Project Beta'}</span>
                    </td>
                    <td style="color: var(--text-primary); font-size: 0.85rem;">${p.contractor}</td>
                    <td style="color: var(--text-secondary); font-size: 0.85rem; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${p.location}</td>
                    <td style="color: var(--text-secondary); font-size: 0.85rem;">${formattedDate}</td>
                    <td>
                        <span class="badge ${badgeClass}"><span class="badge-dot"></span>${p.status}</span>
                    </td>
                    <td style="text-align: right;">
                        <button class="btn btn-secondary btn-icon-only btn-view-detail" data-id="${p.id}" title="Tinjau Detail F-SAI">
                            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    renderCreatePermit(container) {
        this.draftPermit = this.getEmptyPermitTemplate();
        this.currentWizardStep = 1;
        this.selectedWorkTypes.clear();

        const currentProj = PROJECTS.find(p => p.id === this.currentUser.project) || PROJECTS[1];

        container.innerHTML = `
            <div class="view-container">
                <div class="card">
                    <div class="wizard-header">
                        <h2>Pengajuan Surat Izin Kerja Aman (SIKA)</h2>
                        <button class="btn btn-secondary btn-icon-only" data-nav="dashboard" title="Kembali">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                        </button>
                    </div>

                    <div class="wizard-steps">
                        <div class="wizard-progress-bar" id="wizardProgressBar"></div>
                        <div class="step-node active" id="stepNode1"><div class="step-circle">1</div><div class="step-label">Umum</div></div>
                        <div class="step-node" id="stepNode2"><div class="step-circle">2</div><div class="step-label">Klasifikasi</div></div>
                        <div class="step-node" id="stepNode3"><div class="step-circle">3</div><div class="step-label">Risiko & Kontrol</div></div>
                        <div class="step-node" id="stepNode4"><div class="step-circle">4</div><div class="step-label">Pernyataan</div></div>
                    </div>

                    <form id="wizardForm" onsubmit="return false;">
                        <!-- STEP 1: General Info -->
                        <div class="wizard-step-content active" id="wizardStep1">
                            <div class="form-grid">
                                <div class="form-group col-span-2">
                                    <label for="pTitle">Judul Pekerjaan / Deskripsi Singkat</label>
                                    <input type="text" id="pTitle" class="form-control" required placeholder="Contoh: Pengelasan pipa uap boiler barat">
                                </div>
                                <div class="form-group">
                                    <label for="pProject">Proyek Kerja (Project)</label>
                                    <input type="text" id="pProject" class="form-control" value="${currentProj.name}" readonly style="opacity:0.75; background: rgba(255,255,255,0.02);">
                                </div>
                                <div class="form-group">
                                    <label for="pProjectNo">Project No.</label>
                                    <input type="text" id="pProjectNo" class="form-control" value="${currentProj.projectNo}" readonly style="opacity:0.75; background: rgba(255,255,255,0.02);">
                                </div>
                                <div class="form-group">
                                    <label for="pDepartment">Departemen (Department)</label>
                                    <input type="text" id="pDepartment" class="form-control" required placeholder="Contoh: Engineering / Maintenance">
                                </div>
                                <div class="form-group">
                                    <label for="pContractor">Perusahaan Kontraktor</label>
                                    <input type="text" id="pContractor" class="form-control" value="PT. Global Mandiri Teknik" required>
                                </div>
                                <div class="form-group">
                                    <label for="pApplicant">Penanggung Jawab Lapangan</label>
                                    <input type="text" id="pApplicant" class="form-control" value="${this.currentUser.name}" readonly style="opacity:0.75;">
                                </div>
                                <div class="form-group col-span-2">
                                    <label for="pLocation">Lokasi Pekerjaan Spesifik</label>
                                    <input type="text" id="pLocation" class="form-control" value="${currentProj.defaultLocation}" required placeholder="Contoh: Kawasan Kilang Area 3 - Boiler Room">
                                </div>
                                <div class="form-group">
                                    <label for="pStartDate">Tanggal & Jam Mulai Kerja</label>
                                    <input type="datetime-local" id="pStartDate" class="form-control" required>
                                </div>
                                <div class="form-group">
                                    <label for="pEndDate">Tanggal & Jam Selesai Kerja</label>
                                    <input type="datetime-local" id="pEndDate" class="form-control" required>
                                </div>
                            </div>
                        </div>

                        <!-- STEP 2: Work Classification -->
                        <div class="wizard-step-content" id="wizardStep2">
                            <h3 style="margin-bottom: 0.5rem;">Pilih Tipe Pekerjaan & Potensi Khusus</h3>
                            <div class="selection-grid">
                                <div class="selection-card" data-type="hot-work">
                                    <div class="selection-icon"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg></div>
                                    <h4>Pekerjaan Panas (Hot Work)</h4>
                                    <p>Mengelas, memotong api, gerinda, percikan api.</p>
                                </div>
                                <div class="selection-card" data-type="confined-space">
                                    <div class="selection-icon"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M9 3v18"/></svg></div>
                                    <h4>Ruang Terbatas (Confined Space)</h4>
                                    <p>Memasuki tangki, sumur, boiler, atau tangki tertutup.</p>
                                </div>
                                <div class="selection-card" data-type="electrical-work">
                                    <div class="selection-icon"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8"/></svg></div>
                                    <h4>Pekerjaan Kelistrikan</h4>
                                    <p>Pekerjaan sirkuit tegangan tinggi, LOTO switch.</p>
                                </div>
                                <div class="selection-card" data-type="height-work">
                                    <div class="selection-icon"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19V5"/></svg></div>
                                    <h4>Bekerja di Ketinggian (Working at Height)</h4>
                                    <p>Pekerjaan di atas ketinggian 1.8 meter, scaffolding.</p>
                                </div>
                            </div>
                        </div>

                        <!-- STEP 3: Risks & Controls Checklist (F-SAI-HSE-30.01) -->
                        <div class="wizard-step-content" id="wizardStep3">
                            <h3 style="margin-bottom: 0.5rem;">Analisis Risiko & Pengendalian K3 (F-SAI-HSE-30.01)</h3>
                            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">Ceklist berikut disesuaikan langsung dengan dokumen standar PT. Samudera Atlantis International.</p>
                            
                            <div class="form-grid">
                                <!-- Risks selection -->
                                <div class="form-group">
                                    <label style="color:#f97316;">POTENSI RISIKO (RISK)</label>
                                    <div class="checklist-container" style="max-height: 350px; overflow-y: auto; padding-right:0.5rem;">
                                        ${RISKS_COL1.map(r => `
                                            <div class="checklist-item" data-risk-id="${r.id}">
                                                <div class="checklist-checkbox-wrapper"><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg></div>
                                                <div class="checklist-details"><h5>${r.text}</h5></div>
                                            </div>
                                        `).join('')}
                                        ${RISKS_COL2.map(r => `
                                            <div class="checklist-item" data-risk-id="${r.id}">
                                                <div class="checklist-checkbox-wrapper"><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg></div>
                                                <div class="checklist-details"><h5>${r.text}</h5></div>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>

                                <!-- Controls selection -->
                                <div class="form-group">
                                    <label style="color:var(--accent);">TINDAKAN PENGENDALIAN (CONTROL)</label>
                                    <div class="checklist-container" style="max-height: 350px; overflow-y: auto; padding-right:0.5rem;">
                                        ${CONTROLS_COL1.map(c => `
                                            <div class="checklist-item" data-control-id="${c.id}">
                                                <div class="checklist-checkbox-wrapper"><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg></div>
                                                <div class="checklist-details"><h5>${c.text}</h5></div>
                                            </div>
                                        `).join('')}
                                        ${CONTROLS_COL2.map(c => `
                                            <div class="checklist-item" data-control-id="${c.id}">
                                                <div class="checklist-checkbox-wrapper"><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg></div>
                                                <div class="checklist-details"><h5>${c.text}</h5></div>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>
                            
                            <div id="dynamicWizardChecklist" style="margin-top: 1.5rem;"></div>
                        </div>

                        <!-- STEP 4: Statements & Drawings -->
                        <div class="wizard-step-content" id="wizardStep4">
                            <h3 style="margin-bottom: 0.5rem;">Detail Uraian Pekerjaan & Tanda Tangan</h3>
                            <div class="form-grid" style="margin-top: 1rem;">
                                <div class="form-group col-span-2">
                                    <label for="pDescription">Uraian Pekerjaan (Task Description)</label>
                                    <textarea id="pDescription" class="form-control" required placeholder="Jelaskan detail langkah-langkah kerja serta pengamanan peralatan..."></textarea>
                                </div>
                                <div class="form-group col-span-2">
                                    <label>Tanda Tangan Pengaju (Contractor)</label>
                                    <div class="signature-section">
                                        <div class="signature-pad-wrapper">
                                            <canvas id="contractorSigCanvas" class="signature-canvas"></canvas>
                                        </div>
                                        <div class="signature-controls">
                                            <p style="font-size: 0.8rem; color: var(--text-muted);">Gunakan mouse/touchpad untuk menandatangani.</p>
                                            <button type="button" class="btn btn-secondary btn-clear-sig" data-canvas="contractorSigCanvas">Hapus</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="wizard-footer">
                            <button type="button" class="btn btn-secondary" id="btnWizardPrev" style="visibility: hidden;">Kembali</button>
                            <button type="button" class="btn btn-primary" id="btnWizardNext">Lanjutkan</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        this.setupWizardNavigation();
        this.setupSignatureCanvas("contractorSigCanvas");
    }

    setupWizardNavigation() {
        const btnPrev = document.getElementById('btnWizardPrev');
        const btnNext = document.getElementById('btnWizardNext');
        
        btnPrev.addEventListener('click', () => {
            if (this.currentWizardStep > 1) {
                this.setWizardStep(this.currentWizardStep - 1);
            }
        });

        btnNext.addEventListener('click', () => {
            if (this.currentWizardStep < 4) {
                if (this.validateWizardStep(this.currentWizardStep)) {
                    this.setWizardStep(this.currentWizardStep + 1);
                }
            } else {
                this.submitWorkPermit();
            }
        });
    }

    validateWizardStep(step) {
        if (step === 1) {
            const title = document.getElementById('pTitle').value.trim();
            const projectNo = document.getElementById('pProjectNo').value.trim();
            const dept = document.getElementById('pDepartment').value.trim();
            const contractor = document.getElementById('pContractor').value.trim();
            const location = document.getElementById('pLocation').value.trim();
            const startDate = document.getElementById('pStartDate').value;
            const endDate = document.getElementById('pEndDate').value;

            if (!title || !projectNo || !dept || !contractor || !location || !startDate || !endDate) {
                this.showToast("Harap isi semua kolom informasi umum.", "warning");
                return false;
            }
        } else if (step === 2) {
            if (this.selectedWorkTypes.size === 0) {
                this.showToast("Pilih minimal satu tipe pekerjaan.", "warning");
                return false;
            }
        }
        return true;
    }

    setWizardStep(step) {
        document.querySelectorAll('.wizard-step-content').forEach((el, index) => {
            if (index + 1 === step) el.classList.add('active');
            else el.classList.remove('active');
        });

        for (let i = 1; i <= 4; i++) {
            const node = document.getElementById(`stepNode${i}`);
            if (i === step) {
                node.classList.add('active');
                node.classList.remove('completed');
            } else if (i < step) {
                node.classList.remove('active');
                node.classList.add('completed');
            } else {
                node.classList.remove('active');
                node.classList.remove('completed');
            }
        }

        const bar = document.getElementById('wizardProgressBar');
        bar.style.width = `${((step - 1) / 3) * 100}%`;

        const btnPrev = document.getElementById('btnWizardPrev');
        const btnNext = document.getElementById('btnWizardNext');
        
        btnPrev.style.visibility = step === 1 ? 'hidden' : 'visible';
        btnNext.textContent = step === 4 ? 'Kirim Pengajuan F-SAI' : 'Lanjutkan';

        this.currentWizardStep = step;

        if (step === 4) {
            setTimeout(() => {
                this.resizeSignatureCanvas("contractorSigCanvas");
            }, 50);
        }
    }

    updateDynamicFieldsInWizard() {
        const container = document.getElementById('dynamicWizardChecklist');
        if (!container) return;

        let content = '';
        if (this.selectedWorkTypes.has('hot-work') || this.selectedWorkTypes.has('confined-space')) {
            content += `
                <div class="gas-test-box">
                    <h4>🚧 Deteksi Kandungan Gas Atmosfer Wajib</h4>
                    <p style="font-size:0.75rem; color:var(--text-secondary);">Jenis pekerjaan yang Anda pilih memerlukan pengujian kandungan gas oleh petugas keselamatan (HSE Officer) sebelum SIKA dirilis.</p>
                </div>
            `;
        }
        container.innerHTML = content;
    }

    setupSignatureCanvas(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        let drawing = false;
        let lastX = 0;
        let lastY = 0;

        function resizeCanvas() {
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
        }

        setTimeout(resizeCanvas, 50);

        function getPos(e) {
            const rect = canvas.getBoundingClientRect();
            let clientX = e.clientX;
            let clientY = e.clientY;
            
            if (e.touches && e.touches.length > 0) {
                clientX = e.touches[0].clientX;
                clientY = e.touches[0].clientY;
            }
            return { x: clientX - rect.left, y: clientY - rect.top };
        }

        function startDrawing(e) {
            drawing = true;
            const pos = getPos(e);
            lastX = pos.x; lastY = pos.y;
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            e.preventDefault();
        }

        function draw(e) {
            if (!drawing) return;
            const pos = getPos(e);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            lastX = pos.x; lastY = pos.y;
            e.preventDefault();
        }

        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', () => drawing = false);
        canvas.addEventListener('mouseout', () => drawing = false);

        canvas.addEventListener('touchstart', startDrawing);
        canvas.addEventListener('touchmove', draw);
        canvas.addEventListener('touchend', () => drawing = false);
    }

    clearSignatureCanvas(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    submitWorkPermit() {
        const canvas = document.getElementById('contractorSigCanvas');
        
        const isCanvasBlank = (c) => {
            const blank = document.createElement('canvas');
            blank.width = c.width; blank.height = c.height;
            return c.toDataURL() === blank.toDataURL();
        };

        if (canvas && isCanvasBlank(canvas)) {
            this.showToast("Harap berikan tanda tangan kontraktor pengaju.", "warning");
            return;
        }

        // Compile Checked Risks
        const checkedRisks = [];
        document.querySelectorAll('[data-risk-id].checklist-item.checked').forEach(el => {
            checkedRisks.push(el.dataset.riskId);
        });

        // Compile Checked Controls
        const checkedControls = [];
        document.querySelectorAll('[data-control-id].checklist-item.checked').forEach(el => {
            checkedControls.push(el.dataset.controlId);
        });

        const newPermit = {
            id: `PTW-2026-${String(this.permits.length + 1).padStart(3, '0')}`,
            project: this.currentUser.project,
            projectNo: document.getElementById('pProjectNo').value,
            department: document.getElementById('pDepartment').value,
            title: document.getElementById('pTitle').value,
            contractor: document.getElementById('pContractor').value,
            applicant: this.currentUser.name,
            location: document.getElementById('pLocation').value,
            startDate: document.getElementById('pStartDate').value,
            endDate: document.getElementById('pEndDate').value,
            workTypes: Array.from(this.selectedWorkTypes),
            checkedRisks: checkedRisks,
            checkedControls: checkedControls,
            description: document.getElementById('pDescription').value,
            status: PERMIT_STATUS.PENDING_HSE,
            signatures: {
                contractor: canvas.toDataURL()
            },
            history: [
                {
                    role: ROLES.CONTRACTOR,
                    action: "Mengajukan Izin F-SAI",
                    time: new Date().toISOString(),
                    note: `Diajukan oleh Kontraktor: ${this.currentUser.name}`
                }
            ],
            gasTest: null,
            revalidations: {}
        };

        this.permits.unshift(newPermit);
        localStorage.setItem(STATE_KEYS.PERMITS, JSON.stringify(this.permits));

        this.showToast("Izin Kerja berhasil diajukan dengan format F-SAI!", "success");
        this.navigateTo('dashboard');
    }

    viewPermitDetails(id) {
        const permit = this.permits.find(p => p.id === id);
        if (!permit) return;
        if (permit.project !== this.currentUser.project) {
            this.showToast("Akses ditolak: Surat izin ini milik proyek lain.", "warning");
            return;
        }
        this.selectedPermitId = id;
        this.navigateTo('permit-detail');
    }

    // Render detailed report matching PT. Samudera Atlantis International (F-SAI-HSE-30.01)
    renderPermitDetail(container) {
        const permit = this.permits.find(p => p.id === this.selectedPermitId);
        if (!permit) {
            container.innerHTML = `<p>Error: Permit not found</p>`;
            return;
        }

        const startStr = new Date(permit.startDate).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
        const endStr = new Date(permit.endDate).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });

        // Helper checked boxes indicator
        const isCheckedRisk = (id) => permit.checkedRisks.includes(id) ? 'checked' : '';
        const isCheckedControl = (id) => permit.checkedControls.includes(id) ? 'checked' : '';

        // Classification indicators
        const isHotWork = permit.workTypes.includes('hot-work') ? 'checked' : '';
        const isColdWork = permit.workTypes.includes('cold-work') ? 'checked' : '';
        const isHeightWork = permit.workTypes.includes('height-work') ? 'checked' : '';
        const isConfined = permit.workTypes.includes('confined-space') ? 'checked' : '';
        const isLifting = permit.workTypes.includes('lifting') ? 'checked' : '';
        const isOther = permit.workTypes.includes('other') ? 'checked' : '';

        container.innerHTML = `
            <div class="view-container">
                <!-- Outer Printable Frame (F-SAI-HSE-30.01) -->
                <div class="fsai-permit-container card">
                    
                    <!-- 1. Header Table -->
                    <table class="fsai-table">
                        <tr>
                            <td class="fsai-header-logo-cell">
                                <div class="fsai-company-title">
                                    <!-- Stylized Atlantis Logo -->
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2.5" style="flex-shrink: 0;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                    <div>
                                        PT. SAMUDERA ATLANTIS INTERNATIONAL
                                    </div>
                                </div>
                                <div class="fsai-doc-code">F-SAI.HSE-30.01 Formulir Izin Kerja</div>
                            </td>
                            <td class="fsai-header-title-cell">
                                <h2 style="font-size:1.1rem; font-weight:800; text-transform:uppercase;">FORMULIR IZIN KERJA</h2>
                                <span style="font-size:0.75rem; font-weight:600; color:var(--text-secondary);">(Permit To Work Form)</span>
                            </td>
                            <td class="fsai-header-project-cell">
                                <strong>Project No:</strong><br>
                                <span style="font-weight:700; color:var(--primary); font-size:0.85rem;">${permit.projectNo || '-'}</span><br>
                                <strong style="font-size:0.65rem;">Project:</strong><br>
                                <span style="font-weight:700; color:var(--accent); font-size:0.7rem;">${permit.project || 'Project Beta'}</span>
                            </td>
                        </tr>
                    </table>

                    <!-- 2. Classification row -->
                    <table class="fsai-table" style="margin-top:-6px;">
                        <tr>
                            <td>
                                <div class="fsai-worktype-box">
                                    <span class="fsai-checked-box ${isHotWork}">${isHotWork ? '✓' : ''}</span>
                                    <span>Pekerjaan Panas (Hot Work)</span>
                                </div>
                            </td>
                            <td>
                                <div class="fsai-worktype-box">
                                    <span class="fsai-checked-box ${isColdWork}">${isColdWork ? '✓' : ''}</span>
                                    <span>Pekerjaan Dingin (Cold Work)</span>
                                </div>
                            </td>
                            <td>
                                <div class="fsai-worktype-box">
                                    <span class="fsai-checked-box ${isHeightWork}">${isHeightWork ? '✓' : ''}</span>
                                    <span>Bekerja di Ketinggian (Height)</span>
                                </div>
                            </td>
                            <td>
                                <div class="fsai-worktype-box">
                                    <span class="fsai-checked-box ${isConfined}">${isConfined ? '✓' : ''}</span>
                                    <span>Ruang Terbatas (Confined Space)</span>
                                </div>
                            </td>
                            <td>
                                <div class="fsai-worktype-box">
                                    <span class="fsai-checked-box ${isLifting}">${isLifting ? '✓' : ''}</span>
                                    <span>Pekerjaan Pengangkatan</span>
                                </div>
                            </td>
                        </tr>
                    </table>

                    <!-- 3. Metadata Details Table -->
                    <table class="fsai-table" style="margin-top:-6px;">
                        <tr>
                            <td style="width:33%;">
                                <strong>Mulai (Tanggal & Jam):</strong><br>
                                <span style="font-weight:600;">${startStr}</span>
                            </td>
                            <td style="width:33%;">
                                <strong>Lokasi:</strong><br>
                                <span style="font-weight:600;">${permit.location}</span>
                            </td>
                            <td rowspan="2" style="width:34%; vertical-align:top;">
                                <strong>Uraian Pekerjaan (Task Description):</strong><br>
                                <span style="font-size:0.75rem; color:var(--text-secondary); line-height:1.2; font-weight:normal;">${permit.title} - ${permit.description}</span>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Sampai (Tgl & Jam):</strong><br>
                                <span style="font-weight:600;">${endStr}</span>
                            </td>
                            <td>
                                <strong>Departemen:</strong><br>
                                <span style="font-weight:600;">${permit.department || '-'}</span>
                            </td>
                        </tr>
                    </table>

                    <!-- 4. RISIKO vs PENGENDALIAN grid -->
                    <div class="fsai-table" style="margin-top:-6px; display: grid; grid-template-columns: 1fr 1fr;">
                        <div class="fsai-section-header">RISIKO / (RISK)</div>
                        <div class="fsai-section-header fsai-section-header-control">PENGENDALIAN / (CONTROL)</div>
                    </div>
                    <div class="fsai-grid-row" style="margin-top:-13px; margin-bottom:0.75rem;">
                        <!-- Left col: Risk Checklist -->
                        <div class="fsai-grid-col">
                            <div>
                                ${RISKS_COL1.map(r => `
                                    <div class="fsai-checklist-lbl ${isCheckedRisk(r.id)}">
                                        <span class="fsai-checked-box ${isCheckedRisk(r.id)}">${isCheckedRisk(r.id) ? '✓' : ''}</span>
                                        <span>${r.text}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div>
                                ${RISKS_COL2.map(r => `
                                    <div class="fsai-checklist-lbl ${isCheckedRisk(r.id)}">
                                        <span class="fsai-checked-box ${isCheckedRisk(r.id)}">${isCheckedRisk(r.id) ? '✓' : ''}</span>
                                        <span>${r.text}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Right col: Control Checklist -->
                        <div class="fsai-grid-col">
                            <div>
                                ${CONTROLS_COL1.map(c => `
                                    <div class="fsai-checklist-lbl ${isCheckedControl(c.id)}">
                                        <span class="fsai-checked-box ${isCheckedControl(c.id)}">${isCheckedControl(c.id) ? '✓' : ''}</span>
                                        <span>${c.text}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div>
                                ${CONTROLS_COL2.map(c => `
                                    <div class="fsai-checklist-lbl ${isCheckedControl(c.id)}">
                                        <span class="fsai-checked-box ${isCheckedControl(c.id)}">${isCheckedControl(c.id) ? '✓' : ''}</span>
                                        <span>${c.text}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <!-- 5. Approvals Signatures & Close Out Table -->
                    <table class="fsai-table" style="margin-top:-6px;">
                        <thead>
                            <tr>
                                <th colspan="3" class="fsai-approval-title-cell" style="width:65%;">DISETUJUI / DITANDATANGANI OLEH (APPROVALS / SIGNATURES)</th>
                                <th colspan="2" class="fsai-approval-title-cell" style="width:35%; background: rgba(239, 68, 68, 0.05); color:#ef4444;">PENUTUPAN IZIN KERJA / CLOSE OUT</th>
                            </tr>
                        </thead>
                        <tbody>
                            <!-- Row 1: Contractor -->
                            <tr>
                                <td style="width:30%; font-size:0.65rem;">
                                    <strong>Kontraktor:</strong><br>
                                    Saya sudah melaksanakan semua kriteria di atas dan meyakinkan tahapan sesuai K3 Ketenagakerjaan.
                                </td>
                                <td style="width:18%; text-align:center;">
                                    <img src="${permit.signatures.contractor}" class="fsai-sig-image" alt="Contractor Sign">
                                    <span style="font-size:0.65rem; color:var(--text-muted);">${permit.applicant}</span>
                                </td>
                                <td style="width:17%; font-size:0.65rem;">
                                    <strong>Tgl/Jam:</strong><br>
                                    ${new Date(permit.history[0].time).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}
                                </td>
                                <td style="width:20%; text-align:center; background:rgba(255,255,255,0.01);">
                                    ${permit.status === PERMIT_STATUS.CLOSED ? `
                                        <img src="${permit.signatures.contractor}" class="fsai-sig-image" alt="Close Sign">
                                        <span style="font-size:0.6rem; color:var(--text-muted);">${permit.applicant}</span>
                                    ` : '<span style="font-size:0.7rem; color:var(--text-muted); font-style:italic;">Belum Ditutup</span>'}
                                </td>
                                <td style="width:15%; font-size:0.65rem; background:rgba(255,255,255,0.01);">
                                    <strong>Tgl/Jam:</strong><br>
                                    ${permit.status === PERMIT_STATUS.CLOSED ? new Date(permit.history[permit.history.length - 1].time).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }) : '-'}
                                </td>
                            </tr>

                            <!-- Row 2: HSE Officer -->
                            <tr>
                                <td style="font-size:0.65rem;">
                                    <strong>HSE Officer:</strong><br>
                                    Kami sudah memeriksa dan memverifikasi semua kriteria keselamatan di lapangan.
                                </td>
                                <td style="text-align:center;">
                                    ${permit.signatures.hse ? `
                                        <img src="${permit.signatures.hse}" class="fsai-sig-image" alt="HSE Sign">
                                        <span style="font-size:0.65rem; color:var(--text-muted);">${permit.signatures.hseName || 'Fahmi Hidayat'}</span>
                                    ` : '<span style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">Belum Ditandatangani</span>'}
                                </td>
                                <td style="font-size:0.65rem;">
                                    <strong>Tgl/Jam:</strong><br>
                                    ${permit.signatures.hse ? new Date(permit.history.find(h => h.role === ROLES.HSE)?.time || '').toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }) : '-'}
                                </td>
                                <td style="text-align:center; background:rgba(255,255,255,0.01);">
                                    ${permit.status === PERMIT_STATUS.CLOSED && permit.signatures.hse ? `
                                        <img src="${permit.signatures.hse}" class="fsai-sig-image" alt="Close Sign">
                                        <span style="font-size:0.6rem; color:var(--text-muted);">${permit.signatures.hseName}</span>
                                    ` : '-'}
                                </td>
                                <td style="font-size:0.65rem; background:rgba(255,255,255,0.01);">
                                    <strong>Tgl/Jam:</strong><br>
                                    ${permit.status === PERMIT_STATUS.CLOSED ? new Date(permit.history[permit.history.length - 1].time).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }) : '-'}
                                </td>
                            </tr>

                            <!-- Row 3: Area Manager -->
                            <tr>
                                <td style="font-size:0.65rem;">
                                    <strong>Area Manager / Supervisor:</strong><br>
                                    Saya menyetujui pekerjaan dimulai berdasarkan mitigasi keselamatan yang dicantumkan.
                                </td>
                                <td style="text-align:center;">
                                    ${permit.signatures.manager ? `
                                        <img src="${permit.signatures.manager}" class="fsai-sig-image" alt="Manager Sign">
                                        <span style="font-size:0.65rem; color:var(--text-muted);">${permit.signatures.mgrName || 'Ir. Hermawan'}</span>
                                    ` : '<span style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">Belum Disetujui</span>'}
                                </td>
                                <td style="font-size:0.65rem;">
                                    <strong>Tgl/Jam:</strong><br>
                                    ${permit.signatures.manager ? new Date(permit.history.find(h => h.role === ROLES.MANAGER)?.time || '').toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }) : '-'}
                                </td>
                                <td style="text-align:center; background:rgba(255,255,255,0.01);">
                                    ${permit.status === PERMIT_STATUS.CLOSED && permit.signatures.manager ? `
                                        <img src="${permit.signatures.manager}" class="fsai-sig-image" alt="Close Sign">
                                        <span style="font-size:0.6rem; color:var(--text-muted);">${permit.signatures.mgrName}</span>
                                    ` : '-'}
                                </td>
                                <td style="font-size:0.65rem; background:rgba(255,255,255,0.01);">
                                    <strong>Tgl/Jam:</strong><br>
                                    ${permit.status === PERMIT_STATUS.CLOSED ? new Date(permit.history[permit.history.length - 1].time).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }) : '-'}
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <!-- 6. Revalidation Grid -->
                    <table class="fsai-table" style="margin-top:-6px;">
                        <thead>
                            <tr>
                                <th colspan="7" class="fsai-reval-header">REVALIDASI (REVALIDATION) &bull; 7 HARI MASA AKTIF SIKA</th>
                            </tr>
                            <tr style="font-size:0.65rem; text-align:center; background:rgba(30,41,59,0.2);">
                                <th style="width:16%;">Pihak Revalidasi</th>
                                <th style="width:14%;">Hari ke 2 (Day 2)</th>
                                <th style="width:14%;">Hari ke 3 (Day 3)</th>
                                <th style="width:14%;">Hari ke 4 (Day 4)</th>
                                <th style="width:14%;">Hari ke 5 (Day 5)</th>
                                <th style="width:14%;">Hari ke 6 (Day 6)</th>
                                <th style="width:14%;">Hari ke 7 (Day 7)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <!-- Supervisor Row -->
                            <tr>
                                <td style="font-size:0.68rem; font-weight:700;">SUPERVISOR</td>
                                ${[2, 3, 4, 5, 6, 7].map(d => {
                                    const rev = permit.revalidations[`day_${d}_supv`];
                                    return `
                                        <td style="text-align:center; font-size:0.62rem; cursor:pointer;" class="btn-reval-trigger" data-day="${d}" data-role-type="supv" data-id="${permit.id}">
                                            ${rev ? `
                                                <img src="${rev.sig}" style="max-height:22px; max-width:90%; display:block; margin:0 auto;">
                                                <span style="font-size:0.55rem; color:var(--text-muted);">${rev.name} &bull; ${rev.time}</span>
                                            ` : `<span style="font-size:0.55rem; color:var(--text-muted); font-style:italic;">Klik untuk Otorisasi</span>`}
                                        </td>
                                    `;
                                }).join('')}
                            </tr>
                            
                            <!-- HSE Row -->
                            <tr>
                                <td style="font-size:0.68rem; font-weight:700;">HSE OFFICER</td>
                                ${[2, 3, 4, 5, 6, 7].map(d => {
                                    const rev = permit.revalidations[`day_${d}_hse`];
                                    return `
                                        <td style="text-align:center; font-size:0.62rem; cursor:pointer;" class="btn-reval-trigger" data-day="${d}" data-role-type="hse" data-id="${permit.id}">
                                            ${rev ? `
                                                <img src="${rev.sig}" style="max-height:22px; max-width:90%; display:block; margin:0 auto;">
                                                <span style="font-size:0.55rem; color:var(--text-muted);">${rev.name} &bull; ${rev.time}</span>
                                            ` : `<span style="font-size:0.55rem; color:var(--text-muted); font-style:italic;">Klik untuk Otorisasi</span>`}
                                        </td>
                                    `;
                                }).join('')}
                            </tr>
                        </tbody>
                    </table>

                    <!-- 7. Catatan (Note) box -->
                    <div class="fsai-note-box" style="margin-top:-6px;">
                        <h5>CATATAN (NOTE)</h5>
                        <ul style="padding-left:1rem; margin:0;">
                            <li>Izin kerja ini berlaku selama 7 hari dan dapat diperpanjang. Izin kerja ini tidak berlaku apabila ada perubahan lokasi dan penanggung jawab.</li>
                            <li>Izin kerja harus divalidasi ulang bila pekerjaan yang dilanjutkan pada hari berikutnya. Jika pekerjaan tidak dapat diselesaikan dalam waktu 7 (tujuh) hari, maka izin kerja baru harus dikeluarkan.</li>
                        </ul>
                    </div>

                    <!-- Report validation & QR (Only for digital review, hidden in print or formatted clean) -->
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.25rem;" class="nav-actions">
                        <div style="display:flex; align-items:center; gap:0.75rem;">
                            <canvas id="qrCodeCanvas" width="80" height="80" style="background:#fff; padding:0.25rem; border:1px solid var(--border-color);"></canvas>
                            <div>
                                <h4 style="font-size:0.85rem; color:var(--accent);">E-Permit Verification QR</h4>
                                <p style="font-size:0.7rem; color:var(--text-muted);">Gunakan kamera pengawas untuk memindai dokumen asli lapangan.</p>
                            </div>
                        </div>
                    </div>

                    <!-- Workflow Actions Container for Approvers -->
                    <div class="cert-actions" id="actionPanelContainer"></div>
                </div>
            </div>
        `;

        this.renderActionPanel(permit);
        this.drawDeterministicQR("qrCodeCanvas", permit.id);
    }

    renderActionPanel(permit) {
        const container = document.getElementById('actionPanelContainer');
        if (!container) return;

        let content = `<button class="btn btn-secondary" data-nav="dashboard">Tutup Detail</button>`;

        // Actions depend on the active role and permit status
        if (permit.status === PERMIT_STATUS.PENDING_HSE && this.currentUser.role === ROLES.HSE) {
            content = `
                <div class="card" style="width: 100%; border-color: rgba(234, 179, 8, 0.3); background: rgba(15, 23, 42, 0.9); margin-top: 1rem;">
                    <h4 style="margin-bottom: 0.75rem; color: var(--status-pending-hse);">Inspeksi Keselamatan HSE</h4>
                    
                    <div class="form-grid" style="margin-bottom: 1rem;">
                        <div class="form-group">
                            <label for="gasO2">Kadar Oksigen (%)</label>
                            <input type="number" id="gasO2" class="form-control" value="20.9" step="0.1" style="padding: 0.5rem;">
                        </div>
                        <div class="form-group">
                            <label for="gasLel">LEL (Flammable %)</label>
                            <input type="number" id="gasLel" class="form-control" value="0" style="padding: 0.5rem;">
                        </div>
                        <div class="form-group">
                            <label for="gasToxic">Toxic Gas (ppm)</label>
                            <input type="number" id="gasToxic" class="form-control" value="0" style="padding: 0.5rem;">
                        </div>
                    </div>

                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label for="hseNote">Catatan / Temuan Keselamatan HSE</label>
                        <input type="text" id="hseNote" class="form-control" placeholder="Isi catatan kelayakan APD tambahan dll..." style="padding: 0.5rem;">
                    </div>

                    <div class="form-group" style="margin-bottom: 1.5rem;">
                        <label>Tanda Tangan Reviewer HSE</label>
                        <div class="signature-section">
                            <div class="signature-pad-wrapper" style="background:#000;">
                                <canvas id="hseSigCanvas" class="signature-canvas" style="height: 100px;"></canvas>
                            </div>
                            <div class="signature-controls">
                                <button type="button" class="btn btn-secondary btn-clear-sig" data-canvas="hseSigCanvas" style="padding: 0.35rem 0.75rem; font-size:0.8rem;">Hapus</button>
                            </div>
                        </div>
                    </div>

                    <div style="display:flex; justify-content:flex-end; gap:1rem;">
                        <button class="btn btn-danger" data-permit-action="reject" data-id="${permit.id}">Tolak Izin</button>
                        <button class="btn btn-success" data-permit-action="hse-approve" data-id="${permit.id}">Verifikasi & Teruskan</button>
                    </div>
                </div>
            `;
            setTimeout(() => this.setupSignatureCanvas("hseSigCanvas"), 100);
        } else if (permit.status === PERMIT_STATUS.PENDING_MGR && this.currentUser.role === ROLES.MANAGER) {
            content = `
                <div class="card" style="width: 100%; border-color: rgba(249, 115, 22, 0.3); background: rgba(15, 23, 42, 0.9); margin-top: 1rem;">
                    <h4 style="margin-bottom: 0.75rem; color: var(--status-pending-mgr);">Otorisasi Persetujuan Area Manager</h4>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label for="mgrNote">Catatan / Instruksi Tambahan Manager</label>
                        <input type="text" id="mgrNote" class="form-control" placeholder="Instruksi safety khusus untuk shift supervisor..." style="padding: 0.5rem;">
                    </div>

                    <div class="form-group" style="margin-bottom: 1.5rem;">
                        <label>Tanda Tangan Area Manager</label>
                        <div class="signature-section">
                            <div class="signature-pad-wrapper" style="background:#000;">
                                <canvas id="mgrSigCanvas" class="signature-canvas" style="height: 100px;"></canvas>
                            </div>
                            <div class="signature-controls">
                                <button type="button" class="btn btn-secondary btn-clear-sig" data-canvas="mgrSigCanvas" style="padding: 0.35rem 0.75rem; font-size:0.8rem;">Hapus</button>
                            </div>
                        </div>
                    </div>

                    <div style="display:flex; justify-content:flex-end; gap:1rem;">
                        <button class="btn btn-danger" data-permit-action="reject" data-id="${permit.id}">Tolak Izin</button>
                        <button class="btn btn-success" data-permit-action="mgr-approve" data-id="${permit.id}">Approve / Rilis SIKA</button>
                    </div>
                </div>
            `;
            setTimeout(() => this.setupSignatureCanvas("mgrSigCanvas"), 100);
        } else if (permit.status === PERMIT_STATUS.APPROVED) {
            content = `
                <div style="display:flex; gap: 1rem; width: 100%; justify-content: flex-end; margin-top: 1rem;">
                    <button class="btn btn-primary btn-print-permit">
                        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="margin-right:5px; display:inline-block; vertical-align:middle;"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2m-12 0v5h12v-5"/></svg>
                        Cetak / Unduh PDF SIKA
                    </button>
                    ${this.currentUser.role === ROLES.HSE || this.currentUser.role === ROLES.MANAGER ? `
                        <button class="btn btn-danger" data-permit-action="close" data-id="${permit.id}">Tutup Pekerjaan</button>
                    ` : ''}
                    <button class="btn btn-secondary" data-nav="dashboard">Kembali</button>
                </div>
            `;
        } else {
            const projHse = Object.values(this.users).find(u => u.role === ROLES.HSE && u.project === permit.project) || { name: 'HSE Safety Inspector' };
            const projMgr = Object.values(this.users).find(u => u.role === ROLES.MANAGER && u.project === permit.project) || { name: 'Area Manager' };
            
            if (permit.status === PERMIT_STATUS.PENDING_HSE) {
                roleContextHint = `<p style="font-size:0.8rem; color:var(--status-pending-hse); margin-top: 1rem; text-align:right;">*Menunggu verifikasi lapangan oleh HSE Officer (${projHse.name}).</p>`;
            } else if (permit.status === PERMIT_STATUS.PENDING_MGR) {
                roleContextHint = `<p style="font-size:0.8rem; color:var(--status-pending-mgr); margin-top: 1rem; text-align:right;">*Menunggu persetujuan final oleh Area Manager (${projMgr.name}).</p>`;
            }
            content = `
                <div style="display:flex; flex-direction:column; align-items:flex-end; width:100%; margin-top:1rem;">
                    <button class="btn btn-secondary" data-nav="dashboard">Kembali ke Dashboard</button>
                    ${roleContextHint}
                </div>
            `;
        }

        container.innerHTML = content;
    }

    handleRevalidationClick(permitId, day, roleType) {
        const permit = this.permits.find(p => p.id === permitId);
        if (!permit) return;

        if (permit.status !== PERMIT_STATUS.APPROVED) {
            this.showToast("Revalidasi hanya dapat dilakukan pada izin kerja yang sudah APPROVED/AKTIF.", "warning");
            return;
        }

        // Validate if logged-in user matches the role required for revalidation
        if (roleType === 'supv' && this.currentUser.role !== ROLES.MANAGER) {
            this.showToast("Akses ditolak: Hanya Supervisor/Manager yang dapat revalidasi baris Supervisor.", "warning");
            return;
        }
        if (roleType === 'hse' && this.currentUser.role !== ROLES.HSE) {
            this.showToast("Akses ditolak: Hanya HSE Officer yang dapat revalidasi baris HSE.", "warning");
            return;
        }

        const key = `day_${day}_${roleType}`;
        
        // If already signed, offer to clear
        if (permit.revalidations[key]) {
            if (confirm(`Apakah Anda ingin membatalkan revalidasi Hari ke-${day} oleh ${permit.revalidations[key].name}?`)) {
                delete permit.revalidations[key];
                localStorage.setItem(STATE_KEYS.PERMITS, JSON.stringify(this.permits));
                this.showToast("Revalidasi berhasil dihapus.", "info");
                this.renderPermitDetail(document.getElementById('mainContent'));
            }
            return;
        }

        // Confirm sign-off revalidation
        if (confirm(`Apakah Anda menyatakan kondisi tempat kerja tidak berubah dan menyetujui pekerjaan dilanjutkan untuk Hari ke-${day}?`)) {
            // Draw a mock sig image
            const initials = roleType === 'supv' ? 'MGR' : 'HSE';
            const mockSigSvg = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='30'><text x='10' y='20' font-family='Arial' font-size='12' fill='${roleType === 'supv' ? 'blue' : 'green'}' font-weight='bold'>Revalidated ${initials}</text></svg>`;
            
            permit.revalidations[key] = {
                sig: mockSigSvg,
                name: this.currentUser.name.split(' ')[0],
                time: new Date().toLocaleDateString('id-ID', { month: 'numeric', day: 'numeric' })
            };
            
            localStorage.setItem(STATE_KEYS.PERMITS, JSON.stringify(this.permits));
            this.showToast(`Revalidasi Hari ke-${day} berhasil disetujui!`, "success");
            this.renderPermitDetail(document.getElementById('mainContent'));
        }
    }

    handleWorkflowAction(permitId, action) {
        const permit = this.permits.find(p => p.id === permitId);
        if (!permit) return;

        const isCanvasBlank = (c) => {
            const blank = document.createElement('canvas');
            blank.width = c.width; blank.height = c.height;
            return c.toDataURL() === blank.toDataURL();
        };

        if (action === 'hse-approve') {
            const canvas = document.getElementById('hseSigCanvas');
            if (canvas && isCanvasBlank(canvas)) {
                this.showToast("Harap gambar tanda tangan HSE terlebih dahulu.", "warning");
                return;
            }

            const o2 = document.getElementById('gasO2').value;
            const lel = document.getElementById('gasLel').value;
            const toxic = document.getElementById('gasToxic').value;
            const hseNote = document.getElementById('hseNote').value.trim() || "Sesuai kriteria";

            permit.gasTest = { oxygen: o2, flammable: lel, toxic: toxic };
            permit.status = PERMIT_STATUS.PENDING_MGR;
            permit.signatures.hse = canvas.toDataURL();
            permit.signatures.hseName = this.currentUser.name;
            permit.history.push({
                role: ROLES.HSE,
                action: "Inspeksi Gas & APD (F-SAI)",
                time: new Date().toISOString(),
                note: `Uji O2: ${o2}%, LEL: ${lel}%, Toxic: ${toxic} ppm. Catatan: ${hseNote}`
            });

            this.showToast("Verifikasi HSE berhasil disimpan. Meneruskan ke Manager.", "success");
        } else if (action === 'mgr-approve') {
            const canvas = document.getElementById('mgrSigCanvas');
            if (canvas && isCanvasBlank(canvas)) {
                this.showToast("Harap gambar tanda tangan Manager terlebih dahulu.", "warning");
                return;
            }

            const mgrNote = document.getElementById('mgrNote').value.trim() || "Disetujui aman";

            permit.status = PERMIT_STATUS.APPROVED;
            permit.signatures.manager = canvas.toDataURL();
            permit.signatures.mgrName = this.currentUser.name;
            permit.history.push({
                role: ROLES.MANAGER,
                action: "Persetujuan Final Rilis SIKA",
                time: new Date().toISOString(),
                note: `SIKA Aktif. Catatan: ${mgrNote}`
            });

            this.showToast("SIKA resmi dirilis & revalidasi 7 hari diaktifkan!", "success");
        } else if (action === 'reject') {
            const reason = prompt("Alasan penolakan:");
            if (reason === null) return;
            if (reason.trim() === '') {
                this.showToast("Alasan penolakan wajib diisi.", "warning");
                return;
            }

            permit.status = PERMIT_STATUS.REJECTED;
            permit.history.push({
                role: this.currentUser.role,
                action: "Ditolak",
                time: new Date().toISOString(),
                note: `Izin ditolak oleh ${this.currentUser.name}. Alasan: ${reason}`
            });

            this.showToast("Izin kerja ditolak.", "warning");
        } else if (action === 'close') {
            const confirmClose = confirm("Apakah Anda yakin ingin menutup izin kerja ini?");
            if (!confirmClose) return;

            permit.status = PERMIT_STATUS.CLOSED;
            permit.history.push({
                role: this.currentUser.role,
                action: "Izin Ditutup (Close Out)",
                time: new Date().toISOString(),
                note: `Pekerjaan selesai & ditutup oleh ${this.currentUser.name}.`
            });

            this.showToast("Izin kerja resmi ditutup.", "info");
        }

        localStorage.setItem(STATE_KEYS.PERMITS, JSON.stringify(this.permits));
        this.renderPermitDetail(document.getElementById('mainContent'));
    }

    drawDeterministicQR(canvasId, text) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const size = canvas.width;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);

        ctx.fillStyle = '#000000';
        
        const drawEye = (x, y) => {
            ctx.fillRect(x, y, 7 * 2.5, 7 * 2.5);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(x + 2.5, y + 2.5, 5 * 2.5, 5 * 2.5);
            ctx.fillStyle = '#000000';
            ctx.fillRect(x + 5, y + 5, 3 * 2.5, 3 * 2.5);
        };

        drawEye(4, 4);
        drawEye(size - 7 * 2.5 - 4, 4);
        drawEye(4, size - 7 * 2.5 - 4);

        let hash = 0;
        for (let i = 0; i < text.length; i++) {
            hash = text.charCodeAt(i) + ((hash << 5) - hash);
        }

        const gridCount = 29;
        const cellSize = size / gridCount;

        for (let r = 0; r < gridCount; r++) {
            for (let c = 0; c < gridCount; c++) {
                if ((r < 9 && c < 9) || (r < 9 && c > gridCount - 10) || (r > gridCount - 10 && c < 9)) {
                    continue;
                }

                const val = Math.abs(Math.sin(hash + r * 13 + c * 37));
                if (val > 0.52) {
                    ctx.fillRect(c * cellSize, r * cellSize, cellSize + 0.3, cellSize + 0.3);
                }
            }
        }
    }

    // Analytics Dashboard View
    renderAnalytics(container) {
        const total = this.permits.length;
        const approved = this.permits.filter(p => p.status === PERMIT_STATUS.APPROVED).length;
        const pending = this.permits.filter(p => p.status === PERMIT_STATUS.PENDING_HSE || p.status === PERMIT_STATUS.PENDING_MGR).length;
        const closed = this.permits.filter(p => p.status === PERMIT_STATUS.CLOSED).length;
        const rejected = this.permits.filter(p => p.status === PERMIT_STATUS.REJECTED).length;

        const contractorCounts = {};
        this.permits.forEach(p => {
            contractorCounts[p.contractor] = (contractorCounts[p.contractor] || 0) + 1;
        });

        const sortedContractors = Object.entries(contractorCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);

        const typeCounts = { 'hot-work': 0, 'confined-space': 0, 'electrical-work': 0, 'height-work': 0 };
        this.permits.forEach(p => {
            p.workTypes.forEach(t => {
                if (typeCounts[t] !== undefined) typeCounts[t]++;
            });
        });

        container.innerHTML = `
            <div class="view-container">
                <div class="wizard-header" style="margin-bottom: 1.5rem;">
                    <h2>Dasbor Analitik Keselamatan Kerja (HSE Dashboard)</h2>
                    <button class="btn btn-secondary btn-icon-only" data-nav="dashboard">
                        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                    </button>
                </div>

                <div class="charts-grid">
                    <div class="chart-container">
                        <div class="chart-title">Distribusi Status Surat Izin Kerja (SIKA)</div>
                        <div class="segment-chart">
                            <div class="pie-visual" id="analyticsPie">
                                <div class="pie-inner-hole">
                                    <span class="num">${total}</span>
                                    <span class="lbl">Total Izin</span>
                                </div>
                            </div>
                            <div class="legend-list">
                                <div class="legend-item"><span class="legend-dot" style="background:#10b981;"></span> Aktif (${approved})</div>
                                <div class="legend-item"><span class="legend-dot" style="background:#eab308;"></span> Menunggu Review (${pending})</div>
                                <div class="legend-item"><span class="legend-dot" style="background:#ef4444;"></span> Ditolak (${rejected})</div>
                                <div class="legend-item"><span class="legend-dot" style="background:#a855f7;"></span> Selesai (${closed})</div>
                            </div>
                        </div>
                    </div>

                    <div class="chart-container">
                        <div class="chart-title">Jenis Pekerjaan & Klasifikasi Risiko</div>
                        <div class="bar-chart">
                            <div class="bar-row">
                                <span class="bar-label">Pekerjaan Panas</span>
                                <div class="bar-track"><div class="bar-fill" id="bar-hot" style="background:#ef4444;"></div></div>
                                <span class="bar-value">${typeCounts['hot-work']}</span>
                            </div>
                            <div class="bar-row">
                                <span class="bar-label">Ruang Terbatas</span>
                                <div class="bar-track"><div class="bar-fill" id="bar-conf" style="background:#a855f7;"></div></div>
                                <span class="bar-value">${typeCounts['confined-space']}</span>
                            </div>
                            <div class="bar-row">
                                <span class="bar-label">Kelistrikan</span>
                                <div class="bar-track"><div class="bar-fill" id="bar-elec" style="background:#f97316;"></div></div>
                                <span class="bar-value">${typeCounts['electrical-work']}</span>
                            </div>
                            <div class="bar-row">
                                <span class="bar-label">Ketinggian</span>
                                <div class="bar-track"><div class="bar-fill" id="bar-height" style="background:#06b6d4;"></div></div>
                                <span class="bar-value">${typeCounts['height-work']}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <h3 style="margin-bottom: 1rem;">Perusahaan Kontraktor Teraktif</h3>
                    <div class="table-responsive">
                        <table class="permit-table">
                            <thead>
                                <tr>
                                    <th>Peringkat</th>
                                    <th>Nama Vendor / Perusahaan Kontraktor</th>
                                    <th style="text-align: right;">Total Pekerjaan Terdaftar</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${sortedContractors.map((c, index) => `
                                    <tr>
                                        <td style="font-weight:700; color:var(--accent);">#${index + 1}</td>
                                        <td style="font-weight:600;">${c[0]}</td>
                                        <td style="text-align:right; font-weight:700; color:var(--text-primary);">${c[1]}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        setTimeout(() => {
            const maxVal = Math.max(...Object.values(typeCounts), 1);
            ['hot', 'conf', 'elec', 'height'].forEach((id, index) => {
                const keys = ['hot-work', 'confined-space', 'electrical-work', 'height-work'];
                const count = typeCounts[keys[index]];
                const percent = (count / maxVal) * 100;
                const fill = document.getElementById(`bar-${id}`);
                if (fill) fill.style.width = `${percent}%`;
            });

            const approvedPct = total > 0 ? (approved / total) * 100 : 0;
            const pendingPct = total > 0 ? (pending / total) * 100 : 0;
            const rejectedPct = total > 0 ? (rejected / total) * 100 : 0;
            
            const p = document.getElementById('analyticsPie');
            if (p) {
                p.style.background = `conic-gradient(
                    #10b981 0% ${approvedPct}%, 
                    #eab308 ${approvedPct}% ${approvedPct + pendingPct}%, 
                    #ef4444 ${approvedPct + pendingPct}% ${approvedPct + pendingPct + rejectedPct}%,
                    #a855f7 ${approvedPct + pendingPct + rejectedPct}% 100%
                )`;
            }
        }, 150);
    }

    initUsers() {
        const storedUsers = localStorage.getItem('ptw_users_db');
        if (storedUsers) {
            this.users = JSON.parse(storedUsers);
        } else {
            this.users = {
                'contractor': { username: 'contractor', name: 'Budi Santoso (Beta)', role: ROLES.CONTRACTOR, pass: 'password', project: 'Project Beta' },
                'hse': { username: 'hse', name: 'Fahmi Hidayat (Beta)', role: ROLES.HSE, pass: 'password', project: 'Project Beta' },
                'manager': { username: 'manager', name: 'Ir. Hermawan (Beta)', role: ROLES.MANAGER, pass: 'password', project: 'Project Beta' },
                
                'contractor_alpha': { username: 'contractor_alpha', name: 'Ali Pratama (Alpha)', role: ROLES.CONTRACTOR, pass: 'password', project: 'Project Alpha' },
                'hse_alpha': { username: 'hse_alpha', name: 'Hasan Basri (Alpha)', role: ROLES.HSE, pass: 'password', project: 'Project Alpha' },
                'manager_alpha': { username: 'manager_alpha', name: 'Ir. Subagyo (Alpha)', role: ROLES.MANAGER, pass: 'password', project: 'Project Alpha' },
                
                'contractor_gamma': { username: 'contractor_gamma', name: 'Candra Wijaya (Gamma)', role: ROLES.CONTRACTOR, pass: 'password', project: 'Project Gamma' },
                'hse_gamma': { username: 'hse_gamma', name: 'Guntur Bumi (Gamma)', role: ROLES.HSE, pass: 'password', project: 'Project Gamma' },
                'manager_gamma': { username: 'manager_gamma', name: 'Ir. Gani (Gamma)', role: ROLES.MANAGER, pass: 'password', project: 'Project Gamma' }
            };
            localStorage.setItem('ptw_users_db', JSON.stringify(this.users));
        }
    }

    renderUserManagement(container) {
        container.innerHTML = `
            <div class="view-container">
                <div class="wizard-header" style="margin-bottom: 1.5rem;">
                    <h2>Kelola Akun Pengguna</h2>
                    <button class="btn btn-secondary btn-icon-only" data-nav="dashboard" title="Kembali ke Dashboard">
                        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                    </button>
                </div>

                <div class="user-mgmt-layout">
                    <!-- Left: Register Form Card -->
                    <div class="card user-register-card">
                        <h3>Daftarkan Pengguna Baru</h3>
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 1.5rem;">Buat akun dengan hak akses (Level/Peran) dan Proyek kerja tertentu.</p>
                        
                        <form id="registerUserForm" onsubmit="return false;">
                            <div class="form-group" style="margin-bottom: 1rem;">
                                <label for="regName">Nama Lengkap</label>
                                <input type="text" id="regName" class="form-control" required placeholder="Contoh: Ahmad Fauzi">
                            </div>
                            
                            <div class="form-group" style="margin-bottom: 1rem;">
                                <label for="regUser">Username</label>
                                <input type="text" id="regUser" class="form-control" required placeholder="Contoh: ahmad_fauzi">
                            </div>

                            <div class="form-group" style="margin-bottom: 1rem;">
                                <label for="regPass">Kata Sandi (Password)</label>
                                <input type="password" id="regPass" class="form-control" required placeholder="Masukkan password">
                            </div>

                            <div class="form-group" style="margin-bottom: 1rem;">
                                <label for="regRole">Level / Peran (Role)</label>
                                <select id="regRole" class="form-control" style="background: var(--bg-input); color: var(--text-primary); border: 1px solid var(--border-color); width: 100%; border-radius: var(--radius-sm); padding: 0.65rem 0.75rem;">
                                    <option value="${ROLES.CONTRACTOR}">Kontraktor / Pekerja</option>
                                    <option value="${ROLES.HSE}">HSE Safety Inspector</option>
                                    <option value="${ROLES.MANAGER}">Supervisor / Project Manager</option>
                                </select>
                            </div>

                            <div class="form-group" style="margin-bottom: 1.5rem;">
                                <label for="regProject">Proyek Kerja (Project)</label>
                                <select id="regProject" class="form-control" style="background: var(--bg-input); color: var(--text-primary); border: 1px solid var(--border-color); width: 100%; border-radius: var(--radius-sm); padding: 0.65rem 0.75rem;">
                                    ${PROJECTS.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
                                </select>
                            </div>

                            <button type="submit" class="btn btn-primary" style="width:100%;" id="btnRegisterSubmit">Daftarkan Akun</button>
                        </form>
                    </div>

                    <!-- Right: Registered Users List Card -->
                    <div class="card user-list-card">
                        <h3>Daftar Akun Terdaftar</h3>
                        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 1.5rem;">Daftar akun aktif di dalam sistem database lokal E-Permit.</p>
                        
                        <div class="table-responsive">
                            <table class="permit-table">
                                <thead>
                                    <tr>
                                        <th>Nama Lengkap</th>
                                        <th>Username</th>
                                        <th>Peran</th>
                                        <th>Proyek</th>
                                        <th style="text-align: right;">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody id="userListTableBody">
                                    <!-- Rendered dynamically -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.renderUserListTable();

        // Bind registration form submit event
        const regForm = document.getElementById('registerUserForm');
        if (regForm) {
            regForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegisterUser();
            });
        }
    }

    renderUserListTable() {
        const tbody = document.getElementById('userListTableBody');
        if (!tbody) return;

        tbody.innerHTML = Object.values(this.users).map(u => {
            const isSeedUser = ['contractor', 'hse', 'manager', 'contractor_alpha', 'hse_alpha', 'manager_alpha', 'contractor_gamma', 'hse_gamma', 'manager_gamma'].includes(u.username);
            return `
                <tr>
                    <td style="font-weight: 600;">${u.name}</td>
                    <td style="color: var(--text-secondary); font-family: monospace;">${u.username}</td>
                    <td>
                        <span class="badge ${u.role === ROLES.CONTRACTOR ? 'badge-draft' : u.role === ROLES.HSE ? 'badge-pending-hse' : 'badge-pending-mgr'}">
                            ${u.role}
                        </span>
                    </td>
                    <td>
                        <span class="badge" style="background: rgba(20, 184, 166, 0.15); color: var(--accent);">
                            ${u.project || 'Project Beta'}
                        </span>
                    </td>
                    <td style="text-align: right;">
                        ${isSeedUser ? `
                            <span style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">Default</span>
                        ` : `
                            <button class="btn btn-danger btn-icon-only btn-delete-user" data-username="${u.username}" title="Hapus Akun">
                                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                        `}
                    </td>
                </tr>
            `;
        }).join('');
    }

    handleRegisterUser() {
        const name = document.getElementById('regName').value.trim();
        const username = document.getElementById('regUser').value.trim().toLowerCase();
        const pass = document.getElementById('regPass').value;
        const role = document.getElementById('regRole').value;
        const project = document.getElementById('regProject').value;

        if (!name || !username || !pass || !role || !project) {
            this.showToast("Semua field wajib diisi.", "warning");
            return;
        }

        if (this.users[username]) {
            this.showToast(`Username "${username}" sudah terdaftar.`, "warning");
            return;
        }

        // Add to users database
        this.users[username] = {
            username: username,
            name: name,
            role: role,
            project: project,
            pass: pass
        };

        localStorage.setItem('ptw_users_db', JSON.stringify(this.users));
        this.showToast(`Akun ${name} (${role}) berhasil didaftarkan!`, "success");

        // Clear inputs
        document.getElementById('regName').value = '';
        document.getElementById('regUser').value = '';
        document.getElementById('regPass').value = '';

        // Re-render user list
        this.renderUserListTable();
    }

    resizeSignatureCanvas(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            // Only resize if different to prevent clearing existing drawing
            if (canvas.width !== Math.floor(rect.width) || canvas.height !== Math.floor(rect.height)) {
                canvas.width = rect.width;
                canvas.height = rect.height;
                
                ctx.strokeStyle = '#f8fafc';
                ctx.lineWidth = 3;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
            }
        }
    }
}

// Instantiate SPA on DOM loaded
window.addEventListener('DOMContentLoaded', () => {
    window.app = new PermitApp();
});
