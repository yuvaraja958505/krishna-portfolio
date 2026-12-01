-- ========================================================
-- Database Schema for Dr. Krishnan Sampath Portfolio
-- Compatible with Live Production: u910074219_krishnan_db
-- ========================================================

-- 1. Admin Users Table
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

-- Default Admin User: admin / admin123
INSERT INTO `admin_users` (`username`, `email`, `password_hash`, `full_name`, `role`)
VALUES ('admin', 'admin@drkrishnansampath.in', '$2y$10$i/cXiVfd0EfFx5mP.lk3J.6BGAjxw1oazCDfr9n9Xwdh7IVXh7DDy', 'Administrator', 'admin')
ON DUPLICATE KEY UPDATE `username`=`username`;

-- 2. Site Settings Table
CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `setting_key` VARCHAR(100) NOT NULL UNIQUE,
  `setting_value` TEXT,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `site_settings` (`setting_key`, `setting_value`) VALUES
('site_title', 'Prof. (Dr.) Krishnan Sampath | The Business Doctor for SME and Family Business'),
('logo_text', 'Dr. Krishnan Sampath'),
('logo_tagline', 'The Business Doctor'),
('contact_email', 'skrishphd@gmail.com'),
('secondary_email', 'eandtcpl@gmail.com'),
('contact_phone', ''),
('contact_address', 'AVS Business Consultants, Chennai, India'),
('cta_button_text', "Let's Connect"),
('footer_copyright', '© 2026 Prof. (Dr.) Krishnan Sampath. All rights reserved.'),
('footer_bio', 'Prof. (Dr.) Krishnan Sampath is an Indian Air Force veteran, IIM Calcutta alumnus, and IIMM Fellow guiding SMEs and family enterprises to strategic excellence.'),
('meta_description', 'Official portfolio of Prof. (Dr.) Krishnan Sampath - Business Doctor, IAF Veteran, IIM Calcutta alumnus, SCM Expert, offering coaching, consulting, and mentoring for SMEs.')
ON DUPLICATE KEY UPDATE `setting_key`=`setting_key`;

-- 3. Profile Table
CREATE TABLE IF NOT EXISTS `profile` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(100) NOT NULL,
  `honorific_title` VARCHAR(50) DEFAULT 'Prof. (Dr.)',
  `professional_title` VARCHAR(150) NOT NULL,
  `hero_kicker` VARCHAR(100) DEFAULT 'HELLO, I\'M',
  `short_bio` TEXT NOT NULL,
  `full_bio` LONGTEXT NOT NULL,
  `portrait_url` VARCHAR(255) DEFAULT '/assets/dr-krishnan-sampath.webp',
  `resume_url` VARCHAR(255) DEFAULT '',
  `phone` VARCHAR(50) DEFAULT '',
  `email` VARCHAR(100) DEFAULT '',
  `address` VARCHAR(200) DEFAULT 'AVS Business Consultants, Chennai, India',
  `experience_years` VARCHAR(50) DEFAULT '40+ Years',
  `procurement_scale` VARCHAR(50) DEFAULT '₹20,000+ Cr',
  `credentials_summary` VARCHAR(150) DEFAULT 'IAF Veteran & Ph.D | IIM-C Alumnus & IIMM Fellow',
  `is_active` TINYINT(1) DEFAULT 1,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `profile` (`id`, `full_name`, `honorific_title`, `professional_title`, `hero_kicker`, `short_bio`, `full_bio`, `portrait_url`, `resume_url`, `phone`, `email`, `address`, `experience_years`, `procurement_scale`, `credentials_summary`, `is_active`)
