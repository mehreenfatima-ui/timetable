
USE university_timetable;

-- 1. DEPARTMENTS
INSERT IGNORE INTO departments
(department_name, department_code, description)
VALUES
('Computer Science', 'CS', 'Computer Science Department'),
('Information Technology', 'IT', 'Information Technology Department');




USE university_timetable;

-- Insert academic programs
INSERT IGNORE INTO programs
(department_id, program_code, program_name)
VALUES
(1, 'BSCS', 'BS Computer Science'),
(2, 'BSIT', 'BS Information Technology'),
(1, 'BSSE', 'BS Software Engineering');


USE university_timetable;

INSERT IGNORE INTO semesters
(department_id, academic_year, semester_number, status)
VALUES
(1, 'Fall 2026', 1, 'active'),
(1, 'Fall 2026', 3, 'active'),
(1, 'Fall 2026', 5, 'active'),
(1, 'Fall 2026', 7, 'active'),
(2, 'Fall 2026', 1, 'active'),
(2, 'Fall 2026', 3, 'active'),
(2, 'Fall 2026', 5, 'active'),
(2, 'Fall 2026', 7, 'active');

USE university_timetable;

INSERT IGNORE INTO sections
(program_id, semester_id, section_name, student_count)
VALUES
(1, 1, 'A', 40),
(1, 2, 'A', 35),
(1, 3, 'A', 38),
(1, 4, 'A', 36),
(2, 5, 'A', 40),
(2, 6, 'A', 35),
(2, 7, 'A', 38),
(2, 8, 'A', 36),
(3, 1, 'A', 30);

USE university_timetable;

INSERT IGNORE INTO time_slots
(slot_name, start_time, end_time)
VALUES
('Slot 1', '08:00:00', '09:00:00'),
('Slot 2', '09:00:00', '10:00:00'),
('Slot 3', '10:00:00', '11:00:00'),
('Slot 4', '11:00:00', '12:00:00'),
('Slot 5', '12:00:00', '13:00:00'),
('Slot 6', '13:00:00', '14:00:00'),
('Slot 7', '14:00:00', '15:00:00'),
('Slot 8', '15:00:00', '16:00:00');

USE university_timetable;

INSERT INTO timetable_versions
(program_id, semester_id, version_number, version_name, status)
VALUES
(1, 1, 1, 'Initial Fall 2026 Timetable', 'draft'),
(2, 5, 1, 'Initial Fall 2026 Timetable', 'draft'),
(3, 1, 1, 'Initial Fall 2026 Timetable', 'draft');

