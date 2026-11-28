
-- ==========================================
-- UNIVERSITY TIMETABLE MANAGEMENT SYSTEM
-- MEMBER 4: DATABASE DEVELOPMENT
-- GROUP A: BASIC INFORMATION
-- ==========================================

USE university_timetable;

-- 1. DEPARTMENTS
CREATE TABLE IF NOT EXISTS departments (
    department_id INT AUTO_INCREMENT PRIMARY KEY,
    department_name VARCHAR(150) NOT NULL,
    department_code VARCHAR(20) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. TEACHERS
CREATE TABLE IF NOT EXISTS teachers (
    teacher_id INT AUTO_INCREMENT PRIMARY KEY,
    department_id INT NOT NULL,
    employee_no VARCHAR(30) NOT NULL UNIQUE,
    teacher_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE,
    phone VARCHAR(20),
    designation VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_teacher_department
    FOREIGN KEY (department_id)
    REFERENCES departments(department_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 3. SEMESTERS
CREATE TABLE IF NOT EXISTS semesters (
    semester_id INT AUTO_INCREMENT PRIMARY KEY,
    department_id INT NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    semester_number TINYINT NOT NULL,
    start_date DATE,
    end_date DATE,
    status ENUM('active', 'completed', 'upcoming')
    DEFAULT 'upcoming',

    CONSTRAINT fk_semester_department
    FOREIGN KEY (department_id)
    REFERENCES departments(department_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    UNIQUE (department_id, academic_year, semester_number)
) ENGINE=InnoDB;

-- 4. SUBJECTS
CREATE TABLE IF NOT EXISTS subjects (
    subject_id INT AUTO_INCREMENT PRIMARY KEY,
    department_id INT NOT NULL,
    subject_code VARCHAR(30) NOT NULL UNIQUE,
    subject_name VARCHAR(150) NOT NULL,
    credit_hours TINYINT NOT NULL DEFAULT 3,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_subject_department
    FOREIGN KEY (department_id)
    REFERENCES departments(department_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 5. ROOMS
CREATE TABLE IF NOT EXISTS rooms (
    room_id INT AUTO_INCREMENT PRIMARY KEY,
    department_id INT NULL,
    room_number VARCHAR(30) NOT NULL,
    building_name VARCHAR(100),
    room_type ENUM('classroom', 'lab', 'lecture_hall')
    DEFAULT 'classroom',
    capacity INT NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,

    CONSTRAINT fk_room_department
    FOREIGN KEY (department_id)
    REFERENCES departments(department_id)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    UNIQUE (building_name, room_number)
) ENGINE=InnoDB;




-- ==========================================
-- GROUP B: TEACHER ALLOCATION & AVAILABILITY
-- ==========================================

USE university_timetable;

-- 6. TEACHER SUBJECT ALLOCATION
CREATE TABLE IF NOT EXISTS teacher_subject_allocation (
    allocation_id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NULL,
    subject_id INT NOT NULL,
    semester_id INT NOT NULL,
    section_name VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_allocation_teacher
    FOREIGN KEY (teacher_id)
    REFERENCES teachers(teacher_id)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    CONSTRAINT fk_allocation_subject
    FOREIGN KEY (subject_id)
    REFERENCES subjects(subject_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_allocation_semester
    FOREIGN KEY (semester_id)
    REFERENCES semesters(semester_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;


-- 7. TEACHER AVAILABILITY
CREATE TABLE IF NOT EXISTS teacher_availability (
    availability_id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NOT NULL,
    day_of_week ENUM(
        'Monday', 'Tuesday', 'Wednesday',
        'Thursday', 'Friday', 'Saturday', 'Sunday'
    ) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_availability_teacher
    FOREIGN KEY (teacher_id)
    REFERENCES teachers(teacher_id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;


-- 8. EXTERNAL SCHEDULES
CREATE TABLE IF NOT EXISTS external_schedules (
    external_schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NOT NULL,
    institution_name VARCHAR(150) NOT NULL,
    department_name VARCHAR(150),
    course_name VARCHAR(150),
    day_of_week ENUM(
        'Monday', 'Tuesday', 'Wednesday',
        'Thursday', 'Friday', 'Saturday', 'Sunday'
    ) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    location VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_external_schedule_teacher
    FOREIGN KEY (teacher_id)
    REFERENCES teachers(teacher_id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;




-- ==========================================
-- GROUP C: TIMETABLE MANAGEMENT
-- ==========================================

USE university_timetable;

-- 9. PROGRAMS
CREATE TABLE IF NOT EXISTS programs (
    program_id INT AUTO_INCREMENT PRIMARY KEY,
    department_id INT NOT NULL,
    program_code VARCHAR(30) NOT NULL UNIQUE,
    program_name VARCHAR(150) NOT NULL,

    CONSTRAINT fk_program_department
    FOREIGN KEY (department_id)
    REFERENCES departments(department_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;


-- 10. SECTIONS
CREATE TABLE IF NOT EXISTS sections (
    section_id INT AUTO_INCREMENT PRIMARY KEY,
    program_id INT NOT NULL,
    semester_id INT NOT NULL,
    section_name VARCHAR(50) NOT NULL,
    student_count INT DEFAULT 0,

    CONSTRAINT fk_section_program
    FOREIGN KEY (program_id)
    REFERENCES programs(program_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_section_semester
    FOREIGN KEY (semester_id)
    REFERENCES semesters(semester_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    UNIQUE (program_id, semester_id, section_name)
) ENGINE=InnoDB;


-- 11. TIME SLOTS
CREATE TABLE IF NOT EXISTS time_slots (
    time_slot_id INT AUTO_INCREMENT PRIMARY KEY,
    slot_name VARCHAR(50) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    UNIQUE (start_time, end_time)
) ENGINE=InnoDB;


-- 12. TIMETABLE VERSIONS
CREATE TABLE IF NOT EXISTS timetable_versions (
    version_id INT AUTO_INCREMENT PRIMARY KEY,
    program_id INT NOT NULL,
    semester_id INT NOT NULL,
    version_number INT NOT NULL DEFAULT 1,
    version_name VARCHAR(100),
    status ENUM('draft', 'published', 'archived')
    DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_version_program
    FOREIGN KEY (program_id)
    REFERENCES programs(program_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_version_semester
    FOREIGN KEY (semester_id)
    REFERENCES semesters(semester_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    UNIQUE (program_id, semester_id, version_number)
) ENGINE=InnoDB;


-- 13. TIMETABLE ENTRIES
CREATE TABLE IF NOT EXISTS timetable_entries (
    entry_id INT AUTO_INCREMENT PRIMARY KEY,
    version_id INT NOT NULL,
    allocation_id INT NOT NULL,
    section_id INT NOT NULL,
    room_id INT NOT NULL,
    time_slot_id INT NOT NULL,
    day_of_week ENUM(
        'Monday', 'Tuesday', 'Wednesday',
        'Thursday', 'Friday', 'Saturday', 'Sunday'
    ) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_entry_version
    FOREIGN KEY (version_id)
    REFERENCES timetable_versions(version_id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,

    CONSTRAINT fk_entry_allocation
    FOREIGN KEY (allocation_id)
    REFERENCES teacher_subject_allocation(allocation_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_entry_section
    FOREIGN KEY (section_id)
    REFERENCES sections(section_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_entry_room
    FOREIGN KEY (room_id)
    REFERENCES rooms(room_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_entry_time_slot
    FOREIGN KEY (time_slot_id)
    REFERENCES time_slots(time_slot_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    INDEX idx_entry_day (day_of_week)
) ENGINE=InnoDB;



USE university_timetable;

-- GROUP D: TIMETABLE MANAGEMENT

CREATE TABLE IF NOT EXISTS timetables (
    timetable_id INT AUTO_INCREMENT PRIMARY KEY,
    program_id INT NOT NULL,
    semester_id INT NOT NULL,
    timetable_name VARCHAR(150) NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    status ENUM('draft', 'published', 'archived')
    DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_timetable_program
    FOREIGN KEY (program_id)
    REFERENCES programs(program_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_timetable_semester
    FOREIGN KEY (semester_id)
    REFERENCES semesters(semester_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;




USE university_timetable;

-- GROUP E: SUPPORTING TABLES

CREATE TABLE IF NOT EXISTS file_uploads (
    file_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(50),
    uploaded_by VARCHAR(150),
    upload_status ENUM('pending', 'processed', 'failed')
    DEFAULT 'pending',
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_upload_timetable
    FOREIGN KEY (timetable_id)
    REFERENCES timetables(timetable_id)
    ON UPDATE CASCADE
    ON DELETE SET NULL
) ENGINE=InnoDB;




USE university_timetable;

CREATE TABLE IF NOT EXISTS clash_reports (
    clash_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT NOT NULL,
    clash_type ENUM(
        'teacher_clash',
        'room_clash',
        'section_clash'
    ) NOT NULL,
    description TEXT NOT NULL,
    severity ENUM('low', 'medium', 'high')
    DEFAULT 'medium',
    resolution_status ENUM('pending', 'resolved')
    DEFAULT 'pending',
    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_clash_timetable
    FOREIGN KEY (timetable_id)
    REFERENCES timetables(timetable_id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;



USE university_timetable;

CREATE TABLE IF NOT EXISTS timetable_history (
    history_id INT AUTO_INCREMENT PRIMARY KEY,
    timetable_id INT NOT NULL,
    action_type ENUM(
        'created',
        'updated',
        'published',
        'archived'
    ) NOT NULL,
    change_description TEXT,
    changed_by VARCHAR(150),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_history_timetable
    FOREIGN KEY (timetable_id)
    REFERENCES timetables(timetable_id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;