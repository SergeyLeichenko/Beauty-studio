type ThemePreference = "light" | "dark" | "system";

const STORAGE_KEY = "beauty-studio-theme";

export const useTheme = () => {
  const theme = useState<ThemePreference>(
    "beauty-studio-theme",
    () => "system",
  );

  const systemPrefersDark = useState("beauty-studio-system-dark", () => false);

  const isMounted = ref(false);

  const isDark = computed(() => {
    return (
      theme.value === "dark" ||
      (theme.value === "system" && systemPrefersDark.value)
    );
  });

  const applyTheme = () => {
    if (!import.meta.client) return;

    const resolvedTheme = isDark.value ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", resolvedTheme);
  };

  const setTheme = (value: ThemePreference) => {
    theme.value = value;
  };

  const toggleTheme = () => {
    theme.value = isDark.value ? "light" : "dark";
  };

  // Apply changes after hydration
  watch(theme, () => {
    if (!isMounted.value) return;

    applyTheme();

    if (theme.value === "system") {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, theme.value);
    }
  });

  onMounted(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme === "light" || savedTheme === "dark") {
      theme.value = savedTheme;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    systemPrefersDark.value = mediaQuery.matches;

    applyTheme();
    isMounted.value = true;

    // React to operating system theme changes
    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      systemPrefersDark.value = event.matches;

      if (theme.value === "system") {
        applyTheme();
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    onBeforeUnmount(() => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    });
  });

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
  };
};
