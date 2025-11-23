/**
 * TIBCO Logic Parser
 * Translates TIBCO logic expressions into plain English
 */

// Dictionary of TIBCO/XPath functions and their explanation templates
const functionDefinitions = {
  // String Functions
  'contains': (args) => `${explainValue(args[0])} contains ${explainValue(args[1])}`,
  'starts-with': (args) => `${explainValue(args[0])} starts with ${explainValue(args[1])}`,
  'ends-with': (args) => `${explainValue(args[0])} ends with ${explainValue(args[1])}`,
  'string-length': (args) => `the length of ${explainValue(args[0])}`,
  'substring': (args) => `extract ${explainValue(args[2])} characters from ${explainValue(args[0])} starting at position ${explainValue(args[1])}`,
  'substring-before': (args) => `text from ${explainValue(args[0])} before ${explainValue(args[1])}`,
  'substring-after': (args) => `text from ${explainValue(args[0])} after ${explainValue(args[1])}`,
  'concat': (args) => `combine ${args.map(a => explainValue(a)).join(', ')}`,
  'upper-case': (args) => `${explainValue(args[0])} converted to uppercase`,
  'lower-case': (args) => `${explainValue(args[0])} converted to lowercase`,
  'normalize-space': (args) => `${explainValue(args[0])} with normalized whitespace`,
  'translate': (args) => `${explainValue(args[0])} with characters ${explainValue(args[1])} replaced by ${explainValue(args[2])}`,
  'replace': (args) => `replace pattern ${explainValue(args[1])} in ${explainValue(args[0])} with ${explainValue(args[2])}`,
  'matches': (args) => `${explainValue(args[0])} matches pattern ${explainValue(args[1])}`,
  
  // Number Functions
  'number': (args) => `${explainValue(args[0])} converted to a number`,
  'round': (args) => `${explainValue(args[0])} rounded to nearest integer`,
  'floor': (args) => `${explainValue(args[0])} rounded down`,
  'ceiling': (args) => `${explainValue(args[0])} rounded up`,
  'abs': (args) => `absolute value of ${explainValue(args[0])}`,
  'format-number': (args) => `format ${explainValue(args[0])} using pattern ${explainValue(args[1])}`,
  'sum': (args) => `sum of ${explainValue(args[0])}`,
  
  // Date/Time Functions
  'current-date': () => `today's date`,
  'current-dateTime': () => `current date and time`,
  'current-time': () => `current time`,
  'format-dateTime': (args) => `format date ${explainValue(args[0])} as ${explainValue(args[1])}`,
  'format-date': (args) => `format date ${explainValue(args[0])} as ${explainValue(args[1])}`,
  'year-from-dateTime': (args) => `year from ${explainValue(args[0])}`,
  'month-from-dateTime': (args) => `month from ${explainValue(args[0])}`,
  'day-from-dateTime': (args) => `day from ${explainValue(args[0])}`,
  'hours-from-dateTime': (args) => `hour from ${explainValue(args[0])}`,
  'minutes-from-dateTime': (args) => `minute from ${explainValue(args[0])}`,
  'seconds-from-dateTime': (args) => `second from ${explainValue(args[0])}`,
  'timezone-from-dateTime': (args) => `timezone from ${explainValue(args[0])}`,
  
  // Boolean/Logical Functions
  'boolean': (args) => `${explainValue(args[0])} as boolean`,
  'not': (args) => `NOT (${explainCondition(args[0])})`,
  'true': () => `true`,
  'false': () => `false`,
  'exists': (args) => `${explainValue(args[0])} exists`,
  'empty': (args) => `${explainValue(args[0])} is empty`,
  'is-null': (args) => `${explainValue(args[0])} is empty or null`,
  
  // Sequence/Node Functions
  'count': (args) => `count of ${explainValue(args[0])}`,
  'index-of': (args) => `position of ${explainValue(args[1])} in ${explainValue(args[0])}`,
  'distinct-values': (args) => `unique values from ${explainValue(args[0])}`,
  'union': (args) => `union of ${explainValue(args[0])} and ${explainValue(args[1])}`,
  'intersect': (args) => `intersection of ${explainValue(args[0])} and ${explainValue(args[1])}`
};