VALUES (
  1,
  'Dr. Krishnan Sampath',
  'Prof. (Dr.)',
  'The Business Doctor for SME and Family Business',
  'HELLO, I\'M',
  'Indian Air Force veteran and IIM Calcutta alumnus with 40+ years of multi-domain leadership in corporate supply chain, commercial values up to ₹20,000 Crores, and strategic turnaround for scaling enterprises.',
  'Prof. (Dr.) Krishnan Sampath is an Indian Air Force veteran with over 40 years of multi-domain experience spanning 16 years in the IAF managing complex logistics, defense inventory, and critical strategic procurement, followed by 26 years across the Indian corporate spectrum managing commercial values up to ₹20,000 Crores in the construction, capital equipment, and industrial sectors.\n\nHe holds a Ph.D. in Construction Supply Chain, an MBA, M.Phil, M.A., and is an alumnus of IIM Calcutta (Senior Program) and Fellow of the Indian Institute of Materials Management (IIMM Fellow). Today, as founder of AVS Business Consultants, he is widely recognized as "The Business Doctor" empowering SMEs, family businesses, and boardrooms to resolve operational bottlenecks, realign resources, and scale sustainably.',
  '/assets/dr-krishnan-sampath.webp',
  '',
  '',
  'skrishphd@gmail.com',
  'AVS Business Consultants, Chennai, India',
  '40+ Years',
  '₹20,000+ Cr',
  'IAF Veteran & Ph.D | IIM-C Alumnus & IIMM Fellow',
  1
) ON DUPLICATE KEY UPDATE `full_name`=VALUES(`full_name`);

-- 4. Navigation Table
CREATE TABLE IF NOT EXISTS `navigation` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `label` VARCHAR(50) NOT NULL,
  `path` VARCHAR(100) NOT NULL,
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `navigation` (`label`, `path`, `sort_order`, `is_active`) VALUES
('Home', '/', 1, 1),
('Coaching', '/coaching', 2, 1),
('Consulting', '/consulting', 3, 1),
('Mentoring', '/mentoring', 4, 1),
('Insights', '/insights', 5, 1),
('Contact', '/contact', 6, 1);

-- 5. Coaching Table
CREATE TABLE IF NOT EXISTS `coaching` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `category` VARCHAR(100) DEFAULT 'Executive Coaching',
  `description` TEXT NOT NULL,
  `duration` VARCHAR(100) DEFAULT '3 - 6 Months Engagement',
  `target_audience` VARCHAR(255) NOT NULL,
  `key_deliverables` TEXT,
  `badge` VARCHAR(50) DEFAULT 'Strategic Leadership',
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `coaching` (`title`, `category`, `description`, `duration`, `target_audience`, `key_deliverables`, `badge`, `sort_order`, `is_active`) VALUES
('CEO & Founder Strategic Coaching', 'Executive Coaching', 'High-impact 1-on-1 strategic guidance for founders and Managing Directors navigating dynamic market shifts, capital allocation, and executive decision-making.', '3 to 6 Months', 'Founders, Managing Directors, Promoters', 'Clarity in decision-making, executive presence, capital strategy, organizational alignment', 'High Impact', 1, 1),
('Next-Gen Family Business Leadership', 'Family Business', 'Empowering second and third-generation successors to bridge generational gaps, assume leadership roles smoothly, and modernize family business operations.', '6 Months Program', 'Next-Gen Family Business Successors & Inheritors', 'Succession readiness, leadership transition, governance frameworks, conflict mitigation', 'Flagship', 2, 1),
('Operational Discipline & CxO Performance', 'Leadership Performance', 'Tailored coaching for operational leaders and divisional heads to build rigorous execution habits, KPI tracking, and cross-functional synergy.', '3 Months Immersion', 'COOs, VP Operations, Supply Chain Directors', 'Operational KPIs, supply chain resilience, team accountability, performance measurement', 'Core Operational', 3, 1);

