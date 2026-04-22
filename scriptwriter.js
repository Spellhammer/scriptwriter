/**
 * Script Writer App - Alpine.js Component
 * 
 * A hierarchical script writing tool with metadata tracking and writing guidance.
 * Built with Alpine.js and KelpUI for a simple, browser-based experience.
 */

/**
 * Main Alpine.js component for the Script Writer application
 * @returns {Object} Alpine.js component object with state and methods
 */
function scriptApp() {
  return {
    // ==========================================
    // STATE: Application Data Model
    // ==========================================
    
    // Script metadata
    title: 'Untitled Script',
    
    // Keywords for density tracking
    keywords: [],
    keywordsInput: '', // Textarea binding for keywords input
    
    // Line length configuration
    lineLengthGuide: 150,
    
    // Index counters for hierarchical numbering
    currentIndex: 1,
    currentNestedIndex: 1,
    currentNestedNestedIndex: 1,
    
    // Track last Enter press for double Enter detection
    lastEnterTime: 0,
    lastEnterLineIndex: null,
    
    // Show/hide toggle flags
    showIndexes: true,
    showComments: true,
    showTags: true,
    showKeywordDensity: true,
    showLineLengthGuide: true,
    
    // Tag UI state
    editingTagForLine: null,      // Which line's tag input is open (null if none)
    tagInput: '',                  // Current value being typed in tag input
    tagSuggestions: [],            // Filtered tags for autocomplete
    
    // COMMENTS TEMPORARILY DISABLED - Will be re-enabled later
    // Comment UI state
    // editingCommentsForLine: null,  // Which line's comments are being viewed/edited
    // newCommentAuthor: '',          // Author name for new comment
    // newCommentContent: '',         // Content for new comment
    
    // Shot UI state
    editingShotForLine: null,      // Which line's shot is being edited (null if none)
    shotInput: '',                 // Current value being typed in shot input
    
    // Lines array - the core data structure
    lines: [],
    
    // ==========================================
    // INITIALIZATION
    // ==========================================
    
    /**
     * Initialize the application
     * Called automatically when Alpine.js mounts the component
     */
    init() {
      // Create one empty line to start
      this.lines = [
        {
          index: '1',
          content: '',
          tags: [],
          comments: [],
          shot: '',  // Shot instructions for this line
          level: 1,
          parentIndex: null
        }
      ];
      
      // Watch keywords input and parse into array
      this.$watch('keywordsInput', (value) => {
        // Split by newlines and filter out empty strings
        this.keywords = value
          .split('\n')
          .map(k => k.trim())
          .filter(k => k.length > 0);
      });
      
      console.log('Script Writer App initialized');
    },
    
    // ==========================================
    // CORE METHODS (Basic Structure)
    // ==========================================
    
    /**
     * Add a new line to the script with hierarchical numbering
     * @param {number} afterIndex - Array index to insert after (optional, defaults to end)
     * @param {number} level - Nesting level for the new line (optional, defaults to same as previous)
     */
    addLine(afterIndex = null, level = null) {
      let insertPosition, newLevel, newIndex, parentIndex = null;
      
      // Determine insert position
      if (afterIndex === null) {
        insertPosition = this.lines.length;
        const lastLine = this.lines[this.lines.length - 1];
        newLevel = level !== null ? level : (lastLine ? lastLine.level : 1);
      } else {
        insertPosition = afterIndex + 1;
        const currentLine = this.lines[afterIndex];
        newLevel = level !== null ? level : currentLine.level;
      }
      
      // Calculate the hierarchical index based on level
      newIndex = this.calculateNextIndex(afterIndex, newLevel);
      
      // Find parent index if nested
      if (newLevel > 1) {
        parentIndex = this.findParentIndex(insertPosition, newLevel);
      }
      
      const newLine = {
        index: newIndex,
        content: '',
        tags: [],
        comments: [],
        shot: '',  // Shot instructions for this line
        level: newLevel,
        parentIndex: parentIndex
      };
      
      this.lines.splice(insertPosition, 0, newLine);
      
      console.log(`Line added: ${newLine.index} at level ${newLevel}`);
      
      // Return the array index for focus management
      return insertPosition;
    },
    
    /**
     * Delete a line from the script and handle children
     * Strategy: Promote children to the deleted line's level
     * @param {number} index - Array index of the line to delete
     * @returns {number} Index of the line to focus after deletion
     */
    deleteLine(index) {
      // Prevent deleting if it's the last line
      if (this.lines.length <= 1) {
        console.log('Cannot delete the last line');
        return 0;
      }
      
      const deletedLine = this.lines[index];
      const deletedLineIndex = deletedLine.index;
      
      // Find all children of this line
      const children = this.lines.filter(line => line.parentIndex === deletedLineIndex);
      
      // Promote children: reduce their level by 1 and update parent
      children.forEach(child => {
        child.level = Math.max(1, child.level - 1);
        child.parentIndex = deletedLine.parentIndex;
      });
      
      // Remove the line
      this.lines.splice(index, 1);
      
      // Renumber all lines after deletion
      this.renumberLines();
      
      console.log(`Line deleted: ${deletedLineIndex}`);
      
      // Return the index to focus (previous line, or 0 if deleting first line)
      return Math.max(0, index - 1);
    },
    
    /**
     * Update the content of a specific line
     * Detects !tag and !shot triggers to open respective inputs
     * @param {number} index - Array index of the line
     * @param {string} content - New content for the line
     */
    updateLineContent(index, content) {
      if (this.lines[index]) {
        // Check for !tag trigger
        if (content.includes('!tag')) {
          this.lines[index].content = content.replace('!tag', '').trim();
          this.toggleTagInput(index);
          return;
        }
        
        // Check for !shot trigger
        if (content.includes('!shot')) {
          this.lines[index].content = content.replace('!shot', '').trim();
          this.toggleShotInput(index);
          return;
        }
        
        // Normal update
        this.lines[index].content = content;
        // Reactive update handled by Alpine.js
      }
    },
    
    /**
     * Increase the nesting level of a line (Tab key)
     * Maximum 3 levels of nesting
     * @param {number} index - Array index of the line to nest
     */
    nestLine(index) {
      const line = this.lines[index];
      
      // Cannot nest beyond level 3
      if (line.level >= 3) {
        console.log('Maximum nesting level reached (3)');
        return;
      }
      
      // Cannot nest the first line if it's at level 1 (no parent)
      if (index === 0 && line.level === 1) {
        console.log('Cannot nest the first line');
        return;
      }
      
      // Increase level
      line.level += 1;
      
      // Update parent index
      line.parentIndex = this.findParentIndex(index, line.level);
      
      // Renumber all lines to reflect new hierarchy
      this.renumberLines();
      
      console.log(`Line nested: now at level ${line.level}`);
    },
    
    /**
     * Decrease the nesting level of a line (Shift+Tab)
     * Cannot go below level 1
     * @param {number} index - Array index of the line to unnest
     */
    unnestLine(index) {
      const line = this.lines[index];
      
      // Cannot unnest below level 1
      if (line.level <= 1) {
        console.log('Already at minimum nesting level (1)');
        return;
      }
      
      // Decrease level
      line.level -= 1;
      
      // Update parent index
      if (line.level === 1) {
        line.parentIndex = null;
      } else {
        line.parentIndex = this.findParentIndex(index, line.level);
      }
      
      // Renumber all lines to reflect new hierarchy
      this.renumberLines();
      
      console.log(`Line unnested: now at level ${line.level}`);
    },
    
    /**
     * Add a tag to a specific line
     * Prevents duplicate tags on same line
     * @param {number} lineIndex - Array index of the line
     * @param {string} tag - Tag to add
     */
    addTag(lineIndex, tag) {
      if (this.lines[lineIndex] && tag.trim()) {
        const trimmedTag = tag.trim();
        // Prevent duplicate tags on same line
        if (!this.lines[lineIndex].tags.includes(trimmedTag)) {
          this.lines[lineIndex].tags.push(trimmedTag);
          console.log(`Tag added to line ${lineIndex}: ${trimmedTag}`);
        }
      }
    },
    
    /**
     * Remove a tag from a specific line
     * @param {number} lineIndex - Array index of the line
     * @param {string} tag - Tag to remove
     */
    removeTag(lineIndex, tag) {
      if (this.lines[lineIndex]) {
        const tagIndex = this.lines[lineIndex].tags.indexOf(tag);
        if (tagIndex > -1) {
          this.lines[lineIndex].tags.splice(tagIndex, 1);
          console.log(`Tag removed from line ${lineIndex}: ${tag}`);
        }
      }
    },
    
    /**
     * Filter existing tags for autocomplete suggestions
     * @param {string} input - Current input value
     * @returns {Array<string>} Filtered tag suggestions
     */
    filterTags(input) {
      if (!input || input.trim() === '') {
        return [];
      }
      
      const allTags = this.getAllTags();
      const searchTerm = input.toLowerCase().trim();
      
      // Filter tags that include the search term (case-insensitive)
      return allTags
        .filter(tag => tag.toLowerCase().includes(searchTerm))
        .slice(0, 10); // Limit to 10 suggestions
    },
    
    /**
     * Toggle tag input for a specific line
     * @param {number} lineIndex - Array index of the line
     */
    toggleTagInput(lineIndex) {
      if (this.editingTagForLine === lineIndex) {
        // Close the tag input
        this.editingTagForLine = null;
        this.tagInput = '';
        this.tagSuggestions = [];
      } else {
        // Open tag input for this line
        this.editingTagForLine = lineIndex;
        this.tagInput = '';
        this.tagSuggestions = [];
        
        // Auto-focus the tag input field
        this.$nextTick(() => {
          const tagInputs = document.querySelectorAll('.tag-input-field');
          if (tagInputs && tagInputs.length > 0) {
            tagInputs[tagInputs.length - 1].focus();
          }
        });
      }
    },
    
    /**
     * Update tag suggestions based on input
     * @param {string} input - Current input value
     */
    updateTagSuggestions(input) {
      this.tagSuggestions = this.filterTags(input);
    },
    
    /**
     * Add tag from input and clear
     * @param {number} lineIndex - Array index of the line
     */
    submitTag(lineIndex) {
      if (this.tagInput.trim()) {
        this.addTag(lineIndex, this.tagInput);
        this.tagInput = '';
        this.tagSuggestions = [];
      }
      // Close tag input and refocus line textarea
      this.editingTagForLine = null;
      this.$nextTick(() => {
        this.focusLine(lineIndex);
      });
    },
    
    // COMMENTS TEMPORARILY DISABLED - Will be re-enabled later
    /**
     * Add a comment to a specific line
     * @param {number} lineIndex - Array index of the line
     * @param {string} author - Comment author name
     * @param {string} content - Comment content
     */
    /*
    addComment(lineIndex, author, content) {
      if (this.lines[lineIndex] && author.trim() && content.trim()) {
        const comment = {
          author: author.trim(),
          content: content.trim(),
          timestamp: new Date().toISOString()
        };
        this.lines[lineIndex].comments.push(comment);
        console.log(`Comment added to line ${lineIndex}`);
      }
    },
    
    removeComment(lineIndex, commentIndex) {
      if (this.lines[lineIndex] && this.lines[lineIndex].comments[commentIndex]) {
        this.lines[lineIndex].comments.splice(commentIndex, 1);
        console.log(`Comment removed from line ${lineIndex}`);
      }
    },
    
    getCommentCount(lineIndex) {
      if (this.lines[lineIndex]) {
        return this.lines[lineIndex].comments.length;
      }
      return 0;
    },
    
    toggleCommentPanel(lineIndex) {
      if (this.editingCommentsForLine === lineIndex) {
        this.editingCommentsForLine = null;
        this.newCommentAuthor = '';
        this.newCommentContent = '';
      } else {
        this.editingCommentsForLine = lineIndex;
        this.newCommentAuthor = '';
        this.newCommentContent = '';
      }
    },
    
    submitComment(lineIndex) {
      if (this.newCommentAuthor.trim() && this.newCommentContent.trim()) {
        this.addComment(lineIndex, this.newCommentAuthor, this.newCommentContent);
        this.newCommentAuthor = '';
        this.newCommentContent = '';
      }
    },
    */
    
    /**
     * Toggle shot input for a specific line
     * @param {number} lineIndex - Array index of the line
     */
    toggleShotInput(lineIndex) {
      if (this.editingShotForLine === lineIndex) {
        // Close the shot input
        this.editingShotForLine = null;
        this.shotInput = '';
      } else {
        // Open shot input for this line and load existing shot
        this.editingShotForLine = lineIndex;
        this.shotInput = this.lines[lineIndex].shot || '';
        
        // Auto-focus the shot textarea
        this.$nextTick(() => {
          const shotTextareas = document.querySelectorAll('.comment-panel textarea');
          if (shotTextareas && shotTextareas.length > 0) {
            shotTextareas[shotTextareas.length - 1].focus();
          }
        });
      }
    },
    
    /**
     * Submit shot instructions to a line
     * @param {number} lineIndex - Array index of the line
     */
    submitShot(lineIndex) {
      if (this.lines[lineIndex]) {
        this.lines[lineIndex].shot = this.shotInput.trim();
        this.editingShotForLine = null;
        this.shotInput = '';
        console.log(`Shot updated for line ${lineIndex}`);
        // Refocus line textarea
        this.$nextTick(() => {
          this.focusLine(lineIndex);
        });
      }
    },
    
    /**
     * Check if a line has shot instructions
     * @param {number} lineIndex - Array index of the line
     * @returns {boolean} True if line has shot instructions
     */
    hasShot(lineIndex) {
      return this.lines[lineIndex] && this.lines[lineIndex].shot && this.lines[lineIndex].shot.trim().length > 0;
    },
    
    /**
     * Clear shot instructions from a line
     * @param {number} lineIndex - Array index of the line
     */
    clearShot(lineIndex) {
      if (this.lines[lineIndex]) {
        this.lines[lineIndex].shot = '';
        console.log(`Shot cleared for line ${lineIndex}`);
      }
    },
    
    // ==========================================
    // COMPUTED PROPERTIES
    // ==========================================
    
    /**
     * Calculate the total word count across all lines
     * @returns {number} Total number of words in the script
     */
    totalWordCount() {
      return this.lines.reduce((total, line) => {
        // Split by whitespace and count non-empty strings
        const words = line.content.trim().split(/\s+/).filter(w => w.length > 0);
        return total + words.length;
      }, 0);
    },
    
    /**
     * Get all unique tags across all lines
     * Used for tag autocomplete functionality
     * @returns {Array<string>} Sorted array of unique tags
     */
    getAllTags() {
      // Flatten all tags from all lines
      const allTags = this.lines.flatMap(line => line.tags || []);
      
      // Return unique tags, sorted alphabetically
      return [...new Set(allTags)].sort();
    },
    
    /**
     * Calculate keyword density (occurrences of a keyword)
     * @param {string} keyword - Keyword to search for
     * @returns {number} Number of occurrences
     */
    calculateKeywordDensity(keyword) {
      // Combine all line content into one string
      const allText = this.lines
        .map(line => line.content.toLowerCase())
        .join(' ');
      
      // Search for keyword (case-insensitive)
      const keywordLower = keyword.toLowerCase();
      const regex = new RegExp(`\\b${this.escapeRegex(keywordLower)}\\b`, 'gi');
      const matches = allText.match(regex);
      
      return matches ? matches.length : 0;
    },
    
    /**
     * Check line length and return status
     * @param {string} content - Line content to check
     * @returns {Object} Status object with status, length, and max
     */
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
    },
    
    // ==========================================
    // HIERARCHICAL NUMBERING HELPERS
    // ==========================================
    
    /**
     * Calculate the next hierarchical index for a new line
     * @param {number} afterIndex - Array index of the line before the new one
     * @param {number} level - Nesting level for the new line
     * @returns {string} Calculated index (e.g., "1", "1.2", "1.2.3")
     */
    calculateNextIndex(afterIndex, level) {
      if (afterIndex === null || afterIndex === undefined || afterIndex < 0) {
        // Adding at the beginning or to empty list
        return level === 1 ? '1' : '1.1';
      }
      
      const currentLine = this.lines[afterIndex];
      
      // Find the next sibling at the same level
      let counter = 1;
      
      // Look backwards from afterIndex to find the last sibling at this level
      for (let i = afterIndex; i >= 0; i--) {
        if (this.lines[i].level === level) {
          // Parse the last segment of the index
          const indexParts = this.lines[i].index.split('.');
          counter = parseInt(indexParts[indexParts.length - 1]) + 1;
          break;
        }
      }
      
      // Build the hierarchical index
      if (level === 1) {
        return String(counter);
      } else if (level === 2) {
        const parent = this.findParentIndex(afterIndex + 1, level);
        return parent ? `${parent}.${counter}` : `1.${counter}`;
      } else if (level === 3) {
        const parent = this.findParentIndex(afterIndex + 1, level);
        return parent ? `${parent}.${counter}` : `1.1.${counter}`;
      }
      
      return '1';
    },
    
    /**
     * Find the parent index for a line at a given position and level
     * @param {number} position - Array position to search from
     * @param {number} level - Current nesting level
     * @returns {string|null} Parent index or null if no parent
     */
    findParentIndex(position, level) {
      if (level <= 1) {
        return null;
      }
      
      const targetLevel = level - 1;
      
      // Search backwards for a line at the parent level
      for (let i = position - 1; i >= 0; i--) {
        if (this.lines[i].level === targetLevel) {
          return this.lines[i].index;
        }
      }
      
      return null;
    },
    
    /**
     * Renumber all lines to maintain proper hierarchical numbering
     * Called after any structural change (nest, unnest, delete)
     */
    renumberLines() {
      const counters = {
        1: 0,  // Level 1 counter
      };
      
      this.lines.forEach((line, index) => {
        const level = line.level;
        
        // Find parent index
        let parentIndex = null;
        if (level > 1) {
          for (let i = index - 1; i >= 0; i--) {
            if (this.lines[i].level === level - 1) {
              parentIndex = this.lines[i].index;
              break;
            }
          }
        }
        
        line.parentIndex = parentIndex;
        
        // Create counter key based on parent
        const counterKey = parentIndex ? `${parentIndex}` : String(level);
        
        // Initialize counter if needed
        if (!counters[counterKey]) {
          counters[counterKey] = 0;
        }
        
        // Increment counter
        counters[counterKey]++;
        
        // Build the hierarchical index
        if (level === 1) {
          line.index = String(counters[counterKey]);
        } else if (parentIndex) {
          line.index = `${parentIndex}.${counters[counterKey]}`;
        }
        
        // Reset child counters when we encounter a new parent
        // This prevents counter pollution across different branches
        const childKey = `${line.index}`;
        if (counters[childKey]) {
          counters[childKey] = 0;
        }
      });
    },
    
    /**
     * Check if a line has children (for styling purposes)
     * @param {string} lineIndex - The hierarchical index of the line
     * @returns {boolean} True if line has children
     */
    hasChildren(lineIndex) {
      return this.lines.some(line => line.parentIndex === lineIndex);
    },
    
    /**
     * Handle keyboard events on textareas
     * @param {KeyboardEvent} event - The keyboard event
     * @param {number} index - Array index of the current line
     */
    handleKeyPress(event, index) {
      const key = event.key;
      const shiftKey = event.shiftKey;
      const line = this.lines[index];
      
      // Note: Cmd/Ctrl + Shift + T/S are handled by global listener in init()
      
      // Enter key - create new line
      if (key === 'Enter' && !shiftKey) {
        event.preventDefault();
        
        const now = Date.now();
        const timeSinceLastEnter = now - this.lastEnterTime;
        
        // Double Enter detection (within 500ms on same line)
        if (timeSinceLastEnter < 500 && this.lastEnterLineIndex === index && line.level > 1) {
          // Return to parent level
          const newIndex = this.addLine(index, line.level - 1);
          this.$nextTick(() => {
            this.focusLine(newIndex);
          });
        } else {
          // Single Enter - add line at current level
          const newIndex = this.addLine(index, line.level);
          this.$nextTick(() => {
            this.focusLine(newIndex);
          });
        }
        
        this.lastEnterTime = now;
        this.lastEnterLineIndex = index;
      }
      
      // Tab key - increase nesting
      else if (key === 'Tab' && !shiftKey) {
        event.preventDefault();
        this.nestLine(index);
      }
      
      // Shift+Tab - decrease nesting
      else if (key === 'Tab' && shiftKey) {
        event.preventDefault();
        this.unnestLine(index);
      }
      
      // Backspace on empty line - delete line
      else if (key === 'Backspace' && line.content === '') {
        event.preventDefault();
        const focusIndex = this.deleteLine(index);
        this.$nextTick(() => {
          this.focusLine(focusIndex);
        });
      }
    },
    
    /**
     * Focus a specific line's textarea
     * @param {number} index - Array index of the line to focus
     */
    focusLine(index) {
      if (index >= 0 && index < this.lines.length) {
        const textarea = document.querySelectorAll('.line-textarea')[index];
        if (textarea) {
          textarea.focus();
        }
      }
    },
    
    // ==========================================
    // UTILITY METHODS
    // ==========================================
    
    /**
     * Escape special regex characters
     * @param {string} string - String to escape
     * @returns {string} Escaped string
     */
    escapeRegex(string) {
      return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    },
    
    // ==========================================
    // EXPORT/IMPORT METHODS
    // ==========================================
    
    /**
     * Export script data as JSON file
     * Downloads a JSON file with all script data
     */
    exportAsJSON() {
      const data = {
        title: this.title,
        keywords: this.keywords,
        keywordsInput: this.keywordsInput,
        lineLengthGuide: this.lineLengthGuide,
        showIndexes: this.showIndexes,
        showComments: this.showComments,
        showTags: this.showTags,
        showKeywordDensity: this.showKeywordDensity,
        showLineLengthGuide: this.showLineLengthGuide,
        lines: this.lines
      };
      
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.title || 'script'}.json`;
      a.click();
      URL.revokeObjectURL(url);
      
      console.log('Script exported as JSON');
    },
    
    /**
     * Export script as plain text for teleprompter
     * Format with markdown based on hierarchy:
     * - Level 1: # {index} {content}
     * - Level 2: ## {index} {content}
     * - Level 3: ### {index} {content}
     */
    exportAsPlainText() {
      let text = '';
      
      this.lines.forEach((line, index) => {
        if (!line.content.trim()) {
          // Skip empty lines or add blank line for readability
          text += '\n';
          return;
        }
        
        // Apply markdown formatting based on level with index number
        // Add shot information if present
        const shotInfo = line.shot && line.shot.trim() ? ` [Shot: ${line.shot}]` : '';
        
        if (line.level === 1) {
          text += `# ${line.index} ${line.content}${shotInfo}\n`;
        } else if (line.level === 2) {
          text += `## ${line.index} ${line.content}${shotInfo}\n`;
        } else if (line.level === 3) {
          text += `### ${line.index} ${line.content}${shotInfo}\n`;
        } else {
          text += `${line.index} ${line.content}${shotInfo}\n`;
        }
        
        // Add blank line between sections for readability
        if (line.level === 1 && index < this.lines.length - 1) {
          text += '\n';
        }
      });
      
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.title || 'script'}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      
      console.log('Script exported as plain text');
    },
    
    /**
     * Export shotlist as plain text
     * Only includes lines that have shot instructions
     * Format: {Index}: {Shot text}
     */
    exportShotlist() {
      let text = '';
      
      this.lines.forEach((line) => {
        if (line.shot && line.shot.trim()) {
          text += `${line.index}: ${line.shot}\n`;
        }
      });
      
      if (text === '') {
        text = 'No shots defined.\n';
      }
      
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.title || 'script'}-shotlist.txt`;
      a.click();
      URL.revokeObjectURL(url);
      
      console.log('Shotlist exported');
    },
    
    /**
     * Import script from JSON file
     * @param {Event} event - File input change event
     */
    importFromJSON(event) {
      const file = event.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          
          // Validate structure
          if (!data.lines || !Array.isArray(data.lines)) {
            alert('Invalid JSON file: missing or invalid lines array');
            return;
          }
          
          // Load data into application
          this.title = data.title || 'Untitled Script';
          this.keywords = data.keywords || [];
          this.keywordsInput = data.keywordsInput || '';
          this.lineLengthGuide = data.lineLengthGuide || 150;
          this.showIndexes = data.showIndexes !== undefined ? data.showIndexes : true;
          this.showComments = data.showComments !== undefined ? data.showComments : true;
          this.showTags = data.showTags !== undefined ? data.showTags : true;
          this.showKeywordDensity = data.showKeywordDensity !== undefined ? data.showKeywordDensity : true;
          this.showLineLengthGuide = data.showLineLengthGuide !== undefined ? data.showLineLengthGuide : true;
          this.lines = data.lines;
          
          console.log('Script imported successfully');
          
          // Reset file input
          event.target.value = '';
        } catch (error) {
          console.error('Error importing JSON:', error);
          alert('Error importing file: Invalid JSON format');
        }
      };
      reader.readAsText(file);
    },
    
    /**
     * Remove a keyword from the tracking list
     * @param {string} keyword - Keyword to remove
     */
    removeKeyword(keyword) {
      const lines = this.keywordsInput.split('\n');
      const filtered = lines.filter(k => k.trim() !== keyword.trim());
      this.keywordsInput = filtered.join('\n');
      console.log(`Keyword removed: ${keyword}`);
    }
  };
}
