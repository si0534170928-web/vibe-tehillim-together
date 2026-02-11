import { appStore } from '../stores/AppStore';

// Example usage of the MobX store for testing
export const testActionBox = () => {
  console.log('=== Action Box Store Test ===');
  
  // Check initial state
  console.log('Total chapters:', appStore.stats.totalChapters);
  console.log('Available chapters:', appStore.availableChapters.length);
  
  // Test random chapter selection
  const randomChapter = appStore.getRandomChapter();
  console.log('Random chapter selected:', randomChapter);
  
  // Test chapter selection
  if (appStore.availableChapters.length > 0) {
    const firstChapter = appStore.availableChapters[0];
    appStore.selectChapter(firstChapter);
    console.log('Selected chapter:', appStore.selectedChapter);
  }
  
  // Test marking as read
  if (appStore.selectedChapter) {
    appStore.markChapterAsRead(appStore.selectedChapter.id);
    console.log('Marked as read. Remaining:', appStore.stats.remainingChapters);
  }
  
  // Test dialog state
  appStore.openDialog();
  console.log('Dialog open:', appStore.isDialogOpen);
  appStore.closeDialog();
  console.log('Dialog closed:', appStore.isDialogOpen);
};

// Uncomment to run test in browser console
// testActionBox();