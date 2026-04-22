# Phase 2 Testing Guide: Hierarchical Numbering & Keyboard Interactions

## Test Scenarios

### 1. Basic Line Creation (Enter Key)
**Steps:**
1. Open `index.html` in a browser
2. Type some text in line 1
3. Press Enter

**Expected:**
- New line 2 is created at the same level
- Focus moves to line 2
- Line numbering shows "1" and "2"

### 2. Nesting Lines (Tab Key)
**Steps:**
1. Create line 1, press Enter
2. In line 2, press Tab

**Expected:**
- Line 2 indents to the right (30px)
- Line 2's number changes to "1.1"
- Line index is bold (has potential children)

### 3. Three-Level Nesting
**Steps:**
1. Create line 1
2. Press Enter, Tab → creates 1.1
3. Press Enter, Tab → creates 1.1.1

**Expected:**
- Three levels visible: "1", "1.1", "1.1.1"
- Each level indented 30px more than parent
- Level 1: bold and underlined
- Level 2 with children: bold only
- Level 3: normal weight

### 4. Maximum Nesting (3 Levels)
**Steps:**
1. Create line 1.1.1 (3rd level)
2. Press Tab

**Expected:**
- Nothing happens
- Console shows "Maximum nesting level reached (3)"
- Line stays at level 3

### 5. Unnesting (Shift+Tab)
**Steps:**
1. Create line 1.1
2. Press Shift+Tab

**Expected:**
- Line moves left (reduces indentation)
- Number changes to "2" (next level 1 line)
- Line renumbers correctly

### 6. Minimum Unnesting (Level 1)
**Steps:**
1. On a level 1 line, press Shift+Tab

**Expected:**
- Nothing happens
- Console shows "Already at minimum nesting level (1)"

### 7. Double Enter (Return to Parent)
**Steps:**
1. Create line 1
2. Press Enter, Tab → creates 1.1
3. Quickly press Enter twice (within 500ms)

**Expected:**
- New line created at level 1 (parent level)
- Line number is "2"
- No indentation

### 8. Delete Empty Line (Backspace)
**Steps:**
1. Create several lines
2. On an empty line, press Backspace

**Expected:**
- Empty line is deleted
- Focus moves to previous line
- Line numbers renumber correctly

### 9. Delete Line with Children
**Steps:**
1. Create structure:
   - 1
   - 1.1
   - 1.1.1
2. Delete line 1.1

**Expected:**
- Line 1.1 is deleted
- Line 1.1.1 becomes 1.1 (promoted one level up)
- Renumbering is correct

### 10. Complex Hierarchy
**Steps:**
Create this structure:
```
1
1.1
1.1.1
1.2
2
2.1
2.1.1
2.1.2
3
```

**Expected:**
- All numbers are correct
- Indentation matches hierarchy
- Bold/underline styling is correct:
  - 1, 2, 3: bold + underlined
  - 1.1 (has 1.1.1): bold
  - 1.2: normal
  - 2.1 (has children): bold

### 11. Visual Styling Verification
**Check:**
- Level 1 lines: **bold** and __underlined__ index
- Level 2 with children: **bold** index
- Level 2 without children: normal weight
- Level 3: normal weight
- Indentation: 30px per level

### 12. Focus Management
**Check:**
- After pressing Enter, focus moves to new line
- After deleting with Backspace, focus moves to previous line
- After Tab/Shift+Tab, focus stays on same line

## Edge Cases to Test

### Edge Case 1: Cannot nest first line
- Press Tab on the very first line
- Should do nothing (cannot nest without parent)

### Edge Case 2: Rapid Enter presses
- Press Enter, wait 600ms, press Enter again
- Should create two sibling lines (not return to parent)

### Edge Case 3: Delete first line
- Delete line 1 when children exist
- Children should promote to level 1

### Edge Case 4: Delete last line
- Try to delete when only one line exists
- Should prevent deletion

## Expected Console Output
Watch the browser console for helpful logs:
- "Line added: X at level Y"
- "Line deleted: X"
- "Line nested: now at level Y"
- "Line unnested: now at level Y"
- "Maximum nesting level reached (3)"
- "Already at minimum nesting level (1)"

## Known Behaviors
1. **Child Promotion**: When a line with children is deleted, children are promoted one level up
2. **Auto-renumbering**: After any structural change, all lines are renumbered to maintain hierarchy
3. **Double Enter Window**: 500ms time window for detecting double Enter
4. **Focus Management**: Focus automatically moves to new/previous lines

## Testing Checklist
- [ ] Enter creates new line at current level
- [ ] Tab increases nesting (max 3 levels)
- [ ] Shift+Tab decreases nesting (min 1 level)
- [ ] Double Enter returns to parent level
- [ ] Backspace on empty line deletes it
- [ ] Line numbers display correctly (1, 1.1, 1.1.1)
- [ ] Visual styling matches hierarchy
- [ ] Focus moves to new lines automatically
- [ ] Lines have proper indentation (30px per level)
- [ ] Renumbering works after deletions
- [ ] Edge cases handled properly