-- 6. Consulting Table
CREATE TABLE IF NOT EXISTS `consulting` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `category` VARCHAR(100) DEFAULT 'Organizational Consulting',
  `description` TEXT NOT NULL,
  `methodology` TEXT,
  `expected_outcomes` TEXT,
  `badge` VARCHAR(50) DEFAULT 'Advisory',
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `consulting` (`title`, `category`, `description`, `methodology`, `expected_outcomes`, `badge`, `sort_order`, `is_active`) VALUES
('Organizational Transformation & Resources Realignment', 'Business Transformation', 'Restructuring organizational workflows, cost centers, and departmental capacities to eliminate redundancies, enhance profitability, and optimize workforce performance.', 'Deep diagnostic audit, process re-engineering, structural realignment, milestones review', '20-35% efficiency gains, optimized overheads, streamlined reporting hierarchy', 'Enterprise', 1, 1),
('Strategic Sourcing & Supply Chain Optimization', 'Supply Chain Management', 'Drawing from 40+ years in defense and industrial procurement to revamp supplier networks, optimize procurement costs, and mitigate supply disruptions.', 'Total Cost of Ownership (TCO) analysis, responsive bidding, vendor matrix audit, risk hedging', 'Significant procurement savings, resilient vendor partnerships, shortened procurement cycles', 'Core Expertise', 2, 1),
('Private Equity & Capital Fund Raising Advisory', 'Financial Advisory', 'Advising high-growth SMEs on financial restructuring, investor pitch readiness, valuation rationale, and navigating private equity / venture capital rounds.', 'Financial health diagnostics, growth trajectory modeling, pitch formulation, investor mediation', 'Institutional capital readiness, sustainable valuation, clear capital deployment roadmap', 'Growth Catalyst', 3, 1),
('Construction Project Services (PMC) & CaaS', 'Project Management Consultancy', 'End-to-end Project Management Consultancy (PMC) and Construction As A Service (CaaS) frameworks ensuring timely delivery, cost control, and quality compliance.', 'Earned Value Management, contractual risk assessment, milestone tracking, contractor auditing', 'Zero cost overruns, strict timeline enforcement, regulatory compliance', 'Specialized', 4, 1);

-- 7. Mentoring Table
CREATE TABLE IF NOT EXISTS `mentoring` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `category` VARCHAR(100) DEFAULT 'Corporate Mentorship',
  `description` TEXT NOT NULL,
  `focus_areas` TEXT,
  `session_format` VARCHAR(100) DEFAULT 'Bi-weekly Sessions + On-Call Advisory',
  `badge` VARCHAR(50) DEFAULT 'Continuous Mentorship',
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `mentoring` (`title`, `category`, `description`, `focus_areas`, `session_format`, `badge`, `sort_order`, `is_active`) VALUES
('SME Enterprise Mentorship Retainer', 'SME Growth', 'Ongoing executive sounding board and strategic guardianship for SME owners to address real-time business hurdles, market entry, and governance.', 'Business resilience, cash flow stewardship, market positioning, crisis resolution', 'Bi-weekly 90-min sessions + emergency on-call guidance', 'Retainer', 1, 1),
('Family Business Governance & Succession Mentoring', 'Family Business', 'Structured advisory for multi-generational family enterprises establishing family constitutions, council charters, and professionalized board oversight.', 'Family constitution, advisory boards, inter-generational harmony, wealth stewardship', 'Monthly council meetings + 1-on-1 successor dialogues', 'Governance', 2, 1),
('CxO Leadership & Executive Search Mentoring', 'Executive Advisory', 'Mentoring emerging C-suite executives and advising boards on CxO placement, competency mapping, and leadership onboarding.', 'Executive presence, cross-functional mastery, stakeholder management, strategic vision', 'Personalized developmental roadmap + milestone reviews', 'Leadership', 3, 1);

-- 8. Services Table (For Home & Services Sections)
CREATE TABLE IF NOT EXISTS `services` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `short_description` VARCHAR(255) NOT NULL,
  `full_description` TEXT,
  `icon_name` VARCHAR(50) DEFAULT 'Briefcase',
  `color_theme` VARCHAR(50) DEFAULT 'orange',
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `services` (`title`, `category`, `short_description`, `full_description`, `icon_name`, `color_theme`, `sort_order`, `is_active`) VALUES
('Business Consulting & Transformation', 'Consulting', 'Restructuring organizations, optimizing workflows, and aligning business units for peak profitability and resilience.', 'Comprehensive organizational diagnostics, operational remodeling, cost restructuring, and performance turnaround tailored for SMEs and family-owned enterprises.', 'TrendingUp', 'purple', 1, 1),
('Private Equity & Capital Fund Raising', 'Financial Advisory', 'Advisory services connecting growth-stage businesses with venture capital, private equity, and structured credit.', 'Preparing bankable documentation, financial modeling, valuation justification, and strategic negotiation support to fuel capital expansion.', 'DollarSign', 'orange', 2, 1),
('Strategic Sourcing & EXIM Advisory', 'Supply Chain', 'International procurement advisory, sourcing from China & global hubs, and resolution of complex EXIM trade disputes.', 'Leveraging 40+ years in logistics and ₹9000+ Cr procurement leadership to secure favorable commercial terms and eliminate trade bottlenecks.', 'Globe', 'pink', 3, 1),
('Construction Project Services (PMC)', 'Project Management', 'Project Management Consultancy (PMC) ensuring construction and capital equipment projects meet time, cost, and quality baselines.', 'End-to-end oversight covering bid management, vendor coordination, contractor management, and Construction As A Service (CaaS) paradigms.', 'Building2', 'blue', 4, 1);

