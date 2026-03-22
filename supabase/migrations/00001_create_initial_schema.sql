-- Create user role enum
CREATE TYPE public.user_role AS ENUM ('user', 'admin');

-- Create session status enum
CREATE TYPE public.session_status AS ENUM ('in_progress', 'completed', 'expired');

-- Create submission status enum
CREATE TYPE public.submission_status AS ENUM ('completed', 'partial');

-- Create profiles table for admin users
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  role public.user_role NOT NULL DEFAULT 'user'::public.user_role,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Create sessions table for client form sessions
CREATE TABLE public.sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  client_email text NOT NULL,
  current_phase int NOT NULL DEFAULT 1,
  current_question_index int NOT NULL DEFAULT 0,
  status public.session_status NOT NULL DEFAULT 'in_progress'::public.session_status,
  resume_token text UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(32), 'hex'),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '30 days'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Create submissions table for completed forms
CREATE TABLE public.submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.sessions(id) ON DELETE CASCADE,
  client_name text NOT NULL,
  client_email text NOT NULL,
  status public.submission_status NOT NULL DEFAULT 'completed'::public.submission_status,
  ai_prd text,
  prd_generated_at timestamptz,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Create answers table for storing question responses
CREATE TABLE public.answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.sessions(id) ON DELETE CASCADE,
  submission_id uuid REFERENCES public.submissions(id) ON DELETE CASCADE,
  question_id text NOT NULL,
  question_text text NOT NULL,
  answer_text text,
  is_skipped boolean NOT NULL DEFAULT false,
  is_ai_generated boolean NOT NULL DEFAULT false,
  parent_question_id text,
  answered_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Create indexes for better performance
CREATE INDEX idx_sessions_resume_token ON public.sessions(resume_token);
CREATE INDEX idx_sessions_status ON public.sessions(status);
CREATE INDEX idx_sessions_client_email ON public.sessions(client_email);
CREATE INDEX idx_submissions_session_id ON public.submissions(session_id);
CREATE INDEX idx_submissions_submitted_at ON public.submissions(submitted_at DESC);
CREATE INDEX idx_answers_session_id ON public.answers(session_id);
CREATE INDEX idx_answers_submission_id ON public.answers(submission_id);

-- Create helper function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = uid AND p.role = 'admin'::public.user_role
  );
$$;

-- Create trigger function to sync new users to profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count int;
BEGIN
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  INSERT INTO public.profiles (id, email, role)
  VALUES (
    NEW.id,
    NEW.email,
    CASE WHEN user_count = 0 THEN 'admin'::public.user_role ELSE 'user'::public.user_role END
  );
  
  RETURN NEW;
END;
$$;

-- Create trigger to auto-sync users
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL)
  EXECUTE FUNCTION public.handle_new_user();

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.answers ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Admins have full access to profiles" ON public.profiles
  FOR ALL TO authenticated USING (public.is_admin(auth.uid()));

CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id)
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM public.profiles WHERE id = auth.uid()));

-- Sessions policies (public access for client form)
CREATE POLICY "Anyone can create sessions" ON public.sessions
  FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Anyone can view sessions by resume token" ON public.sessions
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Anyone can update sessions" ON public.sessions
  FOR UPDATE TO anon, authenticated USING (true);

CREATE POLICY "Admins can view all sessions" ON public.sessions
  FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));

-- Submissions policies
CREATE POLICY "Anyone can create submissions" ON public.submissions
  FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Admins can view all submissions" ON public.submissions
  FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));

CREATE POLICY "Admins can update submissions" ON public.submissions
  FOR UPDATE TO authenticated USING (public.is_admin(auth.uid()));

-- Answers policies
CREATE POLICY "Anyone can create answers" ON public.answers
  FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Anyone can view answers" ON public.answers
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Anyone can update answers" ON public.answers
  FOR UPDATE TO anon, authenticated USING (true);

CREATE POLICY "Admins can view all answers" ON public.answers
  FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));