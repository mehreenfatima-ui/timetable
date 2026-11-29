USE university_timetable;

-- 1. Teacher-wise report
SELECT
    t.teacher_id,
    t.teacher_name,
    COUNT(e.external_schedule_id) AS total_classes,
    GROUP_CONCAT(DISTINCT e.course_name) AS courses
FROM teachers t
LEFT JOIN external_schedules e
    ON t.teacher_id = e.teacher_id
GROUP BY t.teacher_id, t.teacher_name;

-- 2. Room-wise report
SELECT
    location,
    COUNT(*) AS total_classes
FROM external_schedules
GROUP BY location;

-- 3. Semester-wise report
SELECT
    p.program_name,
    s.academic_year,
    s.semester_number,
    sec.section_name,
    COUNT(DISTINCT a.allocation_id) AS total_subjects,
    COUNT(DISTINCT a.teacher_id) AS assigned_teachers
FROM sections sec
JOIN programs p ON sec.program_id = p.program_id
JOIN semesters s ON sec.semester_id = s.semester_id
LEFT JOIN teacher_subject_allocation a
    ON a.section_id = sec.section_id
GROUP BY
    p.program_id, p.program_name,
    s.semester_id, s.academic_year,
    s.semester_number, sec.section_id,
    sec.section_name;

-- 4. Clash report
SELECT
    clash_id,
    clash_type,
    description,
    severity,
    resolution_status,
    detected_at
FROM clash_reports
ORDER BY detected_at DESC;