<?php
namespace App\Config;

use PDO;
use PDOException;

class Database
{
    private static ?PDO $instance = null;
    private static string $driver = 'mysql';

    // Live Production Database Credentials (Hostinger)
    public const LIVE_HOST = 'localhost';
    public const LIVE_PORT = '3306';
    public const LIVE_DB = 'u910074219_krishnan_db';
    public const LIVE_USER = 'u910074219_krishnan_db';
    public const LIVE_PASS = 'Techinta@2026';

    // Local Development Credentials (XAMPP default)
    public const LOCAL_HOST = 'localhost';
    public const LOCAL_PORT = '3306';
    public const LOCAL_DB = 'krishnan_portfolio';
    public const LOCAL_USER = 'root';
    public const LOCAL_PASS = '';

    public static function getConnection(): PDO
    {
        if (self::$instance !== null) {
            return self::$instance;
        }

        // 1. Explicit Environment Variables (if provided in .env or server environment)
        $envHost = getenv('DB_HOST');
        $envDb = getenv('DB_NAME');
        $envUser = getenv('DB_USER');
        $envPass = getenv('DB_PASS');

        $configs = [];

        if (!empty($envDb) && !empty($envUser)) {
            $configs[] = [
                'host' => $envHost ?: 'localhost',
                'port' => getenv('DB_PORT') ?: '3306',
                'db' => $envDb,
                'user' => $envUser,
                'pass' => $envPass !== false ? $envPass : '',
                'label' => 'Environment'
            ];
        }

        // 2. Live Production Database (u910074219_krishnan_db) - localhost
        $configs[] = [
            'host' => self::LIVE_HOST,
            'port' => self::LIVE_PORT,
            'db' => self::LIVE_DB,
            'user' => self::LIVE_USER,
            'pass' => self::LIVE_PASS,
            'label' => 'Live Production (localhost)'
        ];

        // 3. Live Production Database (u910074219_krishnan_db) - 127.0.0.1
        $configs[] = [
            'host' => '127.0.0.1',
            'port' => self::LIVE_PORT,
            'db' => self::LIVE_DB,
            'user' => self::LIVE_USER,
            'pass' => self::LIVE_PASS,
            'label' => 'Live Production (127.0.0.1)'
        ];

        // 4. Local Development Fallback (XAMPP krishnan_portfolio)
        $configs[] = [
            'host' => self::LOCAL_HOST,
            'port' => self::LOCAL_PORT,
            'db' => self::LOCAL_DB,
            'user' => self::LOCAL_USER,
            'pass' => self::LOCAL_PASS,
            'label' => 'Local Development'
        ];

        $errors = [];

        // Attempt connecting in priority order
        foreach ($configs as $cfg) {
            try {
                $dsn = "mysql:host={$cfg['host']};port={$cfg['port']};dbname={$cfg['db']};charset=utf8mb4";
                $options = [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false,
                    PDO::ATTR_TIMEOUT => 3
                ];
                if (defined('PDO::MYSQL_ATTR_MULTI_STATEMENTS')) {
                    $options[PDO::MYSQL_ATTR_MULTI_STATEMENTS] = true;
                }

                $pdo = new PDO($dsn, $cfg['user'], $cfg['pass'], $options);

                self::$instance = $pdo;
                self::$driver = 'mysql';

                // Automatically ensure tables and default admin exist
                self::ensureMysqlTablesExist($pdo);

                return self::$instance;
            } catch (PDOException $e) {
                $errors[] = "{$cfg['label']}: " . $e->getMessage();
                continue;
            }
        }

        // Fall back to SQLite if MySQL is unreachable
        try {
            return self::getSqliteFallback();
        } catch (\Throwable $sqliteEx) {
            throw new PDOException("Database connection failed. Attempted MySQL [" . implode("; ", $errors) . "] | SQLite fallback: " . $sqliteEx->getMessage());
        }
    }

    public static function getDriver(): string
    {
        return self::$driver;
    }

    private static function getSqliteFallback(): PDO
    {
        $sqlitePath = dirname(__DIR__) . '/database/krishnan_portfolio.sqlite';
        $isNew = !file_exists($sqlitePath) || filesize($sqlitePath) === 0;

        $pdo = new PDO("sqlite:" . $sqlitePath, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]);
        self::$instance = $pdo;
        self::$driver = 'sqlite';

        if ($isNew) {
            self::initializeSqliteSchema($pdo);
        }

