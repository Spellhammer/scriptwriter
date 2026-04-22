# Phase 4: Final Features Testing Guide

## Overview
This guide provides comprehensive testing steps for all Phase 4 features including line length indicators, export/import functionality, and enhanced keyword density tracking.

---

## Testing Checklist

### ✅ 1. Line Length Guide Testing

#### Test Warning State (90% of limit)
1. **Setup**: Set "Max Line Length" to 150 characters (default)
2. **Action**: Type content with ~135-149 characters in any line
3. **Expected Result**:
   - Warning indicator appears below textarea
   - Shows "⚠️ Approaching line length limit" message
   - Displays character count in orange (e.g., "135/150")
   - Background is light yellow

#### Test Exceeded State
1. **Action**: Type content with 150+ characters in any line
2. **Expected Result**:
   - Error indicator appears below textarea
   - Shows "❌ Line length exceeded" message
   - Character count shown in red (e.g., "175/150")
   - Textarea has red dashed border
   - Background is light red/pink

#### Test Show/Hide Toggle
1. **Action**: Uncheck "Show Line Length Guide" checkbox
2. **Expected Result**: All line length indicators disappear
3. **Action**: Check the checkbox again
4. **Expected Result**: Indicators reappear for lines approaching/exceeding limit

#### Test Different Max Values
1. **Action**: Change "Max Line Length" to 50
2. **Expected Result**: Many lines now show warnings/errors
3. **Action**: Change to 300
4. **Expected Result**: Fewer warnings/errors

---

### ✅ 2. Export Functionality Testing

#### Test JSON Export
1. **Setup**: Create a script with:
   - Title: "Test Script"
   - 5+ lines with various levels (1, 1.1, 2, etc.)
   - Add tags to 2-3 lines
   - Add comments to 1-2 lines
   - Add keywords: "demo", "software", "tutorial"
   
2. **Action**: Click "📥 Export JSON" button
3. **Expected Result**:
   - File downloads as `Test Script.json` (or `script.json` if no title)
   - File contains valid JSON
   - All data preserved: title, lines, tags, comments, keywords, settings

4. **Validation**: Open the JSON file in a text editor
   - Verify structure matches data model
   - Check all line content is present
   - Verify tags and comments are included
   - Check settings (showIndexes, etc.) are saved

#### Test Plain Text Export (Teleprompter Format)
1. **Setup**: Use the same script as above
2. **Action**: Click "📄 Export Text (Teleprompter)" button
3. **Expected Result**:
   - File downloads as `Test Script.txt` (or `script.txt`)
   - File is plain text, readable in any text editor

4. **Validation**: Open the .txt file
   - **Level 1 lines**: Formatted as `# {content}` (markdown h1)
   - **Level 2 lines**: Formatted as `## {content}` (markdown h2)
   - **Level 3 lines**: Formatted as `### {content}` (markdown h3)
   - No tags, comments, or metadata (just content)
   - Blank lines between top-level sections for readability
   - Content is clean and ready for teleprompter

#### Expected Text Format Example:
```
# Introduction to the Software Demo

## Overview of Features

### Key functionality points

## Installation Process

# Conclusion
```

---

### ✅ 3. Import Functionality Testing

#### Test Valid JSON Import
1. **Action**: Click "📤 Import JSON" button
2. **Action**: Select a previously exported JSON file
3. **Expected Result**:
   - Script loads successfully
   - Title updates
   - All lines appear with correct numbering
   - Tags are restored
   - Comments are restored
   - Keywords appear in sidebar
   - Settings (toggles, max length) are restored

#### Test Invalid JSON Import
1. **Action**: Try importing a .txt file (rename to .json)
2. **Expected Result**: Alert shows "Error importing file: Invalid JSON format"

2. **Action**: Create a JSON file with invalid structure (e.g., `{"random": "data"}`)
3. **Expected Result**: Alert shows "Invalid JSON file: missing or invalid lines array"

#### Test Import Overwrites Current Script
1. **Setup**: Create a script with some content
2. **Action**: Import a different JSON file
3. **Expected Result**: All current data is replaced with imported data

