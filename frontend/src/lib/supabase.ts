import { createClient } from '@supabase/supabase-js';

const url = "https://aqjgtrjbqucwsahmfdcm.supabase.co";
const key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFxamd0cmpicXVjd3NhaG1mZGNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMTAyNzIsImV4cCI6MjA5OTc4NjI3Mn0.A7cuXDgAnAPrxKm-rdF0fEUfbh9c5B2ZLaZ0fk0gV4w";

export const supabase = createClient(url, key);