        return self::$instance;
    }

    public static function ensureMysqlTablesExist(PDO $pdo): void
    {
        try {
            $pdo->query("SELECT 1 FROM admin_users LIMIT 1");
        } catch (\Throwable $e) {
            self::initializeMysqlSchema($pdo);
        }
    }

    public static function initializeMysqlSchema(PDO $pdo): bool
    {
        try {
            // First: guarantee critical admin_users table exists immediately
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS `admin_users` (
                  `id` INT AUTO_INCREMENT PRIMARY KEY,
                  `username` VARCHAR(60) NOT NULL UNIQUE,
                  `email` VARCHAR(120) NOT NULL UNIQUE,
                  `password_hash` VARCHAR(255) NOT NULL,
                  `full_name` VARCHAR(100) NOT NULL,
                  `role` VARCHAR(20) DEFAULT 'admin',
                  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
            ");

            // Insert default admin user: admin / admin123
            $stmt = $pdo->prepare("
                INSERT INTO `admin_users` (`username`, `email`, `password_hash`, `full_name`, `role`)
                VALUES ('admin', 'admin@drkrishnansampath.in', '$2y$10$i/cXiVfd0EfFx5mP.lk3J.6BGAjxw1oazCDfr9n9Xwdh7IVXh7DDy', 'Administrator', 'admin')
                ON DUPLICATE KEY UPDATE `username` = `username`
            ");
            $stmt->execute();

            // Next: load and parse complete SQL schema file
            $sqlCandidates = [
                dirname(__DIR__) . '/database/u910074219_krishnan_db.sql',
                dirname(__DIR__) . '/database/krishnan_portfolio.sql'
            ];

            $sqlFile = null;
            foreach ($sqlCandidates as $candidate) {
                if (file_exists($candidate) && filesize($candidate) > 100) {
                    $sqlFile = $candidate;
                    break;
                }
            }

            if ($sqlFile) {
                $content = file_get_contents($sqlFile);
                // Strip comments and database creation
                $content = preg_replace('/--.*$/m', '', $content);
                $content = preg_replace('/\/\*.*?\*\//s', '', $content);
                $content = preg_replace('/CREATE DATABASE[^;]+;/i', '', $content);
                $content = preg_replace('/USE[^;]+;/i', '', $content);

                // Split into individual statements
                $statements = array_filter(array_map('trim', explode(';', $content)));
                foreach ($statements as $statement) {
                    if (!empty($statement)) {
                        try {
                            $pdo->exec($statement);
                        } catch (\Throwable $stErr) {
                            // Continue running remaining statements
                        }
                    }
                }
            }

            return true;
        } catch (\Throwable $err) {
            error_log("Schema initialization notice: " . $err->getMessage());
            return false;
        }
    }

    private static function initializeSqliteSchema(PDO $pdo): void
    {
        // Create SQLite tables and seed data
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS admin_users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                full_name TEXT NOT NULL,
                role TEXT DEFAULT 'admin',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS site_settings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                setting_key TEXT UNIQUE NOT NULL,
                setting_value TEXT,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS profile (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                honorific_title TEXT DEFAULT 'Prof. (Dr.)',
                professional_title TEXT NOT NULL,
                hero_kicker TEXT DEFAULT 'HELLO, I''M',
                short_bio TEXT NOT NULL,
                full_bio TEXT NOT NULL,
                portrait_url TEXT DEFAULT '/assets/dr-krishnan-sampath.png',
                resume_url TEXT DEFAULT '',
                phone TEXT DEFAULT '+91 98400 12345',
                email TEXT DEFAULT 'contact@drkrishnansampath.in',
                address TEXT DEFAULT 'Bangalore & Chennai, India',
                experience_years TEXT DEFAULT '40+ Years',
                procurement_scale TEXT DEFAULT '₹9,000+ Cr',
                credentials_summary TEXT DEFAULT 'IAF Veteran & Ph.D | IIM-C Alumnus',
                is_active INTEGER DEFAULT 1,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS navigation (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                label TEXT NOT NULL,
                path TEXT NOT NULL,
                sort_order INTEGER DEFAULT 0,
                is_active INTEGER DEFAULT 1
            );

            CREATE TABLE IF NOT EXISTS coaching (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                category TEXT DEFAULT 'Executive Coaching',
                description TEXT NOT NULL,
                duration TEXT DEFAULT '3 - 6 Months Engagement',
                target_audience TEXT NOT NULL,
                key_deliverables TEXT,
                badge TEXT DEFAULT 'Strategic Leadership',
                sort_order INTEGER DEFAULT 0,
                is_active INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS consulting (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                category TEXT DEFAULT 'Organizational Consulting',
                description TEXT NOT NULL,
                methodology TEXT,
                expected_outcomes TEXT,
                badge TEXT DEFAULT 'Advisory',
                sort_order INTEGER DEFAULT 0,
                is_active INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS mentoring (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                category TEXT DEFAULT 'Corporate Mentorship',
                description TEXT NOT NULL,
                focus_areas TEXT,
                session_format TEXT DEFAULT 'Bi-weekly Sessions',
                badge TEXT DEFAULT 'Continuous Mentorship',
                sort_order INTEGER DEFAULT 0,
                is_active INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS services (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                category TEXT NOT NULL,
                short_description TEXT NOT NULL,
                full_description TEXT,
                icon_name TEXT DEFAULT 'Briefcase',
                color_theme TEXT DEFAULT 'orange',
                sort_order INTEGER DEFAULT 0,
                is_active INTEGER DEFAULT 1
            );

            CREATE TABLE IF NOT EXISTS achievements (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                subtitle TEXT,
                metric_value TEXT NOT NULL,
                metric_label TEXT NOT NULL,
                description TEXT,
                icon_name TEXT DEFAULT 'Award',
                year TEXT DEFAULT '',
                is_featured INTEGER DEFAULT 1,
                sort_order INTEGER DEFAULT 0
            );

            CREATE TABLE IF NOT EXISTS testimonials (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                author_name TEXT NOT NULL,
                designation TEXT NOT NULL,
                company TEXT,
                testimonial_text TEXT NOT NULL,
                rating INTEGER DEFAULT 5,
                avatar_url TEXT DEFAULT '',
                is_active INTEGER DEFAULT 1,
                sort_order INTEGER DEFAULT 0
            );

            CREATE TABLE IF NOT EXISTS qualifications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                degree TEXT NOT NULL,
                institution TEXT NOT NULL,
                field_of_study TEXT NOT NULL,
                year TEXT,
                notes TEXT,
                sort_order INTEGER DEFAULT 0
            );

            CREATE TABLE IF NOT EXISTS experience (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                role TEXT NOT NULL,
                organization TEXT NOT NULL,
                duration TEXT NOT NULL,
                description TEXT NOT NULL,
                highlights TEXT,
                sort_order INTEGER DEFAULT 0
            );

            CREATE TABLE IF NOT EXISTS publications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                publication_type TEXT DEFAULT 'Research Article',
                journal_or_publisher TEXT,
                year TEXT,
                link_url TEXT DEFAULT '',
                summary TEXT,
                sort_order INTEGER DEFAULT 0
            );

            CREATE TABLE IF NOT EXISTS blog_categories (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT UNIQUE NOT NULL,
                slug TEXT UNIQUE NOT NULL
            );

            CREATE TABLE IF NOT EXISTS blog_posts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                category_id INTEGER,
                title TEXT NOT NULL,
                slug TEXT UNIQUE NOT NULL,
                excerpt TEXT NOT NULL,
                content TEXT NOT NULL,
                cover_image TEXT DEFAULT '',
                author TEXT DEFAULT 'Prof. (Dr.) Krishnan Sampath',
                published_at DATE,
                is_published INTEGER DEFAULT 1,
                views INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT,
                subject TEXT,
                message TEXT NOT NULL,
                is_read INTEGER DEFAULT 0,
                ip_address TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS social_links (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                platform TEXT NOT NULL,
                url TEXT NOT NULL,
                icon_name TEXT NOT NULL,
                sort_order INTEGER DEFAULT 0,
                is_active INTEGER DEFAULT 1
            );

            CREATE TABLE IF NOT EXISTS media_library (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                file_name TEXT NOT NULL,
                file_path TEXT NOT NULL,
                file_type TEXT,
                file_size INTEGER DEFAULT 0,
                uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
        ");

        // Seed Default Admin
        $stmt = $pdo->prepare("INSERT OR IGNORE INTO admin_users (username, email, password_hash, full_name, role) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute(['admin', 'admin@drkrishnansampath.in', '$2y$10$i/cXiVfd0EfFx5mP.lk3J.6BGAjxw1oazCDfr9n9Xwdh7IVXh7DDy', 'Administrator', 'admin']);

        // Seed Site Settings
        $settings = [
            ['site_title', 'Prof. (Dr.) Krishnan Sampath | The Business Doctor for SME and Family Business'],
            ['logo_text', 'Dr. Krishnan Sampath'],
            ['logo_tagline', 'The Business Doctor'],
            ['contact_email', ''],
            ['contact_phone', ''],
            ['contact_address', 'AVS Business Consultants, Chennai, India'],
            ['cta_button_text', "Let's Connect"],
            ['footer_copyright', '© 2026 Prof. (Dr.) Krishnan Sampath. All rights reserved.'],
            ['footer_bio', 'Prof. (Dr.) Krishnan Sampath is an Indian Air Force veteran, IIM Calcutta alumnus, and IIMM Fellow guiding SMEs and family enterprises to strategic excellence.'],
            ['meta_description', 'Official portfolio of Prof. (Dr.) Krishnan Sampath - Business Doctor, IAF Veteran, IIM Calcutta alumnus, SCM Expert, offering coaching, consulting, and mentoring for SMEs.']
        ];
        $stSetting = $pdo->prepare("INSERT OR IGNORE INTO site_settings (setting_key, setting_value) VALUES (?, ?)");
        foreach ($settings as $s) {
            $stSetting->execute($s);
        }

        // Seed Profile
        $stProf = $pdo->prepare("INSERT OR IGNORE INTO profile (id, full_name, honorific_title, professional_title, hero_kicker, short_bio, full_bio, portrait_url, resume_url, phone, email, address, experience_years, procurement_scale, credentials_summary, is_active) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)");
        $stProf->execute([
            'Dr. Krishnan Sampath',
            'Prof. (Dr.)',
            'The Business Doctor for SME and Family Business',
            'HELLO, I\'M',
            'Indian Air Force veteran and IIM Calcutta alumnus with 40+ years of multi-domain leadership in corporate supply chain, commercial values up to ₹20,000 Crores, and strategic turnaround for scaling enterprises.',
            "Prof. (Dr.) Krishnan Sampath is an Indian Air Force veteran with over 40 years of multi-domain experience spanning 16 years in the IAF managing complex logistics, defense inventory, and critical strategic procurement, followed by 26 years across the Indian corporate spectrum managing commercial values up to ₹20,000 Crores in the construction, capital equipment, and industrial sectors.\n\nHe holds a Ph.D. in Construction Supply Chain, an MBA, M.Phil, M.A., and is an alumnus of IIM Calcutta (Senior Program) and Fellow of the Indian Institute of Materials Management (IIMM Fellow). Today, as founder of AVS Business Consultants, he is widely recognized as 'The Business Doctor' empowering SMEs, family businesses, and boardrooms to resolve operational bottlenecks, realign resources, and scale sustainably.",
            '/assets/dr-krishnan-sampath.webp',
            '',
            '',
            '',
            'AVS Business Consultants, Chennai, India',
            '40+ Years',
            '₹20,000+ Cr',
            'IAF Veteran & Ph.D | IIM-C Alumnus & IIMM Fellow'
        ]);

        // Seed Navigation
        $navItems = [
            ['Home', '/', 1],
            ['Coaching', '/coaching', 2],
            ['Consulting', '/consulting', 3],
            ['Mentoring', '/mentoring', 4],
            ['Insights', '/insights', 5],
            ['Contact', '/contact', 6],
        ];
        $stNav = $pdo->prepare("INSERT INTO navigation (label, path, sort_order, is_active) VALUES (?, ?, ?, 1)");
        foreach ($navItems as $nav) {
            $stNav->execute($nav);
        }

        // Seed Coaching
        $coachingItems = [
            ['CEO & Founder Strategic Coaching', 'Executive Coaching', 'High-impact 1-on-1 strategic guidance for founders and Managing Directors navigating dynamic market shifts, capital allocation, and executive decision-making.', '3 to 6 Months', 'Founders, Managing Directors, Promoters', 'Clarity in decision-making, executive presence, capital strategy, organizational alignment', 'High Impact', 1],
            ['Next-Gen Family Business Leadership', 'Family Business', 'Empowering second and third-generation successors to bridge generational gaps, assume leadership roles smoothly, and modernize family business operations.', '6 Months Program', 'Next-Gen Family Business Successors & Inheritors', 'Succession readiness, leadership transition, governance frameworks, conflict mitigation', 'Flagship', 2],
            ['Operational Discipline & CxO Performance', 'Leadership Performance', 'Tailored coaching for operational leaders and divisional heads to build rigorous execution habits, KPI tracking, and cross-functional synergy.', '3 Months Immersion', 'COOs, VP Operations, Supply Chain Directors', 'Operational KPIs, supply chain resilience, team accountability, performance measurement', 'Core Operational', 3]
        ];
        $stCoach = $pdo->prepare("INSERT INTO coaching (title, category, description, duration, target_audience, key_deliverables, badge, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)");
        foreach ($coachingItems as $c) {
            $stCoach->execute($c);
        }

        // Seed Consulting
        $consultingItems = [
            ['Organizational Transformation & Resources Realignment', 'Business Transformation', 'Restructuring organizational workflows, cost centers, and departmental capacities to eliminate redundancies, enhance profitability, and optimize workforce performance.', 'Deep diagnostic audit, process re-engineering, structural realignment, milestones review', '20-35% efficiency gains, optimized overheads, streamlined reporting hierarchy', 'Enterprise', 1],
            ['Strategic Sourcing & Supply Chain Optimization', 'Supply Chain Management', 'Drawing from 40+ years in defense and industrial procurement to revamp supplier networks, optimize procurement costs, and mitigate supply disruptions.', 'Total Cost of Ownership (TCO) analysis, responsive bidding, vendor matrix audit, risk hedging', 'Significant procurement savings, resilient vendor partnerships, shortened procurement cycles', 'Core Expertise', 2],
            ['Private Equity & Capital Fund Raising Advisory', 'Financial Advisory', 'Advising high-growth SMEs on financial restructuring, investor pitch readiness, valuation rationale, and navigating private equity / venture capital rounds.', 'Financial health diagnostics, growth trajectory modeling, pitch formulation, investor mediation', 'Institutional capital readiness, sustainable valuation, clear capital deployment roadmap', 'Growth Catalyst', 3],
            ['Construction Project Services (PMC) & CaaS', 'Project Management Consultancy', 'End-to-end Project Management Consultancy (PMC) and Construction As A Service (CaaS) frameworks ensuring timely delivery, cost control, and quality compliance.', 'Earned Value Management, contractual risk assessment, milestone tracking, contractor auditing', 'Zero cost overruns, strict timeline enforcement, regulatory compliance', 'Specialized', 4]
        ];
        $stConsult = $pdo->prepare("INSERT INTO consulting (title, category, description, methodology, expected_outcomes, badge, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)");
        foreach ($consultingItems as $item) {
            $stConsult->execute($item);
        }

        // Seed Mentoring
        $mentoringItems = [
            ['SME Enterprise Mentorship Retainer', 'SME Growth', 'Ongoing executive sounding board and strategic guardianship for SME owners to address real-time business hurdles, market entry, and governance.', 'Business resilience, cash flow stewardship, market positioning, crisis resolution', 'Bi-weekly 90-min sessions + emergency on-call guidance', 'Retainer', 1],
            ['Family Business Governance & Succession Mentoring', 'Family Business', 'Structured advisory for multi-generational family enterprises establishing family constitutions, council charters, and professionalized board oversight.', 'Family constitution, advisory boards, inter-generational harmony, wealth stewardship', 'Monthly council meetings + 1-on-1 successor dialogues', 'Governance', 2],
            ['CxO Leadership & Executive Search Mentoring', 'Executive Advisory', 'Mentoring emerging C-suite executives and advising boards on CxO placement, competency mapping, and leadership onboarding.', 'Executive presence, cross-functional mastery, stakeholder management, strategic vision', 'Personalized developmental roadmap + milestone reviews', 'Leadership', 3]
        ];
        $stMentor = $pdo->prepare("INSERT INTO mentoring (title, category, description, focus_areas, session_format, badge, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)");
        foreach ($mentoringItems as $m) {
            $stMentor->execute($m);
        }

        // Seed Services
        $serviceItems = [
            ['Business Consulting & Transformation', 'Consulting', 'Restructuring organizations, optimizing workflows, and aligning business units for peak profitability and resilience.', 'Comprehensive organizational diagnostics, operational remodeling, cost restructuring, and performance turnaround tailored for SMEs and family-owned enterprises.', 'TrendingUp', 'purple', 1],
            ['Private Equity & Capital Fund Raising', 'Financial Advisory', 'Advisory services connecting growth-stage businesses with venture capital, private equity, and structured credit.', 'Preparing bankable documentation, financial modeling, valuation justification, and strategic negotiation support to fuel capital expansion.', 'DollarSign', 'orange', 2],
            ['Strategic Sourcing & EXIM Advisory', 'Supply Chain', 'International procurement advisory, sourcing from China & global hubs, and resolution of complex EXIM trade disputes.', 'Leveraging 40+ years in logistics and ₹9000+ Cr procurement leadership to secure favorable commercial terms and eliminate trade bottlenecks.', 'Globe', 'pink', 3],
            ['Construction Project Services (PMC)', 'Project Management', 'Project Management Consultancy (PMC) ensuring construction and capital equipment projects meet time, cost, and quality baselines.', 'End-to-end oversight covering bid management, vendor coordination, contractor management, and Construction As A Service (CaaS) paradigms.', 'Building2', 'blue', 4]
        ];
        $stServ = $pdo->prepare("INSERT INTO services (title, category, short_description, full_description, icon_name, color_theme, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)");
        foreach ($serviceItems as $s) {
            $stServ->execute($s);
        }

        // Seed Achievements
        $achievementItems = [
            ['Indian Air Force Service', 'Defense Logistics & Stores', '16+ Yrs', 'IAF Veteran Service', 'Served 16 honorable years in the Indian Air Force managing defense stores, inventory logistics, and strategic procurement.', 'ShieldCheck', 'Defense', 1, 1],
            ['Large Scale Procurement Leadership', 'Capital Equipment & Construction', '₹9,000+ Cr', 'Budgets Managed', 'Directly managed large-scale procurement and supply chain budgets exceeding ₹9,000 Crores across infrastructure and capital equipment.', 'BarChart3', 'Corporate', 1, 2],
            ['SME & Family Business Impact', 'Transformative Engagements', '100+', 'Enterprises Mentored', 'Advised and mentored over a hundred SMEs and family businesses to achieve institutional governance, capital readiness, and operational discipline.', 'Users', 'Advisory', 1, 3],
            ['Academic & Professional Rigor', 'Doctoral & Executive Honors', 'Ph.D & IIM', 'Academic Excellence', 'Ph.D in Construction Supply Chain, Senior Program alumnus of IIM Calcutta, and Fellow of the Indian Institute of Materials Management (IIMM).', 'GraduationCap', 'Academic', 1, 4]
        ];
        $stAch = $pdo->prepare("INSERT INTO achievements (title, subtitle, metric_value, metric_label, description, icon_name, year, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($achievementItems as $ach) {
            $stAch->execute($ach);
        }

        // Seed Testimonials
        $testimonials = [
            ['Rajesh Varma', 'Managing Director', 'Precision Engineering Corp', 'Dr. Krishnan Sampath\'s diagnostic analysis of our manufacturing supply chain uncovered operational leaks we had overlooked for years. His 40 years of defense and corporate logistics brought unmatched clarity to our bottom line.', 5, '', 1, 1],
            ['Anand Kulkarni', 'Second-Generation Promoter', 'Apex Infrastructure Ltd', 'Navigating the transition of leadership in our family enterprise was fraught with differences until Dr. Krishnan came on board. His mentorship established a clear governance charter and empowered the next generation seamlessly.', 5, '', 1, 2],
            ['Suresh Menon', 'Chief Operating Officer', 'South Asian Logistics Ltd', 'Working with Prof. Sampath on strategic sourcing was an eye-opener. His frameworks for responsive bidding and international vendor negotiations saved us significant procurement costs in under six months.', 5, '', 1, 3]
        ];
        $stTest = $pdo->prepare("INSERT INTO testimonials (author_name, designation, company, testimonial_text, rating, avatar_url, is_active, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($testimonials as $t) {
            $stTest->execute($t);
        }

        // Seed Qualifications
        $quals = [
            ['Ph.D.', 'Doctoral Research', 'Construction Supply Chain Management', 'Conferred', 'Advanced empirical research in SCM risk factors and optimization', 1],
            ['Senior Executive Program', 'Indian Institute of Management Calcutta (IIM-C)', 'Executive Business Management', 'Alumnus', 'Strategic leadership, financial frameworks, and organizational dynamics', 2],
            ['Fellow (FIIMM)', 'Indian Institute of Materials Management', 'Materials Management & Procurement', 'Fellow', 'Elected Fellow honoring extraordinary industry contributions', 3],
            ['Master of Business Administration (MBA)', 'Premier University', 'Business Administration & Management', 'Post Graduate', 'Strategic management, corporate finance, operations', 4],
            ['Master of Philosophy (M.Phil)', 'State University', 'Commerce & Management', 'Post Graduate', 'Advanced quantitative research and corporate strategy', 5],
            ['Master of Arts (M.A.)', 'University Department', 'Public Administration & Economics', 'Post Graduate', 'Policy administration and organizational structures', 6]
        ];
        $stQual = $pdo->prepare("INSERT INTO qualifications (degree, institution, field_of_study, year, notes, sort_order) VALUES (?, ?, ?, ?, ?, ?)");
        foreach ($quals as $q) {
            $stQual->execute($q);
        }

        // Seed Experience
        $exps = [
            ['Founder & Principal Consultant', 'AVS Business Consultants', '2015 - Present', 'Advising SMEs, family-owned enterprises, and corporations on business transformation, capital allocation, and supply chain realignments.', 'Transformed 100+ businesses; formulated succession governance frameworks; facilitated strategic sourcing and private equity engagements.', 1],
            ['Honorary Professor of Practice & Visiting Faculty', 'Leading Business Schools & Institutions', '2016 - Present', 'Delivering executive seminars, masterclasses, and corporate workshops on supply chain resilience, CaaS paradigms, and leadership ethics.', 'Mentored thousands of corporate executives, entrepreneurs, and graduate scholars.', 2],
            ['Vice President & Head of Procurement / Supply Chain', 'Leading Construction & Capital Equipment Conglomerates', '2000 - 2015', 'Directed strategic sourcing, procurement operations, and supply chain execution with total budgets crossing ₹9,000 Crores.', 'Reduced procurement lead times by 28%; initiated global sourcing programs in China and East Asia; structured responsive bidding protocols.', 3],
            ['Defense Logistics & Equipment Specialist', 'Indian Air Force', '16 Years of Honorable Service', 'Managed defense equipment, strategic inventories, multi-echelon supply chains, and emergency requisitioning under high-pressure conditions.', 'Commended for outstanding operational discipline, zero-inventory-loss record, and rigorous logistics execution.', 4]
        ];
        $stExp = $pdo->prepare("INSERT INTO experience (role, organization, duration, description, highlights, sort_order) VALUES (?, ?, ?, ?, ?, ?)");
        foreach ($exps as $e) {
            $stExp->execute($e);
        }

        // Seed Publications
        $pubs = [
            ['CaaS (Construction As A Service) – Transforming Modern Infrastructure Delivery', 'Industry Monograph', 'AVS Business Consultants & Industry Journal', '2023', '', 'A comprehensive treatise on shifting fixed-asset heavy construction paradigms into scalable, on-demand operational service ecosystems.', 1],
            ['Risk Factors in Construction Supply Chain Management and Responsive Bidding Frameworks', 'Doctoral Research Paper', 'International SCM Review', '2021', '', 'Empirical analysis of vulnerability drivers in complex construction networks and methodologies for competitive, responsive vendor selection.', 2],
            ['Succession Case Stories in Equipment Rental & Family Enterprises', 'Management Case Study', 'SME Governance Quarterly', '2022', '', 'In-depth case studies detailing governance challenges, generational transition frictions, and sustainable resolution strategies in capital equipment firms.', 3],
            ['Defense Logistics to Corporate Sourcing: Translating Combat-Grade Supply Chain Discipline into Corporate Profitability', 'Whitepaper', 'Supply Chain Digest', '2020', '', 'Distilling 16 years of Indian Air Force logistics rigor into actionable corporate procurement and inventory optimization systems.', 4]
        ];
        $stPub = $pdo->prepare("INSERT INTO publications (title, publication_type, journal_or_publisher, year, link_url, summary, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)");
        foreach ($pubs as $p) {
            $stPub->execute($p);
        }

        // Seed Blog Categories
        $cats = [
            [1, 'Supply Chain & SCM', 'supply-chain-scm'],
            [2, 'Family Business & Governance', 'family-business-governance'],
            [3, 'Leadership & Strategy', 'leadership-strategy'],
            [4, 'Capital & Investment', 'capital-investment']
        ];
        $stCat = $pdo->prepare("INSERT OR IGNORE INTO blog_categories (id, name, slug) VALUES (?, ?, ?)");
        foreach ($cats as $cat) {
            $stCat->execute($cat);
        }

        // Seed Blog Posts
        $posts = [
            [
                1,
                'CaaS (Construction As A Service): How Modern Enterprises Are Rewriting Capital Costs',
                'caas-construction-as-a-service',
                'Explore how shifting from ownership to service paradigms in equipment and construction is transforming cash flow and risk profiles for modern enterprises.',
                "Traditional construction and heavy infrastructure models have perpetually struggled with crushing capital expenditure, depreciating assets, and erratic equipment utilization rates.\n\nIn this analytical breakdown, Prof. (Dr.) Krishnan Sampath introduces the 'Construction As A Service' (CaaS) model. By unbundling capital ownership from project execution, developers and contractors convert massive fixed liabilities into predictable operational expenses.\n\nKey pillars of the CaaS model include:\n1. On-Demand Heavy Equipment Fleets managed under uptime SLAs.\n2. Shared SCM Warehousing near high-density construction corridors.\n3. Digital tracking of procurement metrics to prevent idle labor and downtime.\n\nAdopting CaaS principles empowers SMEs to bid competitively for government and mega-infrastructure tenders without over-leveraging balance sheets.",
                '',
                'Prof. (Dr.) Krishnan Sampath',
                '2024-03-15',
                1,
                142
            ],
            [
                2,
                'Navigating the Generational Bridge: Succession Case Stories in Family Businesses',
                'navigating-generational-bridge-succession-family-businesses',
                'Examining the emotional and operational crossroads when legacy founders hand leadership over to Gen-2 and Gen-3 executives.',
                "Over 70% of family enterprises struggle or falter during the first generational transition. The friction rarely arises from market dynamics—it almost invariably stems from unwritten expectations, role ambiguities, and conflicting leadership philosophies between senior founders and dynamic younger inheritors.\n\nThrough real case studies from Dr. Sampath’s consulting assignments across South India, this article examines:\n- How to draft a practical Family Constitution that separates family emotion from corporate decision-making.\n- Establishing an Independent Advisory Board to provide objective guidance.\n- Structuring progressive authority transfer: giving successors operational autonomy before boardroom control.\n\nWith structured mentorship, generational diversity becomes an enterprise's greatest competitive advantage rather than its breaking point.",
                '',
                'Prof. (Dr.) Krishnan Sampath',
                '2024-02-10',
                1,
                198
            ],
            [
                1,
                'Mitigating Risk Factors in Construction Supply Chains Through Responsive Bidding',
                'mitigating-risk-factors-construction-supply-chains',
                'A strategic guide for contractors and procurement heads on hedging commodity volatility and building resilient contractor matrices.',
                "Construction projects across India routinely suffer 20% to 50% cost overruns primarily due to unhedged supply chain volatility in steel, cement, specialized aggregates, and equipment imports.\n\nDr. Sampath draws upon his Ph.D. research to outline actionable mitigation steps:\n1. Index-Linked Contracting: Shielding both suppliers and developers from raw material spikes.\n2. Responsive Vendor Bidding: Evaluating suppliers not solely on lowest unit rate (L1), but on reliability coefficients and balance sheet strength.\n3. Buffer Strategy & Dual-Sourcing: Ensuring uninterrupted supply for critical path milestones.\n\nImplementing disciplined procurement governance is the single most decisive factor separating profitable infrastructure projects from stalled liabilities.",
                '',
                'Prof. (Dr.) Krishnan Sampath',
                '2024-01-22',
                1,
                115
            ]
        ];
        $stPost = $pdo->prepare("INSERT OR IGNORE INTO blog_posts (category_id, title, slug, excerpt, content, cover_image, author, published_at, is_published, views) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($posts as $post) {
            $stPost->execute($post);
        }

        // Seed Contact Messages
        $msgs = [
            ['Vikramaditya Rao', 'v.rao@sterlinginfra.com', '+91 98840 99887', 'Strategic Consulting Inquiry for EPC Company', 'Dear Dr. Sampath, we are looking for your guidance in restructuring our procurement protocols and exploring CaaS for our new airport terminal project.', 1, '2024-03-20 10:15:00'],
            ['Kavitha Sundaram', 'kavitha@sundaramtextiles.in', '+91 94432 11223', 'Family Business Succession Planning', 'We are a 45-year-old textile enterprise based in Coimbatore preparing for third-generation succession. We would like to schedule an introductory consultation with you.', 0, '2024-03-24 14:30:00']
        ];
        $stMsg = $pdo->prepare("INSERT INTO contact_messages (full_name, email, phone, subject, message, is_read, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)");
        foreach ($msgs as $msg) {
            $stMsg->execute($msg);
        }

        // Seed Social Links
        $links = [
            ['LinkedIn', 'https://www.linkedin.com/in/prof-dr-krishnan-sampath-74070717/', 'Linkedin', 1],
            ['Email', 'mailto:contact@drkrishnansampath.in', 'Mail', 2],
            ['Website', 'https://drkrishnansampath.in/', 'Globe', 3],
            ['Phone', 'tel:+919840012345', 'Phone', 4]
        ];
        $stLink = $pdo->prepare("INSERT INTO social_links (platform, url, icon_name, sort_order, is_active) VALUES (?, ?, ?, ?, 1)");
        foreach ($links as $link) {
            $stLink->execute($link);
        }
    }
}
