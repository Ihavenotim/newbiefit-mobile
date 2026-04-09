import { supabase, clearSupabaseAuthStorage } from '../lib/supabase';

export const authService = {
  // Sign up with email and password
  async signUp(email: string, password: string, name: string) {
    const trimmedEmail = email.trim();
    const { data, error } = await supabase.auth.signUp({
      email: trimmedEmail,
      password,
      options: {
        data: {
          name,
        },
      },
    });
    
    if (error) throw error;
    return data;
  },

  // Sign in with email and password
  async signIn(email: string, password: string) {
    const trimmedEmail = email.trim();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });
    
    if (error) throw error;
    return data;
  },

  /**
   * 退出：先停自动刷新，再尝试服务端注销。
   * 若 /logout 失败（网络/CORS/5xx），官方实现会跳过本地 _removeSession，会话仍留在 AsyncStorage，
   * 随后 TOKEN_REFRESHED 等会把用户「弹回」已登录。这里在清本地键后再 signOut 一次，强制走 _removeSession + SIGNED_OUT。
   */
  async signOut() {
    await supabase.auth.stopAutoRefresh().catch(() => {});

    const { error: globalError } = await supabase.auth.signOut({ scope: 'global' });
    if (globalError) {
      await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
    }

    await clearSupabaseAuthStorage();

    const { error: finalizeError } = await supabase.auth.signOut({ scope: 'local' });
    if (finalizeError) {
      await clearSupabaseAuthStorage();
    }

    await supabase.auth.startAutoRefresh().catch(() => {});
  },

  // Get current session
  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  // Get current user
  async getUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    return data.user;
  },

  // Reset password
  async resetPassword(email: string) {
    const trimmedEmail = email.trim();
    const { error } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
      redirectTo: 'newbiefit://reset-password',
    });
    if (error) throw error;
  },

  // Update password
  async updatePassword(newPassword: string) {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    if (error) throw error;
  },

  // Listen for auth state changes
  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  },
};
