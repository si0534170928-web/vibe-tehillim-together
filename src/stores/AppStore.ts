import { makeAutoObservable } from 'mobx';
import type { Chapter } from '../types/chapter';
import psalmTexts from '../assets/appData.json';

// Helper function to convert number to Hebrew numeral
const toHebrewNumeral = (num: number): string => {
  const hebrewNumerals: Record<number, string> = {
    1: "א'", 2: "ב'", 3: "ג'", 4: "ד'", 5: "ה'", 6: "ו'", 7: "ז'", 8: "ח'", 9: "ט'", 10: "י'",
    11: "יא'", 12: "יב'", 13: "יג'", 14: "יד'", 15: "טו'", 16: "טז'", 17: "יז'", 18: "יח'", 19: "יט'", 20: "כ'",
    21: "כא'", 22: "כב'", 23: "כג'", 24: "כד'", 25: "כה'", 26: "כו'", 27: "כז'", 28: "כח'", 29: "כט'", 30: "ל'",
    // Adding patterns for larger numbers
  };
  
  if (hebrewNumerals[num]) return hebrewNumerals[num];
  
  // For numbers above 30, create combinations
  if (num <= 99) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    const tensMap: Record<number, string> = { 3: "ל", 4: "מ", 5: "נ", 6: "ס", 7: "ע", 8: "פ", 9: "צ" };
    const onesMap: Record<number, string> = { 1: "א", 2: "ב", 3: "ג", 4: "ד", 5: "ה", 6: "ו", 7: "ז", 8: "ח", 9: "ט" };
    
    return (tensMap[tens] || "") + (ones > 0 ? onesMap[ones] : "") + "'";
  }
  
  if (num <= 150) {
    if (num === 100) return "ק'";
    const remainder = num % 100;
    return "ק" + (remainder > 0 ? toHebrewNumeral(remainder).replace("'", "") : "") + "'";
  }
  
  return num.toString() + "'";
};

// Extract Hebrew title from psalm text
const extractHebrewTitle = (text: string): string => {
  // Match the first few Hebrew words (usually the opening phrase)
  const match = text.match(/\((א|1)\)\s*([^.]{1,50})/);
  if (match) {
    // Take first 3-4 words of the psalm
    const words = match[2].trim().split(/\s+/).slice(0, 4);
    return words.join(' ').replace(/[׃׀]/g, '');
  }
  return 'מזמור';
};

// Count verses in psalm text
const countVerses = (text: string): number => {
  const verseMatches = text.match(/\([א-ת\u05D0-\u05EA\d]+\)/g);
  return verseMatches ? verseMatches.length : 1;
};

class AppStore {
  chapters: Chapter[] = [];
  selectedChapter: Chapter | null = null;
  beingReadChapters: Chapter[] = []; // Chapters currently being read
  viewingChapterId: number | null = null; // Currently viewing chapter
  isLoading: boolean = false;
  lastRandomizedIds: number[] = [];

  constructor() {
    makeAutoObservable(this);
    this.loadChapters();
  }

  // Load chapters from JSON data
  loadChapters = () => {
    this.isLoading = true;
    
    // Generate all 150 chapters dynamically from psalm texts
    const chapters: Chapter[] = [];
    
    for (let i = 1; i <= 150; i++) {
      const psalmText = (psalmTexts as Record<string, string>)[i.toString()] || '';
      const chapter: Chapter = {
        id: i,
        name: `פרק ${toHebrewNumeral(i)}`,
        hebrewTitle: extractHebrewTitle(psalmText),
        verses: countVerses(psalmText),
        text: psalmText,
        isRead: false
      };
      chapters.push(chapter);
    }
    
    this.chapters = chapters;
    this.isLoading = false;
  };

  // Get random unread chapter
  getRandomChapter = (): Chapter | null => {
    const unreadChapters = this.chapters.filter(
      chapter => !chapter.isRead && !this.lastRandomizedIds.includes(chapter.id)
    );

    // If all unread chapters have been randomized, reset the list
    if (unreadChapters.length === 0) {
      this.lastRandomizedIds = [];
      const resetUnreadChapters = this.chapters.filter(chapter => !chapter.isRead);
      
      if (resetUnreadChapters.length === 0) {
        return null; // All chapters are read
      }
      
      const randomIndex = Math.floor(Math.random() * resetUnreadChapters.length);
      const selectedChapter = resetUnreadChapters[randomIndex];
      this.selectedChapter = selectedChapter;
      this.lastRandomizedIds.push(selectedChapter.id);
      return selectedChapter;
    }

    const randomIndex = Math.floor(Math.random() * unreadChapters.length);
    const selectedChapter = unreadChapters[randomIndex];
    this.selectedChapter = selectedChapter;
    this.lastRandomizedIds.push(selectedChapter.id);
    
    return selectedChapter;
  };

  // Select specific chapter
  selectChapter = (chapter: Chapter) => {
    this.selectedChapter = chapter;
    this.addToBeingRead(chapter);
  };

  // Add chapter to being read list
  addToBeingRead = (chapter: Chapter) => {
    if (!this.beingReadChapters.find(c => c.id === chapter.id)) {
      this.beingReadChapters.push(chapter);
      // Automatically set viewing to this chapter when added
      this.setViewingChapter(chapter.id);
    }
  };

  // Remove chapter from being read list
  removeFromBeingRead = (chapterId: number) => {
    this.beingReadChapters = this.beingReadChapters.filter(c => c.id !== chapterId);
    if (this.viewingChapterId === chapterId) {
      // Automatically view the first remaining chapter, if any
      this.viewingChapterId = this.beingReadChapters.length > 0 ? this.beingReadChapters[0].id : null;
    }
  };

  // Set viewing chapter
  setViewingChapter = (chapterId: number | null) => {
    this.viewingChapterId = chapterId;
  };

  // Get viewing chapter
  getViewingChapter = (): Chapter | null => {
    if (!this.viewingChapterId) return null;
    return this.chapters.find(c => c.id === this.viewingChapterId) || null;
  };

  // Mark chapter as read
  markChapterAsRead = (chapterId: number) => {
    const chapter = this.chapters.find(c => c.id === chapterId);
    if (chapter) {
      chapter.isRead = true;
    }
  };

  // Get available (unread) chapters
  get availableChapters(): Chapter[] {
    return this.chapters.filter(chapter => !chapter.isRead);
  }

  // Get statistics
  get stats() {
    const totalChapters = this.chapters.length;
    const readChapters = this.chapters.filter(c => c.isRead).length;
    const remainingChapters = totalChapters - readChapters;

    return {
      totalChapters,
      readChapters,
      remainingChapters,
      completionPercentage: totalChapters > 0 ? Math.round((readChapters / totalChapters) * 100) : 0
    };
  }
}

export const appStore = new AppStore();