USE university_timetable;

ALTER TABLE teacher_subject_allocation
ADD COLUMN section_id INT NULL;

ALTER TABLE teacher_subject_allocation
ADD CONSTRAINT fk_allocation_section
FOREIGN KEY (section_id)
REFERENCES sections(section_id)
ON UPDATE CASCADE
ON DELETE SET NULL;