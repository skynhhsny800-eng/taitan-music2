
/*
 * TAITAN MUSIC
 * Supabase Configuration
 * DARK ROYAL EDITION
 */

const TAITAN_CONFIG = {
    SUPABASE_URL: "YOUR_SUPABASE_PROJECT_URL",

    SUPABASE_ANON_KEY: "YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY"
};

// بررسی تنظیمات
if (
    TAITAN_CONFIG.SUPABASE_URL.startsWith("YOUR_") ||
    TAITAN_CONFIG.SUPABASE_ANON_KEY.startsWith("YOUR_")
) {
    console.warn("TAITAN MUSIC: Supabase configuration is not complete.");
} else {
    console.log("TAITAN MUSIC: Configuration loaded.");
}