-- 9. Achievements Table
CREATE TABLE IF NOT EXISTS `achievements` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `subtitle` VARCHAR(100),
  `metric_value` VARCHAR(50) NOT NULL,
  `metric_label` VARCHAR(100) NOT NULL,
  `description` TEXT,
  `icon_name` VARCHAR(50) DEFAULT 'Award',
  `year` VARCHAR(20) DEFAULT '',
  `is_featured` TINYINT(1) DEFAULT 1,
  `sort_order` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `achievements` (`title`, `subtitle`, `metric_value`, `metric_label`, `description`, `icon_name`, `year`, `is_featured`, `sort_order`) VALUES
('Indian Air Force Service', 'Defense Logistics & Stores', '16+ Yrs', 'IAF Veteran Service', 'Served 16 honorable years in the Indian Air Force managing defense stores, inventory logistics, and strategic procurement.', 'ShieldCheck', 'Defense', 1, 1),
('Large Scale Procurement Leadership', 'Capital Equipment & Construction', '₹20,000+ Cr', 'Budgets Managed', 'Directly managed large-scale procurement and supply chain budgets up to ₹20,000 Crores across infrastructure and capital equipment.', 'BarChart3', 'Corporate', 1, 2),
('SME & Family Business Impact', 'Transformative Engagements', '100+', 'Enterprises Mentored', 'Advised and mentored over a hundred SMEs and family businesses to achieve institutional governance, capital readiness, and operational discipline.', 'Users', 'Advisory', 1, 3),
('Academic & Professional Rigor', 'Doctoral & Executive Honors', 'Ph.D & IIM', 'Academic Excellence', 'Ph.D in Construction Supply Chain, Senior Program alumnus of IIM Calcutta, and Fellow of the Indian Institute of Materials Management (IIMM Fellow).', 'GraduationCap', 'Academic', 1, 4);

-- 10. Testimonials Table
CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `author_name` VARCHAR(100) NOT NULL,
  `designation` VARCHAR(100) NOT NULL,
  `company` VARCHAR(120),
  `testimonial_text` TEXT NOT NULL,
  `rating` INT DEFAULT 5,
  `avatar_url` VARCHAR(255) DEFAULT '',
  `is_active` TINYINT(1) DEFAULT 1,
  `sort_order` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `testimonials` (`author_name`, `designation`, `company`, `testimonial_text`, `rating`, `avatar_url`, `is_active`, `sort_order`) VALUES
('Rajesh Varma', 'Managing Director', 'Precision Engineering Corp', 'Dr. Krishnan Sampath\'s diagnostic analysis of our manufacturing supply chain uncovered operational leaks we had overlooked for years. His 40 years of defense and corporate logistics brought unmatched clarity to our bottom line.', 5, '', 1, 1),
('Anand Kulkarni', 'Second-Generation Promoter', 'Apex Infrastructure Ltd', 'Navigating the transition of leadership in our family enterprise was fraught with differences until Dr. Krishnan came on board. His mentorship established a clear governance charter and empowered the next generation seamlessly.', 5, '', 1, 2),
('Suresh Menon', 'Chief Operating Officer', 'South Asian Logistics Ltd', 'Working with Prof. Sampath on strategic sourcing was an eye-opener. His frameworks for responsive bidding and international vendor negotiations saved us significant procurement costs in under six months.', 5, '', 1, 3);

