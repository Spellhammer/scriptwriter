# Overview 
I want to make a tool that makes it easier to write scripts for spokesperson videos, mostly software demos.

Here are the requirements:

1. Each new line should be numbered, starting with 0
2. If I tab while on 2, it should become 1.1, then if I press enter, it should become 1.2, so on and so forth until I press enter twice to go back to 2.
3. Nesting should work up to three levels deep, e.g. 1, 1.1, and 1.1.1
4. Top-level lines (e.g. full-number lines, 1, 2, 3) should be bold and underlined
5. Second-level lines with lines nested under them should be bold only

Here's an example of the structure:

1 Segment About Socks
1.1 Origin of Socks
1.1.1 Did you know socks are old?
1.1.2 Super old, in fact
1.2 Modern Socks
1.2.1 Here are some modern socks
1.2.2 Can you notice the differences?
2 Segment About Pants
2.1 Pants Through The Years
2.1.1 Pants started as skirts
2.1.2 And now they're pants!

The goal is to make this as easy and natural possible. It should work just like creating an ordered list in HTML. In fact, use ordered lists if possible, where enter, tab, etc. behave as I described.

## Functionality 
Visually, lines should be easy to scan and presented in a way that we can show some meta data as well.

Each line can have some sub-properties, like comments, etc. Create a simple UI to indicate if there are any sub-properties of a given type (e.g. different button color) and then allow users to click those buttons to access those properties.

Here's the shape of the data:

```{
    "title": "My First Script",
    "keywords": [
        "keyword 1",
        "keyword 2"
    ],
    "lineLengthGuide": 150,
    "currentIndex": 1,
    "currentNestedIndex": 1,
    "currentNestedNestedIndex": 1,
    "showIndexes": true,
    "showComments": true,
    "showTags": true,
    "showKeywordDensity": true,
    "showLineLengthGuide": true,
    "lines": [
        {
            "index": 1,
            "content": "This is my content for this line",
            "tags": ["Main", "Alt"],
            "comments": [
                {
                "author": "Elijah Mills",
                "content": "Comment message goes here"
                },
                {
                    "author": "Elijah Mills",
                    "content": "Comment message goes here"
                }
            ]
        }
    ]
}```

Infer from this JSON-shaped data the exact controls and interface needed.

The UI should not get in the way. It's important that it's as easy to write lines in this as it is to type text in markdown.

### Keywords

The tool should allow you to input multiple keywords (one per line) and then provide density ratings for those keywords in the script as a whole. It should take the number of words in the total script and the number of occurrences of a given keyword (which may include spaces) and provide a density readout so that we can know how many times the keyword has been used. A simple number of occurrences is fine.

### Line Length Guide

Allow the user to determine a maximum line length.

When any line gets close to this length in characters, an indicator should show: something like a warning emoji.

If it exceeds it, a warning should show: "line length exceeded" and the line should be color coded or outlined in a red dashed outline or similar.

### Show/Hide Elements

The user should have the ability to show or hide elements like index numbers, tags, and comments.

Should also be able to turn off keyword density and line length indicators.

### Tagging

Tags should be arbitrary strings.

When typing a tag, propose tags from already existing tags in the script.

## Technical & Architecture

Use HTML and Alpine.js

Do not store anything right now, but keep all data in an object that can easily be serialized or otherwise stored in a database later. This object should follow the same shape described above.

Alpine.js can be included via CDN for now.

Write everything at a level of abstraction that is easy to understand for a jr developer. Do not use complex abstractions or unnecessary dependencies. NO BUILD STEPS.

For the styling, use KelpUI: https://kelpui.com/.



