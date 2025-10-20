"use client";
import React, { createContext, useContext, useState } from "react";


const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => useContext(ThemeContext);


const LanguageContext = createContext();

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");
  const toggleLanguage = () => setLanguage((prev) => (prev === "en" ? "id" : "en"));

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

const useLanguage = () => useContext(LanguageContext);


const GlobalProvider = ({ children }) => {
  return (
    <ThemeProvider>
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  );
};


const Header = () => {
  const { toggleTheme } = useTheme();
  const { toggleLanguage } = useLanguage();

  return (
    <header className="p-4 flex justify-between items-center border-b">
      <h1 className="text-xl font-bold">My App</h1>
      <div className="flex gap-2">
        <button
          onClick={toggleTheme}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
        >
          Toggle Theme
        </button>
        <button
          onClick={toggleLanguage}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
        >
          Change Language
        </button>
      </div>
    </header>
  );
};

const Content = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  const text =
    language === "en" ? "Welcome to My App" : "Selamat Datang di Aplikasi Saya";

  return (
    <main className="flex-1 flex items-center justify-center text-center p-8">
      <h2 className="text-2xl font-semibold">{text}</h2>
    </main>
  );
};

const Footer = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <footer className="p-4 border-t text-sm text-center">
      Current Theme: <b>{theme}</b> | Language: <b>{language}</b>
    </footer>
  );
};


export default function Page() {
  const { theme } = useTheme?.() || { theme: "light" }; 

  const appStyle =
    theme === "dark"
      ? "bg-black text-white min-h-screen flex flex-col"
      : "bg-white text-black min-h-screen flex flex-col";

  return (
    <GlobalProvider>
      <AppContent />
    </GlobalProvider>
  );
}

const AppContent = () => {
  const { theme } = useTheme();
  const appStyle =
    theme === "dark"
      ? "bg-black text-white min-h-screen flex flex-col"
      : "bg-white text-black min-h-screen flex flex-col";

  return (
    <div className={appStyle}>
      <Header />
      <Content />
      <Footer />
    </div>
  );
};
