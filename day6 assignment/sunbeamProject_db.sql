 create database sunbeam_project;

 use sunbeam_project

 --table for courses

 create table courses(course_id int primary key,
 course_name varchar(150),
 description text,
 start_date date,
 end_date date,
 total_planned_hours decimal(8,2),
 status enum('Upcoming','Ongoing','Completed'));

 --table for modules
 create table modules(
    module_id int primary key,
    course_id int,foreign key(course_id) references courses(course_id),
    module_name varchar(150),
    description text,
    planned_hours decimal(8,2),
    status enum('Upcoming','Ongoing','Completed')
 );

 --table for schedules
 create table schedules(schedule_id int primary key,
 course_id int,
 foreign key(course_id) references courses(course_id),
 module_id int,foreign key(module_id) references modules(module_id),
 user_id int,foreign key(user_id)  references users(user_id),
 schedule_date date,
 start_time time,
 end_time time,
 session_type enum('Theory','Online'),
 topic varchar(255),
 status enum('Upcoming','Ongoing','Completed'),
 created_by int,
 created_at timestamp
 );

 --table for users

create table users(user_id int primary key,
name varchar(100),
email varchar(100) unique,
password varchar(255),
phone varchar(15),
designation varchar(100),
role enum('Teacher','Admin','Lab_mentor'),
status enum('Acive','Inactive'));


create table teaching_logs(
log_id int primary key,
schedule_id int unique,
foreign key(schedule_id) references schedules(schedule_id),
user_id int,
foreign key(user_id) references users(user_id),
topics_covered text,
actual_start_time time,
actual_end_time time,
hours_completed decimal(5,2),
remarks text,
status enum('Scheduled','In progress','Completed','Cancelled','Postponed','Absent'),
reviewed_by int,
rejection_reason text,
reviewed_at TIMESTAMP NULL DEFAULT NULL,
submitted_at TIMESTAMP NULL DEFAULT NULL,
updated_at TIMESTAMP NULL DEFAULT NULL
);