-- DROP SCHEMA public;

CREATE SCHEMA public AUTHORIZATION pg_database_owner;

-- DROP SEQUENCE public.assessments_id_seq;

CREATE SEQUENCE public.assessments_id_seq
	INCREMENT BY 1
	MINVALUE 1
	MAXVALUE 2147483647
	START 1
	CACHE 1
	NO CYCLE;
-- DROP SEQUENCE public.records_id_seq;

CREATE SEQUENCE public.records_id_seq
	INCREMENT BY 1
	MINVALUE 1
	MAXVALUE 2147483647
	START 1
	CACHE 1
	NO CYCLE;
-- DROP SEQUENCE public.users_id_seq;

CREATE SEQUENCE public.users_id_seq
	INCREMENT BY 1
	MINVALUE 1
	MAXVALUE 2147483647
	START 1
	CACHE 1
	NO CYCLE;-- public.users определение

-- Drop table

-- DROP TABLE public.users;

CREATE TABLE public.users (
	id serial4 NOT NULL,
	username varchar(50) NOT NULL,
	email varchar(100) NOT NULL,
	CONSTRAINT users_email_key UNIQUE (email),
	CONSTRAINT users_pkey PRIMARY KEY (id)
);


-- public.assessments определение

-- Drop table

-- DROP TABLE public.assessments;

CREATE TABLE public.assessments (
	id serial4 NOT NULL,
	user_id int4 NULL,
	report_date date NULL,
	mood int4 NULL,
	energy int4 NULL,
	physical int4 NULL,
	CONSTRAINT assessments_pkey PRIMARY KEY (id),
	CONSTRAINT assessments_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);


-- public.records определение

-- Drop table

-- DROP TABLE public.records;

CREATE TABLE public.records (
	id serial4 NOT NULL,
	user_id int4 NULL,
	created_at timestamp DEFAULT CURRENT_TIMESTAMP NULL,
	"content" text NULL,
	CONSTRAINT records_pkey PRIMARY KEY (id),
	CONSTRAINT records_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);