-- 11. Qualifications Table
CREATE TABLE IF NOT EXISTS `qualifications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `degree` VARCHAR(100) NOT NULL,
  `institution` VARCHAR(150) NOT NULL,
  `field_of_study` VARCHAR(150) NOT NULL,
  `year` VARCHAR(50),
  `notes` VARCHAR(255),
  `sort_order` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `qualifications` (`degree`, `institution`, `field_of_study`, `year`, `notes`, `sort_order`) VALUES
('Ph.D.', 'Doctoral Research', 'Construction Supply Chain Management', 'Conferred', 'Advanced empirical research in SCM risk factors and optimization', 1),
('Senior Executive Program', 'Indian Institute of Management Calcutta (IIM-C)', 'Executive Business Management', 'Alumnus', 'Strategic leadership, financial frameworks, and organizational dynamics', 2),
('Fellow (IIMM Fellow)', 'Indian Institute of Materials Management', 'Materials Management & Procurement', 'Fellow', 'Elected Fellow honoring extraordinary industry contributions', 3),
('Master of Business Administration (MBA)', 'Premier University', 'Business Administration & Management', 'Post Graduate', 'Strategic management, corporate finance, operations', 4),
('Master of Philosophy (M.Phil)', 'State University', 'Commerce & Management', 'Post Graduate', 'Advanced quantitative research and corporate strategy', 5),
('Master of Arts (M.A.)', 'University Department', 'Public Administration & Economics', 'Post Graduate', 'Policy administration and organizational structures', 6);

-- 12. Experience Table
CREATE TABLE IF NOT EXISTS `experience` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `role` VARCHAR(120) NOT NULL,
  `organization` VARCHAR(150) NOT NULL,
  `duration` VARCHAR(100) NOT NULL,
  `description` TEXT NOT NULL,
  `highlights` TEXT,
  `sort_order` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `experience` (`role`, `organization`, `duration`, `description`, `highlights`, `sort_order`) VALUES
('Founder & Principal Consultant', 'AVS Business Consultants', '2015 - Present', 'Advising SMEs, family-owned enterprises, and corporations on business transformation, capital allocation, and supply chain realignments.', 'Transformed 100+ businesses; formulated succession governance frameworks; facilitated strategic sourcing and private equity engagements.', 1),
('Honorary Professor of Practice & Visiting Faculty', 'Leading Business Schools & Institutions', '2016 - Present', 'Delivering executive seminars, masterclasses, and corporate workshops on supply chain resilience, CaaS paradigms, and leadership ethics.', 'Mentored thousands of corporate executives, entrepreneurs, and graduate scholars.', 2),
('Vice President & Head of Procurement / Supply Chain', 'Leading Construction & Capital Equipment Conglomerates', '2000 - 2015', 'Directed strategic sourcing, procurement operations, and supply chain execution with total budgets crossing ₹20,000 Crores.', 'Reduced procurement lead times by 28%; initiated global sourcing programs in China and East Asia; structured responsive bidding protocols.', 3),
('Defense Logistics & Equipment Specialist', 'Indian Air Force', '16 Years of Honorable Service', 'Managed defense equipment, strategic inventories, multi-echelon supply chains, and emergency requisitioning under high-pressure conditions.', 'Commended for outstanding operational discipline, zero-inventory-loss record, and rigorous logistics execution.', 4);

-- 13. Publications Table
CREATE TABLE IF NOT EXISTS `publications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `publication_type` VARCHAR(100) DEFAULT 'Research Article',
  `journal_or_publisher` VARCHAR(150),
  `year` VARCHAR(20),
  `link_url` VARCHAR(255) DEFAULT '',
  `summary` TEXT,
  `sort_order` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `publications` (`title`, `publication_type`, `journal_or_publisher`, `year`, `link_url`, `summary`, `sort_order`) VALUES
