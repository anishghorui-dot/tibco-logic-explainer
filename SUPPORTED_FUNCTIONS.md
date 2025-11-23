# TIBCO Logic Explainer - Supported Functions

The TIBCO Logic Explainer now supports a comprehensive list of XPath functions used in TIBCO BusinessWorks.

## String Functions
- `contains(string, substring)`
- `starts-with(string, prefix)`
- `ends-with(string, suffix)`
- `string-length(string)`
- `substring(string, start, length)`
- `substring-before(string, marker)`
- `substring-after(string, marker)`
- `concat(string1, string2, ...)`
- `upper-case(string)`
- `lower-case(string)`
- `normalize-space(string)`
- `translate(string, from, to)`
- `replace(string, pattern, replacement)`
- `matches(string, pattern)`

## Number Functions
- `number(value)`
- `round(value)`
- `floor(value)`
- `ceiling(value)`
- `abs(value)`
- `format-number(value, pattern)`
- `sum(sequence)`

## Date & Time Functions
- `current-date()`
- `current-dateTime()`
- `current-time()`
- `format-date(date, pattern)`
- `format-dateTime(dateTime, pattern)`
- `year-from-dateTime(dateTime)`
- `month-from-dateTime(dateTime)`
- `day-from-dateTime(dateTime)`
- `hours-from-dateTime(dateTime)`
- `minutes-from-dateTime(dateTime)`
- `seconds-from-dateTime(dateTime)`
- `timezone-from-dateTime(dateTime)`

## Boolean & Logical Functions
- `boolean(value)`
- `not(condition)`
- `true()`
- `false()`
- `exists(node)`
- `empty(sequence)`
- `is-null(value)`

## Sequence & Node Functions
- `count(sequence)`
- `index-of(sequence, item)`
- `distinct-values(sequence)`
- `union(seq1, seq2)`
- `intersect(seq1, seq2)`

## Multi-line Script Support
You can now paste entire blocks of logic containing multiple statements. The parser will break them down into a step-by-step sequence.

**Example:**
```
var1 = concat('User: ', user_name)
if exists(user_id) then log_access=true
if count(orders) > 5 then vip_status=true
```

**Output:**
```
Logic Sequence:
Execute the following steps in order:

Step 1:
Action:
Set var1 to combine "User: ", user_name

Step 2:
When: user_id exists
Then: Set log_access to true

Step 3:
When: count of orders is greater than 5
Then: Set vip_status to true
```
