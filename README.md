# TIBCO Logic Explainer

A web application that translates technical TIBCO business logic into plain English that non-developers can understand.

## Features

- **Simple Interface**: Clean, intuitive UI for entering TIBCO logic expressions
- **Real-time Translation**: Instantly converts technical logic into readable explanations
- **Example Library**: Pre-loaded examples to help you get started
- **Keyboard Shortcuts**: Press Ctrl+Enter (Cmd+Enter on Mac) to explain logic

## Supported Logic Patterns

### Conditional Statements
- **Simple If-Then**: `if submitter>0 then subscriber count=2`
- **If-Then-Else**: `if age<18 then category='minor' else category='adult'`

### Operators
- **Comparison**: `>`, `<`, `>=`, `<=`, `=`, `==`, `!=`, `<>`
- **Logical AND**: `if amount>=1000 and status='active' then discount=10`
- **Logical OR**: `if priority='high' or urgent=true then notify=true`

### Actions
- **Single Assignment**: `discount=10`
- **Multiple Actions**: `interest_rate=5.5, bonus=100`

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

The project is already set up! Just start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Usage Examples

### Example 1: Simple Condition
**Input:**
```
if submitter>0 then subscriber count=2
```

**Output:**
```
When: submitter is greater than 0
Then: Set subscriber count to 2
```

### Example 2: Multiple Conditions with AND
**Input:**
```
if amount>=1000 and status='active' then discount=10
```

**Output:**
```
When: All of these conditions are true:
  • amount is greater than or equal to 1000
  • status equals "active"
Then: Set discount to 10
```

### Example 3: If-Else Statement
**Input:**
```
if age<18 then category='minor' else category='adult'
```

**Output:**
```
When: age is less than 18
Then: Set category to "minor"
Otherwise: Set category to "adult"
```

## Deployment to GitHub Pages

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Steps to Publish:

1.  **Create a new repository** on GitHub.
2.  **Push your code** to the new repository:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    git branch -M main
    git push -u origin main
    ```
3.  **Enable GitHub Pages**:
    *   Go to your repository **Settings**.
    *   Click on **Pages** in the left sidebar.
    *   Under **Build and deployment**, select **GitHub Actions** as the source.
4.  **Wait for the Action**:
    *   Click on the **Actions** tab to see the deployment workflow running.
    *   Once green, your site will be live at the URL provided in the workflow details!

## Technology Stack

- **React**: UI framework
- **Vite**: Build tool and dev server
- **JavaScript**: Logic parser and application logic
- **CSS**: Styling and responsive design

## How It Works

The application uses a custom parser (`src/logicParser.js`) that:

1. **Tokenizes** the input logic into components (conditions, actions, operators)
2. **Analyzes** the structure (if-then-else patterns, logical operators)
3. **Translates** each component into natural language
4. **Formats** the output with clear sections (When, Then, Otherwise)

## Contributing

Feel free to extend the parser to support additional TIBCO logic patterns:

1. Add new operator translations in `explainSimpleCondition()`
2. Add new action patterns in `explainSingleAction()`
3. Add new examples to the `exampleLogics` array

## License

MIT

## Author

Built to bridge the gap between technical TIBCO logic and business stakeholders.
