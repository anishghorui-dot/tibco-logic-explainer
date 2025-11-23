# TIBCO Functions Support

This document lists all the TIBCO functions and logic patterns supported by the TIBCO Logic Explainer.

## Conditional Logic Patterns

### 1. Simple If-Then
```
if submitter>0 then subscriber count=2
```
**Explanation:**
- When: **submitter** is greater than 0
- Then: Set **subscriber count** to 2

### 2. If-Then-Else
```
if age<18 then category='minor' else category='adult'
```
**Explanation:**
- When: **age** is less than 18
- Then: Set **category** to "minor"
- Otherwise: Set **category** to "adult"

### 3. Multiple If-Else-If Chain
```
if age<18 then category='minor' else if age<65 then category='adult' else category='senior'
```
**Explanation:**
- When: **age** is less than 18
- Then: Set **category** to "minor"
- Otherwise, when: **age** is less than 65
- Then: Set **category** to "adult"
- Otherwise: Set **category** to "senior"

### 4. When/Choose Pattern
```
choose when amount<100 then shipping=5 when amount<500 then shipping=10 otherwise shipping=0
```
**Explanation:**
- Decision Logic: Check conditions in order
- Case 1: When amount<100, shipping=5
- Case 2: When amount<500, shipping=10
- Default: shipping=0

## String Functions

### contains(string, substring)
Checks if a string contains a substring.
```
if contains(email, '@company.com') then is_internal=true
```
**Explanation:** When **email** contains "@company.com", set **is internal** to true

### starts-with(string, prefix)
Checks if a string starts with a prefix.
```
if starts-with(user_id, 'ADMIN') then is_admin=true
```
**Explanation:** When **user id** starts with "ADMIN", set **is admin** to true

### ends-with(string, suffix)
Checks if a string ends with a suffix.
```
if ends-with(filename, '.pdf') then file_type='document'
```
**Explanation:** When **filename** ends with ".pdf", set **file type** to "document"

### string-length(string)
Returns the length of a string.
```
if string-length(password)>=8 then valid=true
```
**Explanation:** When the length of **password** is greater than or equal to 8, set **valid** to true

### substring(string, start, length)
Extracts a portion of a string.
```
code=substring(product_id, 0, 3)
```
**Explanation:** Set **code** to extract 3 characters from **product id** starting at position 0

### concat(string1, string2, ...)
Combines multiple strings.
```
full_name=concat(first_name, ' ', last_name)
```
**Explanation:** Set **full name** to combine **first name**, " ", **last name**

### upper-case(string)
Converts a string to uppercase.
```
country_code=upper-case(country)
```
**Explanation:** Set **country code** to **country** converted to uppercase

### lower-case(string)
Converts a string to lowercase.
```
username=lower-case(email)
```
**Explanation:** Set **username** to **email** converted to lowercase

### normalize-space(string)
Removes leading/trailing whitespace and normalizes internal spaces.
```
if string-length(normalize-space(content))>0 then has_content=true
```
**Explanation:** When the length of **content** with normalized whitespace is greater than 0, set **has content** to true

### translate(string, from, to)
Replaces characters in a string.
```
clean_id=translate(user_id, ' -', '__')
```
**Explanation:** Set **clean id** to **user id** with characters " -" replaced by "__"

## Type Conversion Functions

### number(value)
Converts a value to a number.
```
if number(age_string)>=18 then adult=true
```
**Explanation:** When **age string** converted to a number is greater than or equal to 18, set **adult** to true

### string(value)
Converts a value to a string.
```
user_code=concat('USER_', string(user_id))
```
**Explanation:** Set **user code** to combine "USER_", **user id** converted to text

## Null/Existence Checking

### is-null(value)
Checks if a value is null or empty.
```
if is-null(middle_name) then full_name=concat(first_name, ' ', last_name)
```
**Explanation:** When **middle name** is empty or null, set **full name** to combine **first name**, " ", **last name**

### exists(value)
Checks if a value exists.
```
if exists(optional_field) then process=true
```
**Explanation:** When **optional field** exists, set **process** to true

## Logical Functions

### not(condition)
Negates a condition.
```
if not(is_valid) then show_error=true
```
**Explanation:** When NOT (**is valid**), set **show error** to true

## Comparison Operators

All standard comparison operators are supported:
- `>` - greater than
- `<` - less than
- `>=` - greater than or equal to
- `<=` - less than or equal to
- `=` or `==` - equals
- `!=` or `<>` - not equals

## Logical Operators

### AND
```
if amount>=1000 and status='active' then discount=10
```
**Explanation:**
- When: All of these conditions are true:
  - **amount** is greater than or equal to 1000
  - **status** equals "active"
- Then: Set **discount** to 10

### OR
```
if priority='high' or urgent=true then notify=true
```
**Explanation:**
- When: Any of these conditions are true:
  - **priority** equals "high"
  - **urgent** equals true
- Then: Set **notify** to true

## Complex Nested Examples

### Example 1: Nested Functions with Conditions
```
if starts-with(user_id, 'ADMIN') and contains(permissions, 'write') then access_level=concat('full_', string(timestamp))
```
**Explanation:**
- When: All of these conditions are true:
  - **user id** starts with "ADMIN"
  - **permissions** contains "write"
- Then: Set **access level** to combine "full_", **timestamp** converted to text

### Example 2: Multiple String Operations
```
if string-length(password)>=8 and contains(password, upper-case('A')) then strength='strong'
```
**Explanation:**
- When: All of these conditions are true:
  - the length of **password** is greater than or equal to 8
  - **password** contains "A" converted to uppercase
- Then: Set **strength** to "strong"

### Example 3: Complex Assignment with Null Check
```
if is-null(middle_name) then full_name=concat(first_name, ' ', last_name) else full_name=concat(first_name, ' ', middle_name, ' ', last_name)
```
**Explanation:**
- When: **middle name** is empty or null
- Then: Set **full name** to combine **first name**, " ", **last name**
- Otherwise: Set **full name** to combine **first name**, " ", **middle name**, " ", **last name**

## Tips for Writing Logic

1. **Use clear variable names**: Instead of `x` or `y`, use descriptive names like `user_age` or `order_total`
2. **Chain conditions properly**: Use `and` / `or` for multiple conditions
3. **Nest functions**: You can use functions within conditions and assignments
4. **Use quotes for strings**: String values should be in single or double quotes
5. **Multiple else-if**: Chain multiple conditions with `else if` for complex decision trees

## Limitations

- The parser expects valid TIBCO syntax
- Complex XPath expressions may need simplification
- Custom/proprietary TIBCO functions may not be recognized
- Very deeply nested logic may be simplified in the explanation

## Need More Functions?

If you need support for additional TIBCO functions, the parser can be extended in `src/logicParser.js`. The `explainTibcoFunction()` function is where new function patterns are added.