---

### ✅ 4. Keyword Density Panel Testing

#### Test Keyword Input
1. **Action**: In sidebar, type keywords (one per line):
   ```
   demo
   software
   call to action
   ```
2. **Expected Result**:
   - Keywords appear in "Occurrences" section below
   - Each keyword shows its count

#### Test Keyword Counting
1. **Setup**: Create lines with content:
   ```
   Line 1: "This is a software demo"
   Line 2: "The demo shows how software works"
   Line 3: "Call to action at the end"
   ```
2. **Expected Result**:
   - "demo": 2 occurrences (bold, blue)
   - "software": 2 occurrences (bold, blue)
   - "call to action": 1 occurrence (bold, blue)

#### Test Zero Occurrences
1. **Action**: Add keyword "tutorial" (not in script)
2. **Expected Result**: 
   - Shows "tutorial: 0" 
   - Count is gray/faded
   - Text is not bold

#### Test Case-Insensitive Matching
1. **Action**: Type "DEMO" in a line (uppercase)
2. **Expected Result**: "demo" count increases (case-insensitive)

#### Test Multi-Word Keywords
1. **Action**: Add keyword "call to action"
2. **Expected Result**: Counts phrase as a whole, not individual words

#### Test Keyword Removal
1. **Action**: Click "×" button next to any keyword
2. **Expected Result**: Keyword removed from list and textarea

#### Test Total Word Count
1. **Expected Result**: "Total Words" displays accurate count of all words across all lines
2. **Action**: Add/remove content
3. **Expected Result**: Word count updates in real-time

#### Test Empty State
1. **Action**: Remove all keywords from textarea
2. **Expected Result**: Shows "📊 Add keywords above to track their density" message

---

### ✅ 5. Show/Hide Toggles Testing

Test each toggle individually:

#### Show Indexes
1. **Unchecked**: Line numbers (1, 1.1, 2, etc.) hidden
2. **Checked**: Line numbers visible

#### Show Tags
1. **Unchecked**: Tag badges hidden (but tag count button still shows)
2. **Checked**: Tag badges visible below lines

#### Show Comments
1. **Unchecked**: Comment button still visible, can still add/view comments
2. **Checked**: Normal behavior

#### Show Keyword Density
1. **Unchecked**: Entire sidebar hidden
2. **Checked**: Sidebar visible

#### Show Line Length Guide
1. **Unchecked**: No warning/error indicators shown
2. **Checked**: Indicators appear for long lines

---

### ✅ 6. UI/UX Polish Testing

#### Test Empty State
1. **Setup**: Delete all lines (or start fresh)
2. **Expected Result**: 
   - Shows "✍️ Start Writing Your Script" message
   - "Click 'Add Line' below to begin..." instruction
   - Empty state has dashed border

#### Test Hover States
1. **Action**: Hover over buttons (Add Line, Export, Tag, Comment, etc.)
2. **Expected Result**:
   - Button lifts slightly (transform)
   - Subtle shadow appears
   - Smooth transition

#### Test Smooth Transitions
1. **Action**: Toggle any show/hide checkbox
2. **Expected Result**: Elements fade in/out smoothly (0.3s transition)

#### Test Button States
1. **Tag Button**:
   - No tags: Gray background, shows "+ Tag"
   - Has tags: Blue background, white text, shows "Tags (2)"
   
2. **Comment Button**:
   - No comments: Gray background, shows "+ Comment"
   - Has comments: Blue background, white text, shows "Comments (1)"

---

### ✅ 7. Responsive Design Testing

#### Desktop (1400px+)
- Sidebar appears on right
- Full layout with all features visible

#### Tablet (768px - 1399px)
- Grid adjusts
- Sidebar may stack below on smaller tablets

#### Mobile (<768px)
- Sidebar stacks below main editor
- Settings wrap to multiple lines
- All features remain accessible

**Test Steps**:
1. Resize browser window from wide to narrow
2. Verify layout adapts gracefully
3. Check all features still work on narrow screens

---

