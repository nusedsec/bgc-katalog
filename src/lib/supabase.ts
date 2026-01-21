import { createClient } from '@supabase/supabase-js';

// Kendi bilgilerini tırnakların içine (https... ve eyJhb...) yapıştır
const supabaseUrl = 'https://zsdocpuxsavymfcmkarn.supabase.co'; 
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzZG9jcHV4c2F2eW1mY21rYXJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc0NDgzMzIsImV4cCI6MjA4MzAyNDMzMn0.IlYNbQdh-VruJe4dOuVydruq8fndZo8wBj7dVTpbEVY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);