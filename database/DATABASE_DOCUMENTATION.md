# University Timetable Management System

## Database Documentation

### 1. Project Overview

The University Timetable Management System is designed to manage university departments, teachers, subjects, rooms, semesters, timetable schedules, and timetable reports.

**Database Name:** `university_timetable`

**Database Management System:** MySQL

### 2. Database Tables

The database contains 17 main tables:

1. departments
2. teachers
3. semesters
4. subjects
5. rooms
6. teacher_subject_allocation
7. teacher_availability
8. external_schedules
9. programs
10. sections
11. time_slots
12. timetable_versions
13. timetable_entries
14. timetables
15. timetable_history
16. file_uploads
17. clash_reports

### 3. Database Relationships

The database uses primary keys and foreign keys to maintain relationships between tables.

Main relationships include:

- Departments and teachers
- Departments and semesters
- Programs and sections
- Semesters and sections
- Teachers and subject allocations
- Subjects and subject allocations
- Timetable versions and timetable entries
- Rooms and timetable entries
- Timetables and timetable history
- Timetables and clash reports

### 4. Source Data

The database was populated using university-provided source files:

- Course allocation Excel workbook
- Common Courses Time Table Fall 2026 PDF

The external schedule table stores source timetable records for schedule analysis and clash detection.

### 5. Reports Developed

The following SQL reports were prepared:

**Teacher-wise Report**
Displays teachers, their total scheduled classes, and assigned courses.

**Room-wise Report**
Displays rooms and the number of scheduled classes in each location.

**Semester-wise Report**
Displays programs, academic years, semesters, sections, subject counts, and assigned teachers.

**Clash Report**
Displays detected timetable conflicts, including clash type, description, severity, and resolution status.

### 6. Testing Results

The following tests were performed:

- Teacher-wise report executed successfully.
- Room-wise report executed successfully.
- Semester-wise report executed successfully.
- Clash report executed successfully.
- 82 external schedule records were verified.
- 2 room clashes were detected in AQ Khan Hall.

### 7. Technologies Used

- MySQL
- MySQL Workbench
- Visual Studio Code
- SQL

### 8. Integration

The database is designed to integrate with the project's Flask backend and React frontend.

Backend integration and complete application testing are pending coordination with the relevant team members.

### 9. Current Status

The database schema, sample data, source schedule records, and basic reporting queries have been developed. Further work includes completing timetable allocations, storing generated timetable entries, integration testing, and report exports to PDF and Excel.

---

**Project Role:** Member 4 – Database, Reporting & Integration Developer
