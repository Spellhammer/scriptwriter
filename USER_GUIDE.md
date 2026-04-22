# Script Writer - User Guide

Welcome to Script Writer, a powerful yet simple tool for creating hierarchical scripts for videos, presentations, and demos.

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Creating Your Script](#creating-your-script)
3. [Hierarchical Structure](#hierarchical-structure)
4. [Adding Metadata](#adding-metadata)
5. [Writing Aids](#writing-aids)
6. [Export & Import](#export--import)
7. [Settings & Customization](#settings--customization)
8. [Keyboard Shortcuts](#keyboard-shortcuts)
9. [Tips & Best Practices](#tips--best-practices)

---

## Getting Started

### Opening the App
Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, or Edge).

### First Look
You'll see:
- **Title Field** at the top - Click to name your script
- **Settings Panel** - Control visibility and line length
- **Main Editor** - Where you write your script
- **Keyword Density Panel** (sidebar) - Track important keywords

---

## Creating Your Script

### Adding Your First Line

1. **Method 1**: Click the "+ Add Line" button
2. **Method 2**: Start typing in the empty line that appears by default

### Adding More Lines

- Press **Enter** at the end of a line to create the next line
- Click "+ Add Line" button at any time

### Editing Content

- Click in any textarea to edit
- Type freely - the textarea expands as needed
- Changes are saved automatically in memory

---

## Hierarchical Structure

Script Writer supports **3 levels** of organization:

### Level 1: Main Sections
- **Numbering**: 1, 2, 3, 4...
- **Style**: Bold and underlined
- **Use For**: Major segments or topics

**Example**: "Introduction", "Main Content", "Conclusion"

### Level 2: Subsections
- **Numbering**: 1.1, 1.2, 2.1, 2.2...
- **Style**: Bold (if has children) or normal
- **Use For**: Points within a section

**Example**: "1.1 Overview", "1.2 Key Features"

### Level 3: Detail Points
- **Numbering**: 1.1.1, 1.1.2, 2.1.1...
- **Style**: Normal weight
- **Use For**: Specific details or talking points

**Example**: "1.1.1 Feature details", "1.1.2 Benefits"

### Creating Nested Structure

#### To Increase Nesting (Indent):
- Press **Tab** while focused on a line
- The line becomes a child of the previous line
- Maximum depth: 3 levels

#### To Decrease Nesting (Outdent):
- Press **Shift + Tab** while focused on a line
- The line moves up one level
- Minimum depth: Level 1

#### To Return to Parent Level:
- Press **Enter twice** quickly
- The new line returns to the parent's level
- Useful for finishing a subsection

### Example Hierarchy

```
1. Introduction
  1.1 Welcome Message
  1.2 Overview
    1.2.1 What we'll cover
    1.2.2 Why it matters
2. Main Content
  2.1 First Point
  2.2 Second Point
3. Conclusion
```

---

## Adding Metadata

### Tags

**Purpose**: Label lines with categories, topics, or markers

**Adding a Tag**:
1. Click the "+ Tag" button on any line
2. Type your tag name
3. Press Enter or click "Add Tag"

**Autocomplete**: As you type, existing tags appear as suggestions

**Removing a Tag**: Click the "×" on any tag badge

**Common Uses**:
- Content type: "intro", "demo", "cta"
- Audience: "beginners", "advanced"
- Production: "reshoot", "b-roll needed"
- Topics: "features", "pricing", "support"

### Comments

**Purpose**: Add notes, feedback, or collaboration messages

**Adding a Comment**:
1. Click the "+ Comment" button on any line
2. Enter your name in "Your name"
3. Enter your comment in the text area
4. Click "Add Comment"

**Viewing Comments**: Click the comment button again to view all comments

**Deleting Comments**: Click "Delete" next to any comment

**Common Uses**:
- Director notes
- Revision feedback
- Production reminders
- Pronunciation guides

---

## Writing Aids

### Line Length Guide

**Purpose**: Keep lines within teleprompter or recording constraints

#### Setting the Limit
1. Find "Max Line Length" in settings (default: 150 characters)
2. Adjust based on your needs:
   - **Teleprompter**: 50-80 characters
   - **Speaking scripts**: 100-150 characters
   - **Detailed notes**: 200-300 characters

#### Visual Indicators

**Warning State** (90% of limit):
- ⚠️ Warning emoji appears
- Yellow background
- Character count shown: "135/150"
- **Meaning**: Consider wrapping up the sentence

**Exceeded State** (over limit):
- ❌ Error icon appears
- Red/pink background
- Red dashed border around textarea
- Character count in red: "175/150"
- **Meaning**: Line is too long, consider splitting

#### Toggling Display
- Uncheck "Show Line Length Guide" to hide all indicators
- Check again to show them

### Keyword Density Tracking

**Purpose**: Ensure you're mentioning important terms often enough

#### Adding Keywords
1. Look at the sidebar (right panel)
2. Find "Keywords (one per line):" textarea
3. Type each keyword on its own line

**Example**:
```
software
demo
features
call to action
```

#### Multi-Word Keywords
Keywords can include spaces:
```
call to action
product demo
customer success
```

#### Viewing Occurrence Counts
- Below the input, see "Occurrences:" section
- Each keyword shows its count
- **Blue & Bold**: Found in script (e.g., "demo: 5")
- **Gray & Normal**: Not found (e.g., "tutorial: 0")

#### Understanding Counts
- Case-insensitive: "Demo" and "demo" both count
- Whole word matching: "demo" doesn't count in "demonstration"
- Real-time updates: Counts change as you type

#### Removing Keywords
- Click the "×" button next to any keyword
- Or delete from the textarea

#### Total Word Count
- Displayed at top of sidebar
- Counts all words across all lines
- Updates in real-time

---

## Export & Import

### Export as JSON

**Purpose**: Save your complete script with all data

**How to Export**:
1. Click "📥 Export JSON" button
2. File downloads as `{your-title}.json`
3. Saves to your default downloads folder

**What's Included**:
- Script title
- All line content
- Hierarchical structure
- Tags and comments
- Keywords
- Settings (toggles, max line length)

**Use Cases**:
- Backup your work
- Share with team members
- Version control
- Archive completed scripts

### Export as Plain Text (Teleprompter)

**Purpose**: Create a clean, readable script for teleprompter software

**How to Export**:
1. Click "📄 Export Text (Teleprompter)" button
2. File downloads as `{your-title}.txt`
3. Open in any text editor or teleprompter software

**Format**:
- **Level 1 lines**: `# {content}` (Markdown H1)
- **Level 2 lines**: `## {content}` (Markdown H2)
- **Level 3 lines**: `### {content}` (Markdown H3)
- No metadata (tags/comments excluded)
- Blank lines between major sections
- Clean and focused

**Example Output**:
```
# Introduction to Our Software

## What is the Product

This is a comprehensive solution...

## Why It Matters

### For Beginners

You'll find it easy to use...

### For Advanced Users

Powerful features at your fingertips...
```

**Use Cases**:
- Load into teleprompter software
- Print as cue cards
- Import into video editing software
- Share read-only versions

### Import from JSON

**Purpose**: Load a previously saved script

**How to Import**:
1. Click "📤 Import JSON" button
2. Select a `.json` file from your computer
3. Script loads immediately

**What Happens**:
- Current script is **replaced** (not merged)
- All data from file is loaded
- Settings are restored
- You can start editing right away

**Error Handling**:
- Invalid files show error message
- No data lost if import fails
- File input resets automatically

**Use Cases**:
- Continue work on saved script
- Load colleague's script for review
- Switch between different projects
- Restore from backup

---

## Settings & Customization

### Show/Hide Controls

Toggle visibility of different elements:

#### Show Indexes
- **Checked**: Line numbers visible (1, 1.1, 1.2...)
- **Unchecked**: Numbers hidden, content only
- **Use when**: Want cleaner view while writing

#### Show Tags
- **Checked**: Tag badges visible under lines
- **Unchecked**: Tags hidden (still tracked)
- **Note**: Tag button always shows count

#### Show Comments
- **Checked**: Normal behavior
- **Unchecked**: Comments still accessible via button
- **Note**: Comment count still visible

#### Show Keyword Density
- **Checked**: Sidebar visible
- **Unchecked**: Sidebar hidden, more writing space
- **Use when**: Focusing on content, not keywords

#### Show Line Length Guide
- **Checked**: Warning/error indicators shown
- **Unchecked**: All indicators hidden
- **Use when**: Free writing without constraints

---

## Keyboard Shortcuts

### Navigation & Editing

| Key Combination | Action |
|----------------|--------|
| **Enter** | Create new line at current level |
| **Enter + Enter** (quickly) | Create new line at parent level |
| **Tab** | Increase nesting level (indent) |
| **Shift + Tab** | Decrease nesting level (outdent) |
| **Backspace** (on empty line) | Delete current line |

### Metadata Shortcuts

| Key Combination | Action |
|----------------|--------|
| **Escape** (in tag input) | Close tag input |
| **Enter** (in tag input) | Add the tag |

### Standard Text Editing

All standard shortcuts work:
- **Cmd/Ctrl + C**: Copy
- **Cmd/Ctrl + V**: Paste
- **Cmd/Ctrl + X**: Cut
- **Cmd/Ctrl + Z**: Undo (within textarea)
- **Cmd/Ctrl + A**: Select all (within textarea)

---

## Tips & Best Practices

### Writing Effective Scripts

1. **Start with Structure**: Create Level 1 headings first, then fill in details
2. **Keep Lines Focused**: One idea per line
3. **Use Hierarchy**: Don't nest unnecessarily; 2 levels often enough
4. **Consistent Naming**: Use similar phrasing for related sections

### Organization Strategies

1. **Color Coding with Tags**:
   - Use tags like "intro", "body", "outro"
   - Tag technical sections: "demo", "tutorial"
   - Mark status: "draft", "final", "approved"

2. **Collaboration with Comments**:
   - Add your name to comments for clarity
   - Use comments for timing notes: "Pause here - 2 seconds"
   - Mark problematic lines: "Needs simpler language"

3. **Keyword Strategy**:
   - Track brand name and product name
   - Monitor calls-to-action frequency
   - Ensure technical terms appear enough

### Performance Tips

1. **Line Length**: Keep under 200 characters for best teleprompter readability
2. **Total Lines**: App handles 100+ lines easily; no practical limit
3. **Frequent Export**: Export JSON regularly as backup (no auto-save)

### Workflow Suggestions

#### For Solo Writers:
1. Outline with Level 1 headings
2. Add Level 2 bullet points
3. Write full content
4. Add keywords
5. Check line lengths
6. Export as text for recording

#### For Teams:
1. Writer creates initial structure
2. Export JSON and share
3. Reviewer imports and adds comments
4. Writer imports, addresses comments
5. Final version exported for production

### Teleprompter Best Practices

1. **Line Length**: 50-80 characters ideal for reading speed
2. **Short Paragraphs**: Use Level 1 breaks between major sections
3. **Simple Language**: Shorter words easier to read quickly
4. **Natural Breaks**: Use hierarchy to indicate pauses

### Data Management

1. **Naming Convention**: Use clear titles (e.g., "Product Demo v3 - 2024-04-20")
2. **Regular Backups**: Export JSON after significant changes
3. **Version Control**: Save dated versions (e.g., script-v1.json, script-v2.json)
4. **Final Exports**: Keep both JSON (editable) and TXT (production) versions

---

## Troubleshooting

### "Nothing happens when I click buttons"
- Check browser console (F12) for errors
- Try refreshing the page
- Ensure JavaScript is enabled

### "My data disappeared"
- Browser refresh clears all data (no auto-save)
- Always export JSON before closing
- Import your last export to restore

### "Line numbers seem wrong"
- Renumbering happens automatically
- Nesting/unnesting changes numbers
- This is expected behavior

### "Keywords not counting correctly"
- Keywords are case-insensitive
- Must be whole words (not partial matches)
- Check spelling carefully

### "Export button doesn't download"
- Check browser download settings
- Some browsers block automatic downloads
- Check your downloads folder

### "Import shows error"
- Ensure file is valid JSON
- File must match expected structure
- Try exporting a test script to see correct format

---

## FAQ

**Q: Is my data saved automatically?**  
A: No, data only exists in browser memory. Export JSON regularly to save your work.

**Q: Can I use this offline?**  
A: Yes! Once the page loads, it works without internet.

**Q: What browsers are supported?**  
A: Modern versions of Chrome, Firefox, Safari, and Edge.

**Q: Can multiple people edit simultaneously?**  
A: No, but you can export/import JSON files to share edits.

**Q: Is there a mobile app?**  
A: The web app works on mobile browsers with responsive design.

**Q: How do I delete a line?**  
A: Click in the line, select all content, and press Backspace.

**Q: What happens to child lines when I delete a parent?**  
A: Children are promoted up one level automatically.

**Q: Can I change the numbering format?**  
A: Not currently - format is fixed as 1, 1.1, 1.1.1

**Q: Is there an undo button?**  
A: Use browser refresh to reset (will lose unsaved changes).

**Q: How many lines can I have?**  
A: No hard limit; tested with 100+ lines smoothly.

---

## Quick Reference Card

### Essential Actions

| I want to... | Do this... |
|--------------|------------|
| Add a line | Press Enter or click "+ Add Line" |
| Indent a line | Press Tab |
| Outdent a line | Press Shift + Tab |
| Delete a line | Make it empty, press Backspace |
| Add a tag | Click "+ Tag" button |
| Add a comment | Click "+ Comment" button |
| Track a keyword | Type it in sidebar textarea |
| Save my work | Click "📥 Export JSON" |
| Load saved work | Click "📤 Import JSON" |
| Get teleprompter text | Click "📄 Export Text" |
| Hide line numbers | Uncheck "Show Indexes" |
| Check line length | Look for ⚠️ or ❌ indicators |

---

## Support & Feedback

This is a simple, self-contained tool. For best results:
- Save your work frequently (Export JSON)
- Test in different browsers if issues occur
- Keep browser updated to latest version

Happy script writing! 🎬✨
