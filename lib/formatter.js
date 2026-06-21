#!/usr/bin/env node

/**
 * Manual formatter taken straight from https://github.com/umbrae/jsonlintdotcom
**/

/*jslint white: true, devel: true, onevar: true, browser: true, undef: true, nomen: true, regexp: true, plusplus: false, bitwise: true, newcap: true, maxerr: 50, indent: 4 */

/**
 * jsl.format - Provide json reformatting in a character-by-character approach, so that even invalid JSON may be reformatted (to the best of its ability).
 *
**/
var formatter = (function () {

    function repeat(s, count) {
        return new Array(count + 1).join(s);
    }

    // A quote is only an escape target when it is preceded by an odd number of
    // consecutive backslashes. Looking at a single preceding character is not
    // enough: a string ending in an escaped backslash (e.g. "a\\") would be
    // misread as an escaped quote and the string boundary would be lost.
    function isEscaped(str, position) {
        var backslashes = 0;
        while (position > 0 && str.charAt(position - 1) === '\\') {
            backslashes += 1;
            position -= 1;
        }
        return backslashes % 2 === 1;
    }

    function formatJson(json, indentChars) {
        var i           = 0,
            il          = 0,
            tab         = (typeof indentChars !== "undefined") ? indentChars : "    ",
            newJson     = "",
            indentLevel = 0,
            inString    = false,
            currentChar = null;

        for (i = 0, il = json.length; i < il; i += 1) { 
            currentChar = json.charAt(i);

            switch (currentChar) {
            case '{': 
            case '[': 
                if (!inString) { 
                    newJson += currentChar + "\n" + repeat(tab, indentLevel + 1);
                    indentLevel += 1; 
                } else { 
                    newJson += currentChar; 
                }
                break; 
            case '}': 
            case ']': 
                if (!inString) { 
                    indentLevel -= 1; 
                    newJson += "\n" + repeat(tab, indentLevel) + currentChar; 
                } else { 
                    newJson += currentChar; 
                } 
                break; 
            case ',': 
                if (!inString) { 
                    newJson += ",\n" + repeat(tab, indentLevel); 
                } else { 
                    newJson += currentChar; 
                } 
                break; 
            case ':': 
                if (!inString) { 
                    newJson += ": "; 
                } else { 
                    newJson += currentChar; 
                } 
                break; 
            case ' ':
            case "\n":
            case "\t":
                if (inString) {
                    newJson += currentChar;
                }
                break;
            case '"': 
                if (!isEscaped(json, i)) {
                    inString = !inString; 
                }
                newJson += currentChar; 
                break;
            default: 
                newJson += currentChar; 
                break;                    
            } 
        } 

        return newJson; 
    }

    return { "formatJson": formatJson };

}());

if (typeof require !== 'undefined' && typeof exports !== 'undefined') {
  exports.formatter = formatter;
}