export function explainLogic(logic) {
  if (!logic || logic.trim() === '') {
    return 'Please enter some logic to explain.';
  }

  try {
    const trimmedLogic = logic.trim();
    
    // Check if it's a multi-line script (contains newlines or semicolons)
    // and doesn't look like a single large if/choose block
    const isMultiLine = (trimmedLogic.includes('\n') || trimmedLogic.includes(';')) && 
                        !trimmedLogic.toLowerCase().startsWith('if ') && 
                        !trimmedLogic.toLowerCase().startsWith('choose ');
    
    if (isMultiLine) {
      return explainScript(trimmedLogic);
    }
    
    // Handle when/choose patterns
    if (trimmedLogic.toLowerCase().includes('when ') || trimmedLogic.toLowerCase().includes('choose ')) {
      return explainWhenChoose(trimmedLogic);
    }
    
    // Handle if-then-else patterns (including nested)
    if (trimmedLogic.toLowerCase().includes('if ')) {
      return explainConditional(trimmedLogic);
    }
    
    // Handle simple assignments
    if (trimmedLogic.includes('=')) {
      return explainAssignment(trimmedLogic);
    }
    
    // Try to explain as a standalone expression/function call
    const functionResult = explainTibcoFunction(trimmedLogic);
    if (functionResult) {
      return `**Expression:**\n${functionResult}`;
    }
    
    return `I'll explain: ${trimmedLogic}\n\nThis appears to be a custom logic statement.`;
  } catch (error) {
    return `Unable to parse this logic. Please check the syntax.`;
  }
}

function explainScript(script) {
  // Split by newlines or semicolons, but respect quotes and parentheses
  const lines = splitScriptLines(script);
  const result = [];
  
  result.push('**Logic Sequence:**');
  result.push('Execute the following steps in order:');
  result.push('');
  
  lines.forEach((line, index) => {
    if (!line.trim()) return;
    
    result.push(`**Step ${index + 1}:**`);
    // Recursively explain each line, but indent the output
    const explanation = explainLogic(line);
    // Remove "Logic Sequence" header if recursive call added it (shouldn't happen with current logic)
    result.push(explanation.split('\n').map(l => `  ${l}`).join('\n'));
    result.push('');
  });
  
  return result.join('\n');
}

function splitScriptLines(script) {
  const lines = [];
  let current = '';
  let parenDepth = 0;
  let inQuotes = false;
  let quoteChar = '';
  
  for (let i = 0; i < script.length; i++) {
    const char = script[i];
    
    if ((char === '"' || char === "'") && (i === 0 || script[i-1] !== '\\')) {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inQuotes = false;
      }
    }
    
    if (!inQuotes) {
      if (char === '(') parenDepth++;
      if (char === ')') parenDepth--;
      
      if ((char === '\n' || char === ';') && parenDepth === 0) {
        if (current.trim()) lines.push(current.trim());
        current = '';
        continue;
      }
    }
    
    current += char;
  }
  
  if (current.trim()) {
    lines.push(current.trim());
  }
  
  return lines;
}

function explainConditional(logic) {
  const result = [];
  let depth = 0;
  
  // Handle nested if-else-if chains
  const segments = parseIfElseChain(logic);
  
  if (segments.length > 0) {
    segments.forEach((segment, index) => {
      if (index > 0) {
        result.push('');
      }
      
      if (segment.type === 'if' || segment.type === 'elseif') {
        const prefix = segment.type === 'elseif' ? '**Otherwise, when:**' : '**When:**';
        result.push(prefix);
        result.push(explainCondition(segment.condition));
        result.push('');
        result.push('**Then:**');
        result.push(explainAction(segment.action));
      } else if (segment.type === 'else') {
        result.push('**Otherwise:**');
        result.push(explainAction(segment.action));
      }
    });
    
    return result.join('\n');
  }
  
  return 'Could not parse this conditional logic.';
}

function parseIfElseChain(logic) {
  const segments = [];
  let remaining = logic.trim();
  
  // Match the first if statement
  const ifMatch = remaining.match(/^if\s+(.+?)\s+then\s+(.+?)(?:\s+else\s+if\s+|\s+else\s+|$)/i);
  
  if (ifMatch) {
    const condition = ifMatch[1];
    let action = ifMatch[2];
    
    // Check if there's an else if or else following
    const afterThen = remaining.substring(ifMatch[0].length);
    
    // Extract action properly (stop at 'else')
    const elsePos = remaining.toLowerCase().indexOf(' else ', remaining.toLowerCase().indexOf(' then '));
    if (elsePos !== -1) {
      const thenPos = remaining.toLowerCase().indexOf(' then ') + 6;
      action = remaining.substring(thenPos, elsePos).trim();
      remaining = remaining.substring(elsePos).trim();
    } else {
      segments.push({ type: 'if', condition, action });
      return segments;
    }
    
    segments.push({ type: 'if', condition, action });
    
    // Process remaining else if / else statements
    while (remaining.toLowerCase().startsWith('else')) {
      remaining = remaining.substring(4).trim(); // Remove 'else'
      
      if (remaining.toLowerCase().startsWith('if ')) {
        // else if case
        remaining = remaining.substring(3).trim(); // Remove 'if '
        const elseIfMatch = remaining.match(/^(.+?)\s+then\s+(.+?)(?:\s+else\s+|$)/i);
        
        if (elseIfMatch) {
          const elseIfCondition = elseIfMatch[1];
          let elseIfAction = elseIfMatch[2];
          
          const nextElsePos = remaining.toLowerCase().indexOf(' else ', remaining.toLowerCase().indexOf(' then '));
          if (nextElsePos !== -1) {
            const thenPos = remaining.toLowerCase().indexOf(' then ') + 6;
            elseIfAction = remaining.substring(thenPos, nextElsePos).trim();
            remaining = remaining.substring(nextElsePos).trim();
          } else {
            segments.push({ type: 'elseif', condition: elseIfCondition, action: elseIfAction });
            break;
          }
          
          segments.push({ type: 'elseif', condition: elseIfCondition, action: elseIfAction });
        }
      } else {
        // Final else case
        segments.push({ type: 'else', action: remaining });
        break;
      }
    }
  }
  
  return segments;
}

