-- Backfill profiles for existing users
-- This is needed because the trigger only runs for NEW users.
-- Existing users need a profile row to use the wishlist.

INSERT INTO public.profiles (id, full_name, avatar_url)
SELECT 
  id, 
  raw_user_meta_data->>'full_name', 
  raw_user_meta_data->>'avatar_url'
FROM auth.users
ON CONFLICT (id) DO NOTHING;

-- Verify the fix
SELECT count(*) as profiles_count FROM public.profiles;