('CaaS (Construction As A Service) – Transforming Modern Infrastructure Delivery', 'Industry Monograph', 'AVS Business Consultants & Industry Journal', '2023', '', 'A comprehensive treatise on shifting fixed-asset heavy construction paradigms into scalable, on-demand operational service ecosystems.', 1),
('Risk Factors in Construction Supply Chain Management and Responsive Bidding Frameworks', 'Doctoral Research Paper', 'International SCM Review', '2021', '', 'Empirical analysis of vulnerability drivers in complex construction networks and methodologies for competitive, responsive vendor selection.', 2),
('Succession Case Stories in Equipment Rental & Family Enterprises', 'Management Case Study', 'SME Governance Quarterly', '2022', '', 'In-depth case studies detailing governance challenges, generational transition frictions, and sustainable resolution strategies in capital equipment firms.', 3),
('Defense Logistics to Corporate Sourcing: Translating Combat-Grade Supply Chain Discipline into Corporate Profitability', 'Whitepaper', 'Supply Chain Digest', '2020', '', 'Distilling 16 years of Indian Air Force logistics rigor into actionable corporate procurement and inventory optimization systems.', 4);

-- 14. Blog Categories Table
CREATE TABLE IF NOT EXISTS `blog_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL UNIQUE,
  `slug` VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `blog_categories` (`id`, `name`, `slug`) VALUES
(1, 'Supply Chain & SCM', 'supply-chain-scm'),
(2, 'Family Business & Governance', 'family-business-governance'),
(3, 'Leadership & Strategy', 'leadership-strategy'),
(4, 'Capital & Investment', 'capital-investment')
ON DUPLICATE KEY UPDATE `name`=`name`;

-- 15. Blog Posts Table
CREATE TABLE IF NOT EXISTS `blog_posts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT DEFAULT 1,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `excerpt` TEXT NOT NULL,
  `content` LONGTEXT NOT NULL,
  `cover_image` VARCHAR(255) DEFAULT '',
  `author` VARCHAR(100) DEFAULT 'Prof. (Dr.) Krishnan Sampath',
  `published_at` DATE DEFAULT (CURRENT_DATE),
  `is_published` TINYINT(1) DEFAULT 1,
  `views` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `blog_categories`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `blog_posts` (`category_id`, `title`, `slug`, `excerpt`, `content`, `cover_image`, `author`, `published_at`, `is_published`, `views`) VALUES
(1, 'CaaS (Construction As A Service): How Modern Enterprises Are Rewriting Capital Costs', 'caas-construction-as-a-service', 'Explore how shifting from ownership to service paradigms in equipment and construction is transforming cash flow and risk profiles for modern enterprises.', 'Traditional construction and heavy infrastructure models have perpetually struggled with crushing capital expenditure, depreciating assets, and erratic equipment utilization rates.\n\nIn this analytical breakdown, Prof. (Dr.) Krishnan Sampath introduces the "Construction As A Service" (CaaS) model. By unbundling capital ownership from project execution, developers and contractors convert massive fixed liabilities into predictable operational expenses.\n\nKey pillars of the CaaS model include:\n1. On-Demand Heavy Equipment Fleets managed under uptime SLAs.\n2. Shared SCM Warehousing near high-density construction corridors.\n3. Digital tracking of procurement metrics to prevent idle labor and downtime.\n\nAdopting CaaS principles empowers SMEs to bid competitively for government and mega-infrastructure tenders without over-leveraging balance sheets.', '/assets/blog-caas.jpg', 'Prof. (Dr.) Krishnan Sampath', '2024-03-15', 1, 142),
(1, 'Mitigating Risk Factors in Construction Supply Chains Through Responsive Bidding', 'mitigating-risk-factors-construction-supply-chains', 'A strategic guide for contractors and procurement heads on hedging commodity volatility and building resilient contractor matrices.', 'Construction projects across India routinely suffer 20% to 50% cost overruns primarily due to unhedged supply chain volatility in steel, cement, specialized aggregates, and equipment imports.\n\nDr. Sampath draws upon his Ph.D. research to outline actionable mitigation steps:\n1. Index-Linked Contracting: Shielding both suppliers and developers from raw material spikes.\n2. Responsive Vendor Bidding: Evaluating suppliers not solely on lowest unit rate (L1), but on reliability coefficients and balance sheet strength.\n3. Buffer Strategy & Dual-Sourcing: Ensuring uninterrupted supply for critical path milestones.\n\nImplementing disciplined procurement governance is the single most decisive factor separating profitable infrastructure projects from stalled liabilities.', '/assets/blog-supply-chain.jpg', 'Prof. (Dr.) Krishnan Sampath', '2024-01-22', 1, 115);