function explainCondition(condition) {
  // Handle compound conditions (AND, OR)
  if (condition.toLowerCase().includes(' and ')) {
    const parts = condition.split(/\s+and\s+/i);
    const explanations = parts.map(part => explainSimpleCondition(part.trim()));
    return 'All of these conditions are true:\n' + explanations.map(e => `  • ${e}`).join('\n');
  }
  
  if (condition.toLowerCase().includes(' or ')) {
    const parts = condition.split(/\s+or\s+/i);
    const explanations = parts.map(part => explainSimpleCondition(part.trim()));
    return 'Any of these conditions are true:\n' + explanations.map(e => `  • ${e}`).join('\n');
  }
  
  return explainSimpleCondition(condition);
}

function explainSimpleCondition(condition) {
  // Handle TIBCO functions first
  const functionResult = explainTibcoFunction(condition);
  if (functionResult) {
    return functionResult;
  }
  
  // Handle different operators
  const operators = {
    '>=': 'is greater than or equal to',
    '<=': 'is less than or equal to',
    '>': 'is greater than',
    '<': 'is less than',
    '==': 'equals',
    '=': 'equals',
    '!=': 'does not equal',
    '<>': 'does not equal'
  };
  
  for (const [op, text] of Object.entries(operators)) {
    if (condition.includes(op)) {
      const parts = condition.split(op).map(p => p.trim());
      const left = explainValue(parts[0]);
      const right = explainValue(parts[1]);
      return `${left} ${text} ${right}`;
    }
  }
  
  // Handle boolean values
  if (condition.toLowerCase() === 'true') {
    return 'this is true';
  }
  if (condition.toLowerCase() === 'false') {
    return 'this is false';
  }
  
  return explainValue(condition);
}

function explainTibcoFunction(expr) {
  const trimmed = expr.trim();
  
  // Generic function parser: name(args)
  const match = trimmed.match(/^([a-zA-Z0-9\-_]+)\s*\((.*)\)$/s);
  
  if (match) {
    const funcName = match[1].toLowerCase();
    const argsString = match[2];
    
    if (functionDefinitions[funcName]) {
      const args = splitFunctionArgs(argsString);
      return functionDefinitions[funcName](args);
    }
  }
  
  return null;
}

function splitFunctionArgs(argsString) {
  const args = [];
  let current = '';
  let parenDepth = 0;
  let inQuotes = false;
  let quoteChar = '';
  
  for (let i = 0; i < argsString.length; i++) {
    const char = argsString[i];
    
    if ((char === '"' || char === "'") && (i === 0 || argsString[i-1] !== '\\')) {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inQuotes = false;
      }
    }
    
    if (!inQuotes) {
      if (char === '(') parenDepth++;
      if (char === ')') parenDepth--;
      
      if (char === ',' && parenDepth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
    }
    
    current += char;
  }
  
  if (current.trim()) {
    args.push(current.trim());
  }
  
  return args;
}

function explainValue(value) {
  value = value.trim();
  
  // Check if it's a TIBCO function call
  const functionResult = explainTibcoFunction(value);
  if (functionResult) {
    return functionResult;
  }
  
  // Remove quotes from strings
  if ((value.startsWith("'") && value.endsWith("'")) || 
      (value.startsWith('"') && value.endsWith('"'))) {
    return `"${value.slice(1, -1)}"`;
  }
  
  // Check if it's a number
  if (!isNaN(value) && value !== '') {
    return value;
  }
  
  // Convert camelCase and snake_case to readable text
  const readable = value
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/\$/g, '')
    .toLowerCase()
    .trim();
  
  return `**${readable}**`;
}

