# Action Box Implementation Guide

## Overview
The Action Box is the central component for chapter selection in the Tehillim (Psalms) reading app. It implements MobX state management with a clean, accessible UI following the "No display: flex" rule.

## Features Implemented

### 1. **Action Box UI**
- ✅ Soft, very light orange background (#FFF8F1)
- ✅ Rounded corners (24px) with thin orange border
- ✅ Vertical Stack layout with centered alignment
- ✅ Top "chip-style" label with sparkle icon
- ✅ Two action buttons in horizontal row-reverse layout

### 2. **MobX Store Logic**
- ✅ Chapter data loaded from JSON file
- ✅ Observable arrays for chapters and selectedChapter
- ✅ Random chapter selection preventing duplicates
- ✅ Manual chapter selection
- ✅ Statistics computation
- ✅ Loading state management

### 3. **Selection Dialog**
- ✅ MUI Dialog with Grid layout
- ✅ Clickable chapter buttons showing unread chapters
- ✅ Proper RTL support for Hebrew text
- ✅ Responsive grid layout

### 4. **Technical Requirements**
- ✅ Components wrapped with `observer`
- ✅ TypeScript interfaces for chapter structure
- ✅ Promise.resolve().then() pattern for data loading
- ✅ Proper import/export structure

## Usage Example

```tsx
import { ActionBox } from './components/actions/ActionBox';
import { appStore } from './stores/AppStore';

// The ActionBox is fully self-contained
<ActionBox />

// Access store data anywhere
const stats = appStore.stats;
const selectedChapter = appStore.selectedChapter;
```

## Store API

```typescript
// Actions
appStore.getRandomChapter()     // Returns random unread chapter
appStore.selectChapter(chapter) // Select specific chapter
appStore.markChapterAsRead(id)  // Mark as completed
appStore.openDialog()           // Open selection dialog
appStore.closeDialog()          // Close selection dialog

// Computed values
appStore.availableChapters      // Unread chapters
appStore.stats                  // Statistics object

// Observable state
appStore.chapters               // All chapters
appStore.selectedChapter        // Currently selected
appStore.isDialogOpen           // Dialog state
appStore.isLoading              // Loading state
```

## Styling Approach
- Uses MUI Stack instead of flexbox directly
- Orange theme (#FB923C) for primary actions
- Blue theme (#3B82F6) for secondary actions
- Proper Hebrew RTL text support
- Responsive design with Grid2

## Chapter Data Structure
```json
{
  "id": 1,
  "name": "פרק א'", 
  "hebrewTitle": "תהילה לדוד",
  "verses": 6,
  "isRead": false
}
```