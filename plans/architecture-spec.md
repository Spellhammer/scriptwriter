# Script Writer App - Architectural Specification

## 1. System Overview

### Purpose
A web-based script writing tool for creating spokesperson videos and software demos with hierarchical line organization, metadata tracking, and writing guidance features.

### Technology Stack
- **Frontend Framework**: Alpine.js (v3.x via CDN)
- **UI Framework**: KelpUI (https://kelpui.com/)
- **Markup**: HTML5
- **Data Persistence**: In-memory object (prepared for future database integration)
- **Deployment**: Static HTML files (no build process)

### Design Principles
- Zero build steps - runs directly in browser
- Junior developer friendly - simple, clear abstractions
- Minimal dependencies - only Alpine.js and KelpUI
- Natural writing experience - keyboard-first interaction
- Non-intrusive UI - clean, scannable interface

---

## 2. Core Features & Requirements

### 2.1 Hierarchical Line Numbering

**Three-Level Nesting System:**
- **Level 1**: `1`, `2`, `3` (top-level segments)
- **Level 2**: `1.1`, `1.2`, `2.1` (subsections)
- **Level 3**: `1.1.1`, `1.1.2`, `2.1.1` (detail points)

**Numbering Rules:**
1. Lines start at index 0 or 1 (configurable, default: 1)
2. Pressing Tab increases nesting level (up to 3 levels)
3. Pressing Enter twice returns to parent nesting level
4. Auto-increment numbers at current level when pressing Enter once
5. Index format: `{parent}.{child}.{grandchild}`

**Visual Styling:**
- Level 1 lines: **bold** and underlined
- Level 2 lines with children: **bold** only
- Level 2 lines without children: normal weight
- Level 3 lines: normal weight

### 2.2 Line Metadata System

**Per-Line Properties:**
- `index`: Hierarchical number (e.g., "1.2.1")
- `content`: The actual script text
- `tags`: Array of string labels
- `comments`: Array of comment objects with author and content

**Metadata Display:**
- Visual indicators when metadata exists (e.g., colored buttons)
- Click to expand/edit metadata
- Non-intrusive presentation to maintain writing flow

### 2.3 Keyword Density Tracking

**Features:**
- Input multiple keywords (one per line)
- Track keyword occurrences across entire script
- Display count of occurrences per keyword
- Keywords can include spaces (multi-word phrases)
- Calculate against total word count

**Display:**
- Show/hide toggle for keyword density panel
- Real-time updates as content changes
- Format: `Keyword Name: X occurrences`

### 2.4 Line Length Guide

**Features:**
- Configurable maximum character count per line
- Warning indicator when approaching limit (e.g., 90% of max)
- Error state when exceeding limit

**Visual Feedback:**
- Approaching limit: Warning emoji (⚠️) or similar
- Exceeded limit: Red dashed outline + "Line length exceeded" message
- Character count display (optional)
- Show/hide toggle

### 2.5 Show/Hide Controls

**Toggleable Elements:**
- Index numbers (1, 1.1, 1.1.1)
- Tags
- Comments
- Keyword density panel
- Line length indicators

**Implementation:**
- Boolean flags in data model
- UI toggle switches/checkboxes
- Persist toggle states in data object

### 2.6 Tag Management

**Features:**
- Arbitrary string tags per line
- Tag autocomplete from existing tags
- Multiple tags per line
- Visual tag chips/badges
- Quick add/remove interface

**Tag Input:**
- Inline or modal interface
- Show existing tags as suggestions
- Create new tags on-the-fly

---

## 3. Data Model

### 3.1 Root Data Structure

```javascript
{
  title: String,                    // Script title
  keywords: Array<String>,          // Keywords to track
  lineLengthGuide: Number,          // Max characters per line
  currentIndex: Number,             // Counter for top-level lines
  currentNestedIndex: Number,       // Counter for second-level lines
  currentNestedNestedIndex: Number, // Counter for third-level lines
  showIndexes: Boolean,             // Toggle index display
  showComments: Boolean,            // Toggle comment display
  showTags: Boolean,                // Toggle tag display
  showKeywordDensity: Boolean,      // Toggle keyword panel
  showLineLengthGuide: Boolean,     // Toggle length warnings
  lines: Array<Line>                // All script lines
}
```

### 3.2 Line Object Structure

```javascript
{
  index: String,                    // e.g., "1", "1.2", "1.2.1"
  content: String,                  // Line text content
  tags: Array<String>,              // Associated tags
  comments: Array<Comment>,         // Line comments
  level: Number,                    // Nesting level (1, 2, or 3)
  parentIndex: String|null          // Parent line index
}
```

### 3.3 Comment Object Structure

```javascript
{
  author: String,                   // Comment author name
  content: String,                  // Comment text
  timestamp: String|null            // Optional timestamp (future)
}
```

---

## 4. Component Architecture

### 4.1 Alpine.js Component Structure

**Main App Component (`x-data="scriptApp()"`)**

Responsibilities:
- Maintain application state
- Handle all data mutations
- Provide computed properties
- Expose methods for UI interactions

**Key Methods:**
- `addLine(afterIndex)` - Create new line at current or next level
- `deleteLine(index)` - Remove line and handle renumbering
- `updateLineContent(index, content)` - Update line text
- `nestLine(index)` - Increase nesting level
- `unnestLine(index)` - Decrease nesting level
- `addTag(lineIndex, tag)` - Add tag to line
- `removeTag(lineIndex, tag)` - Remove tag from line
- `addComment(lineIndex, author, content)` - Add comment
- `removeComment(lineIndex, commentIndex)` - Remove comment
- `toggleShow(property)` - Toggle visibility flags
- `calculateKeywordDensity(keyword)` - Count keyword occurrences
- `checkLineLength(content)` - Validate line length
- `getAllTags()` - Get unique tags for autocomplete

**Computed Properties:**
- `totalWordCount` - Count all words in script
- `keywordStats` - Object with counts per keyword
- `uniqueTags` - All unique tags across lines

### 4.2 UI Component Breakdown

```
App Container
├── Header
│   ├── Script Title (editable)
│   └── Settings Panel
│       ├── Line Length Guide Input
│       ├── Show/Hide Toggles
│       └── Keywords Input
├── Main Editor Area
│   ├── Lines List
│   │   └── Line Item (repeated)
│   │       ├── Index Number (conditional)
│   │       ├── Content Textarea
│   │       ├── Length Indicator (conditional)
│   │       ├── Tags Display (conditional)
│   │       ├── Comments Indicator (conditional)
│   │       └── Metadata Actions
│   │           ├── Add/Edit Tags Button
│   │           └── Add/View Comments Button
│   └── Add Line Button
└── Sidebar (optional)
    ├── Keyword Density Panel (conditional)
    └── Export/Import Controls (future)
```

---

## 5. User Interface Design

### 5.1 Layout Structure

**Overall Layout:**
- Header with title and controls (fixed/sticky)
- Main content area (scrollable)
- Optional sidebar for keyword density
- Minimal chrome, maximum writing space

**Line Display:**
- Each line in a distinct container
- Clear visual hierarchy for nesting levels
- Left padding/indentation for nested lines
- Hover states for interaction affordances

### 5.2 Keyboard Interactions

**Primary Editing:**
- `Enter` - Create new line at current level
- `Enter + Enter` (double) - Return to parent level
- `Tab` - Increase nesting (up to level 3)
- `Shift + Tab` - Decrease nesting
- `Backspace` on empty line - Delete line
- Standard text editing (cut, copy, paste)

**Navigation:**
- `Arrow Up/Down` - Move between lines
- `Cmd/Ctrl + D` - Duplicate line (optional)
- `Cmd/Ctrl + Delete` - Delete line (optional)

### 5.3 Visual Design with KelpUI

**Color Scheme:**
- Use KelpUI default theme
- Success states for valid lines
- Warning states for approaching length limit
- Error states for exceeded length

**Components to Use:**
- Buttons for metadata actions
- Input fields for content
- Badges/chips for tags
- Cards/modals for comments
- Toggle switches for show/hide
- Form inputs for settings

**Responsive Behavior:**
- Stack sidebar below on mobile
- Reduce padding on smaller screens
- Maintain readability at all sizes

### 5.4 Line Metadata Interface

**Tags:**
- Display as colored badges next to line
- Click badge to remove
- Click "Add Tag" button to add
- Autocomplete dropdown from existing tags
- Different button color when tags exist

**Comments:**
- Icon/button shows comment count
- Different color when comments exist
- Click to open comments panel/modal
- Display all comments with author
- Add new comment inline

---

## 6. Technical Implementation Details

### 6.1 File Structure

```
/
├── index.html           # Main HTML file
├── styles.css           # Custom styles (if needed beyond KelpUI)
├── scriptwriter.js      # Alpine.js component logic
└── data.json            # Sample data structure reference
```

### 6.2 Alpine.js Component Pattern

**Component Initialization:**
```javascript
function scriptApp() {
  return {
    // State
    title: 'Untitled Script',
    keywords: [],
    lineLengthGuide: 150,
    currentIndex: 1,
    currentNestedIndex: 1,
    currentNestedNestedIndex: 1,
    showIndexes: true,
    showComments: true,
    showTags: true,
    showKeywordDensity: true,
    showLineLengthGuide: true,
    lines: [],
    
    // Initialization
    init() {
      // Setup initial state
    },
    
    // Methods
    addLine() { /* ... */ },
    // ... other methods
  }
}
```

### 6.3 Line Numbering Algorithm

**Index Generation Logic:**

```
When creating a new line:
1. Determine current nesting level
2. Find parent line (if nested)
3. Calculate next index at that level
4. Format: level1.level2.level3

Examples:
- After line "1": Create "2" (same level)
- After line "1" + Tab: Create "1.1" (nested)
- After line "1.2": Create "1.3" (same level)
- After line "1.2.1" + Enter + Enter: Create "1.3" (parent level)
```

**Renumbering Strategy:**
- When line deleted: Renumber subsequent siblings
- When line moved: Recalculate index tree
- Maintain parent-child relationships

### 6.4 Keyword Density Calculation

```javascript
calculateKeywordDensity(keyword) {
  const allText = this.lines
    .map(line => line.content.toLowerCase())
    .join(' ');
  
  const keywordLower = keyword.toLowerCase();
  const regex = new RegExp(keywordLower, 'gi');
  const matches = allText.match(regex);
  
  return matches ? matches.length : 0;
}
```

### 6.5 Line Length Validation

```javascript
checkLineLength(content) {
  const length = content.length;
  const max = this.lineLengthGuide;
  const warningThreshold = max * 0.9;
  
  if (length >= max) {
    return { status: 'exceeded', length, max };
  } else if (length >= warningThreshold) {
    return { status: 'warning', length, max };
  }
  return { status: 'ok', length, max };
}
```

### 6.6 Tag Autocomplete

```javascript
getAllTags() {
  const allTags = this.lines
    .flatMap(line => line.tags || []);
  return [...new Set(allTags)].sort();
}

filterTags(input) {
  const available = this.getAllTags();
  return available.filter(tag => 
    tag.toLowerCase().includes(input.toLowerCase())
  );
}
```

---

## 7. User Interactions & Workflows

### 7.1 Creating a New Script

1. Page loads with empty state or default template
2. User enters script title
3. User clicks in first line or presses any key to start writing
4. Auto-numbered as line "1"

### 7.2 Writing Hierarchical Content

**Scenario: Create segment with subsections**

1. Type content for line 1
2. Press Enter → Creates line 2
3. Press Tab → Converts to line 1.1
4. Type subsection content
5. Press Enter → Creates line 1.2
6. Type more subsection content
7. Press Enter twice → Returns to line 2

### 7.3 Adding Metadata

**Adding Tags:**
1. Click tag button on line
2. Tag input appears
3. Start typing → See autocomplete suggestions
4. Select existing tag or create new
5. Tag appears as badge
6. Click badge 'x' to remove

**Adding Comments:**
1. Click comment button on line
2. Comment panel/modal opens
3. Enter author name and comment
4. Save → Comment count increases
5. Click comment button again to view all

### 7.4 Managing Keywords

1. Click keyword settings
2. Enter keywords (one per line)
3. Keywords appear in density panel
4. Counts update live as content changes
5. Toggle density panel on/off as needed

### 7.5 Using Line Length Guide

1. Set maximum character count
2. Type content in line
3. Approaching limit → Warning emoji appears
4. Exceed limit → Red outline + message
5. Shorten line → Warning/error clears

---

## 8. Edge Cases & Constraints

### 8.1 Nesting Constraints

- **Max 3 levels deep**: Tab disabled at level 3
- **Cannot unnest level 1**: Shift+Tab disabled at top level
- **Empty parent levels**: If parent has no content, allow but mark visually

### 8.2 Deletion Behavior

- **Delete line with children**: Options:
  - Promote children to parent's level (recommended)
  - Delete entire subtree (with confirmation)
- **Delete last line**: Keep at least one line in document
- **Renumber after deletion**: Update all subsequent sibling indexes

### 8.3 Content Validation

- **Empty lines**: Allowed (for spacing/structure)
- **Duplicate content**: Allowed (no uniqueness constraint)
- **Special characters**: Allowed in content, tags, comments

### 8.4 Performance Considerations

- **Large scripts**: Optimize for ~500-1000 lines
- **Keyword search**: Debounce updates (300ms)
- **Auto-save**: Implement debounced auto-save (future)

### 8.5 Data Persistence (Future)

- **Current**: In-memory only
- **Future**: LocalStorage, then database
- **Export/Import**: JSON format matching data model
- **Version control**: Git-friendly text format option

---

## 9. Implementation Phases

### Phase 1: Core Editor
- Basic line creation and editing
- Hierarchical numbering system
- Keyboard navigation (Enter, Tab)
- Visual styling for hierarchy levels

### Phase 2: Metadata Features
- Tags system with autocomplete
- Comments system
- Visual indicators for metadata

### Phase 3: Writing Aids
- Keyword density tracking
- Line length guide with warnings
- Show/hide toggles

### Phase 4: Polish & UX
- Smooth animations
- Better keyboard shortcuts
- Mobile responsiveness
- Export/import functionality

---

## 10. Technical Constraints & Requirements

### Browser Support
- Modern browsers only (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript features allowed
- No IE11 support needed

### Dependencies
- **Alpine.js**: v3.x via CDN (`https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js`)
- **KelpUI**: Include via their recommended method (https://kelpui.com/)
- No npm packages or build tools

### Code Quality
- Clear, descriptive variable/function names
- Comments for complex logic
- Consistent code formatting
- Junior developer friendly

### Accessibility
- Semantic HTML
- Keyboard navigation support
- ARIA labels where needed
- Screen reader friendly (future enhancement)

---

## 11. Data Flow Diagram

```mermaid
graph TD
    A[User Input] --> B{Keyboard Event}
    B -->|Enter| C[Add New Line]
    B -->|Tab| D[Nest Line]
    B -->|Type| E[Update Content]
    
    C --> F[Update Index Counters]
    D --> F
    E --> G[Recalculate Stats]
    
    F --> H[Re-render Lines]
    G --> I[Update Keyword Density]
    G --> J[Check Line Length]
    
    H --> K[Display Updated UI]
    I --> K
    J --> K
    
    L[Toggle Controls] --> M[Update Show/Hide Flags]
    M --> K
    
    N[Add Tag/Comment] --> O[Update Line Metadata]
    O --> K
```

---

## 12. Component Interaction Flow

```mermaid
graph LR
    A[Alpine Component] --> B[Lines Array]
    A --> C[Settings State]
    A --> D[Computed Properties]
    
    B --> E[Line Items]
    E --> F[Content Textarea]
    E --> G[Metadata Buttons]
    
    C --> H[Show/Hide Toggles]
    C --> I[Keyword List]
    C --> J[Length Guide]
    
    D --> K[Keyword Density Stats]
    D --> L[Tag Autocomplete]
    
    F --> M[User Updates]
    G --> N[Tag/Comment Modals]
    
    M --> A
    N --> A
    H --> E
```

---

## 13. Success Metrics

### User Experience Goals
- **Writing Flow**: User can write continuously without UI interruption
- **Learning Curve**: New user productive within 5 minutes
- **Performance**: Smooth interaction with 500+ lines

### Technical Goals
- **Code Clarity**: Junior developer can understand and modify code
- **Zero Config**: Works immediately when opened in browser
- **Data Integrity**: All changes reflected in serializable object

---

## 14. Future Enhancements (Out of Scope)

- Real-time collaboration
- Version history / undo system
- Export to PDF/Word
- AI writing suggestions
- Character/word count per segment
- Reading time estimates
- Audio recording integration
- Video sync markers
- Team commenting/review workflow
- Custom numbering schemes
- Dark mode
- Custom keyboard shortcuts
- Drag-and-drop line reordering

---

## Conclusion

This specification provides a complete blueprint for building the script writer app using Alpine.js, HTML, and KelpUI. The architecture prioritizes simplicity, maintainability, and an excellent writing experience while maintaining flexibility for future enhancements.

The implementation should be straightforward for a junior developer to understand and extend, with no build steps or complex tooling required.