function explainAction(action) {
  const actions = action.trim().split(/\s*,\s*/);
  
  if (actions.length === 1) {
    return explainSingleAction(actions[0]);
  }
  
  const explanations = actions.map(a => explainSingleAction(a));
  return explanations.map(e => `  • ${e}`).join('\n');
}

function explainSingleAction(action) {
  // Handle assignments
  if (action.includes('=')) {
    const parts = action.split('=').map(p => p.trim());
    const variable = humanizeValue(parts[0]);
    const value = explainValue(parts[1]);
    return `Set ${variable} to ${value}`;
  }
  
  return explainValue(action);
}

function explainAssignment(logic) {
  const parts = logic.split('=').map(p => p.trim());
  if (parts.length === 2) {
    const variable = humanizeValue(parts[0]);
    const value = explainValue(parts[1]);
    return `**Action:**\nSet ${variable} to ${value}`;
  }
  return 'This is an assignment statement.';
}

function explainWhenChoose(logic) {
  const result = [];
  
  // Handle choose/when/otherwise pattern
  if (logic.toLowerCase().includes('choose')) {
    result.push('**Decision Logic:**');
    result.push('Check the following conditions in order:');
    result.push('');
    
    // Extract when clauses
    const whenPattern = /when\s+(.+?)\s+then\s+(.+?)(?=\s+when\s+|\s+otherwise\s+|$)/gi;
    let match;
    let whenIndex = 1;
    
    while ((match = whenPattern.exec(logic)) !== null) {
      result.push(`**Case ${whenIndex}:**`);
      result.push(`When: ${explainCondition(match[1])}`);
      result.push(`Then: ${explainAction(match[2])}`);
      result.push('');
      whenIndex++;
    }
    
    // Extract otherwise clause
    const otherwiseMatch = logic.match(/otherwise\s+(.+?)$/i);
    if (otherwiseMatch) {
      result.push('**Default Case:**');
      result.push(`If none of the above conditions are true: ${explainAction(otherwiseMatch[1])}`);
    }
    
    return result.join('\n');
  }
  
  // Handle simple when statement
  const whenMatch = logic.match(/when\s+(.+?)\s+then\s+(.+?)(?:\s+otherwise\s+(.+))?$/i);
  if (whenMatch) {
    result.push('**When:**');
    result.push(explainCondition(whenMatch[1]));
    result.push('');
    result.push('**Then:**');
    result.push(explainAction(whenMatch[2]));
    
    if (whenMatch[3]) {
      result.push('');
      result.push('**Otherwise:**');
      result.push(explainAction(whenMatch[3]));
    }
    
    return result.join('\n');
  }
  
  return 'Could not parse this when/choose logic.';
}

function humanizeValue(value) {
  value = value.trim();
  
  // Remove quotes from strings
  if ((value.startsWith("'") && value.endsWith("'")) || 
      (value.startsWith('"') && value.endsWith('"'))) {
    return `"${value.slice(1, -1)}"`;
  }
  
  // Convert camelCase and snake_case to readable text
  const readable = value
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/\$/g, '')
    .toLowerCase()
    .trim();
  
  return `**${readable}**`;
}

// Example usage and test cases
export const exampleLogics = [
  {
    title: 'Simple Condition',
    logic: 'if submitter>0 then subscriber count=2',
    description: 'Basic if-then statement'
  },
  {
    title: 'Multiple If-Else',
    logic: "if age<18 then category='minor' else if age<65 then category='adult' else category='senior'",
    description: 'Multiple if-else chain'
  },
  {
    title: 'String Contains',
    logic: "if contains(email, '@company.com') then is_internal=true else is_internal=false",
    description: 'Using contains function'
  },
  {
    title: 'Date & Time',
    logic: "if year-from-dateTime(current-date()) > 2024 then status='future' else status='past'",
    description: 'Date and time functions'
  },
  {
    title: 'Multi-line Script',
    logic: `var1 = concat('User: ', user_name)
if exists(user_id) then log_access=true
if count(orders) > 5 then vip_status=true`,
    description: 'Multiple sequential statements'
  },
  {
    title: 'Complex Nested Logic',
    logic: "if starts-with(user_id, 'ADMIN') and contains(permissions, 'write') then access_level=concat('full_', string(timestamp)) else access_level='read_only'",
    description: 'Nested functions with logic'
  },
  {
    title: 'Null Checks',
    logic: "if is-null(middle_name) then full_name=concat(first_name, ' ', last_name) else full_name=concat(first_name, ' ', middle_name, ' ', last_name)",
    description: 'Handling null values'
  },
  {
    title: 'Text Processing',
    logic: "if ends-with(filename, '.pdf') and string-length(normalize-space(content))>0 then process_document=true",
    description: 'Advanced text operations'
  }
];