### ✅ 8. Edge Cases & Stress Testing

#### Very Long Content
1. **Test**: Type 1000+ characters in a single line
2. **Expected**: Line length indicator shows count, textarea expands, no performance issues

#### Many Lines
1. **Test**: Create 50+ lines
2. **Expected**: Smooth scrolling, all features work, numbering correct

#### Special Characters
1. **Test**: Use in content, tags, comments:
   - Emoji: 🎉 ✨ 🚀
   - Symbols: @#$%^&*()
   - Quotes: "test" 'test'
   - HTML: <div>test</div>
2. **Expected**: All characters preserved, display correctly, export/import works

#### Very Long Keywords
1. **Test**: Add keyword with 50+ characters
2. **Expected**: Displays correctly, counts accurately

#### Rapid Toggling
1. **Test**: Quickly toggle show/hide switches on/off
2. **Expected**: No visual glitches, smooth transitions

#### Keyboard Navigation
1. **Test**: Tab through all interactive elements
2. **Expected**: Logical tab order, focus indicators visible

---

### ✅ 9. Data Integrity Testing

#### Export-Import Round Trip
1. Create complex script with all features
2. Export as JSON
3. Refresh page (lose current data)
4. Import the JSON file
5. **Verify**: Everything matches original exactly

#### Settings Preservation
1. Change all settings:
   - Uncheck several toggles
   - Change max line length to 200
   - Add keywords
2. Export JSON
3. Import JSON
4. **Verify**: All settings restored

---

### ✅ 10. Accessibility Testing

#### Keyboard Only Navigation
1. **Test**: Use only Tab, Enter, and Escape keys
2. **Expected**: Can access all features without mouse

#### Screen Reader Labels
1. **Test**: Check aria-labels on buttons
2. **Expected**: Export buttons have descriptive labels
3. **Expected**: File input has proper label

#### Focus Indicators
1. **Test**: Tab through elements
2. **Expected**: Clear visual focus on current element

#### Error States
1. **Test**: Create line exceeding max length
2. **Expected**: aria-invalid="true" on textarea

---

## Success Criteria Checklist

All items below should be ✅:

- [ ] Line length warning appears at 90% of max
- [ ] Line length error shows at 100%+ of max
- [ ] Red dashed border on exceeded lines
- [ ] Character count displays correctly
- [ ] Line length toggle works
- [ ] Export JSON downloads complete data
- [ ] Export Text creates teleprompter-ready format with markdown
- [ ] Import JSON loads data correctly
- [ ] Import validates and shows errors for invalid files
- [ ] Keywords can be added/removed
- [ ] Keyword counts are accurate and real-time
- [ ] Keywords with spaces work correctly
- [ ] Zero occurrence keywords show grayed out
- [ ] All show/hide toggles function properly
- [ ] Empty states display helpful messages
- [ ] Hover effects work on all buttons
- [ ] Smooth transitions on show/hide
- [ ] Responsive layout works on all screen sizes
- [ ] 50+ lines perform well
- [ ] Special characters handled correctly
- [ ] Export-import round trip preserves all data
- [ ] Keyboard navigation is logical
- [ ] Accessibility labels present

---

## Known Limitations & Notes

1. **No Auto-Save**: Changes not saved unless exported
2. **No Undo/Redo**: Use browser refresh to reset (will lose data)
3. **Browser-Only**: No server-side processing
4. **Local Files**: All data stays in browser until exported
5. **Case-Insensitive Keywords**: "Demo" and "demo" counted as same

---

## Reporting Issues

If any test fails:
1. Note which test failed
2. Describe expected vs actual behavior
3. Check browser console for errors (F12)
4. Test in different browser if possible

---

## Quick Test Scenario

**5-Minute Smoke Test**:
1. Create 3 lines with content
2. Add tag to line 1
3. Add comment to line 2
4. Add keyword "test" in sidebar
5. Type 160 characters in line 3 (trigger error)
6. Toggle "Show Line Length Guide" off/on
7. Export as JSON
8. Export as Text
9. Import the JSON file back
10. Verify everything works ✓