-- 16. Contact Messages Table
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(50),
  `subject` VARCHAR(200),
  `message` TEXT NOT NULL,
  `is_read` TINYINT(1) DEFAULT 0,
  `ip_address` VARCHAR(50),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `contact_messages` (`full_name`, `email`, `phone`, `subject`, `message`, `is_read`, `created_at`) VALUES
('Vikramaditya Rao', 'v.rao@sterlinginfra.com', '+91 98840 99887', 'Strategic Consulting Inquiry for EPC Company', 'Dear Dr. Sampath, we are looking for your guidance in restructuring our procurement protocols and exploring CaaS for our new airport terminal project.', 1, '2024-03-20 10:15:00'),
('Kavitha Sundaram', 'kavitha@sundaramtextiles.in', '+91 94432 11223', 'Family Business Succession Planning', 'We are a 45-year-old textile enterprise based in Coimbatore preparing for third-generation succession. We would like to schedule an introductory consultation with you.', 0, '2024-03-24 14:30:00');

-- 17. Social Links Table
CREATE TABLE IF NOT EXISTS `social_links` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `platform` VARCHAR(50) NOT NULL,
  `url` VARCHAR(255) NOT NULL,
  `icon_name` VARCHAR(50) NOT NULL,
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `social_links` (`platform`, `url`, `icon_name`, `sort_order`, `is_active`) VALUES
('LinkedIn', 'https://www.linkedin.com/in/krishsam?utm_source=share_via&utm_content=profile&utm_medium=member_android', 'Linkedin', 1, 1),
('YouTube', 'https://youtube.com/@ithebusinessdoctor?si=ab4pmugp3ELi6Boy', 'Youtube', 2, 1),
('Email (Primary)', 'mailto:skrishphd@gmail.com', 'Mail', 3, 1),
('Email (Secondary)', 'mailto:eandtcpl@gmail.com', 'Mail', 4, 1),
('Website', 'https://drkrishnansampath.in/', 'Globe', 5, 1);

-- 18. Media Library Table
CREATE TABLE IF NOT EXISTS `media_library` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `file_name` VARCHAR(255) NOT NULL,
  `file_path` VARCHAR(255) NOT NULL,
  `file_type` VARCHAR(50),
  `file_size` INT DEFAULT 0,
  `uploaded_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 19. Keynotes & Media Table
CREATE TABLE IF NOT EXISTS `keynotes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) DEFAULT 'Keynote Address',
  `duration` VARCHAR(50) DEFAULT 'Executive Masterclass',
  `event_date` VARCHAR(100) DEFAULT 'National Conclave',
  `description` TEXT NOT NULL,
  `youtube_url` VARCHAR(255) DEFAULT '',
  `youtube_id` VARCHAR(100) DEFAULT 'dQw4w9WgXcQ',
  `channel_url` VARCHAR(255) DEFAULT 'https://www.youtube.com',
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `keynotes` (`title`, `category`, `duration`, `event_date`, `description`, `youtube_url`, `youtube_id`, `channel_url`, `sort_order`, `is_active`) VALUES
('Strategic Supply Chain Realignment & SCM Leadership', 'Keynote Address', 'Executive Masterclass', 'National SCM Conclave', 'Addressing national industry leaders and enterprise founders on optimizing capital budgets, responsive vendor matrices, and mitigating supply disruption.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ', 'https://www.youtube.com', 1, 1),
('The Business Doctor: Resolving Operational Logjams in SMEs', 'Panel Conclave', '45 Mins', 'Enterprise Growth Summit', 'Distilling four decades of corporate and military execution into tactical roadmaps for family business succession and enterprise scaling.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ', 'https://www.youtube.com', 2, 1),
('16 Years in IAF to Executive Boardrooms: The Discipline Framework', 'Leadership Lecture', '35 Mins', 'IIM Alumni Leadership Series', 'Translating combat-grade defense inventory discipline and critical procurement into boardroom governance and sustained enterprise profitability.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ', 'https://www.youtube.com', 3, 1);


