// TS Code Editor - Constants & Configuration

export const SUPPORTED_LANGUAGES = [
  { id: 'javascript', name: 'JavaScript', ext: '.js', icon: '⚡' },
  { id: 'typescript', name: 'TypeScript', ext: '.ts', icon: '🟦' },
  { id: 'python', name: 'Python', ext: '.py', icon: '🐍' },
  { id: 'cpp', name: 'C++', ext: '.cpp', icon: '⚙️' },
  { id: 'java', name: 'Java', ext: '.java', icon: '☕' },
  { id: 'go', name: 'Go', ext: '.go', icon: '🐹' },
  { id: 'rust', name: 'Rust', ext: '.rs', icon: '🦀' },
  { id: 'html', name: 'HTML5', ext: '.html', icon: '🌐' },
  { id: 'css', name: 'CSS3', ext: '.css', icon: '🎨' },
  { id: 'json', name: 'JSON', ext: '.json', icon: '📋' },
  { id: 'sql', name: 'SQL', ext: '.sql', icon: '🛢️' },
  { id: 'php', name: 'PHP', ext: '.php', icon: '🐘' },
  { id: 'ruby', name: 'Ruby', ext: '.rb', icon: '💎' },
  { id: 'csharp', name: 'C#', ext: '.cs', icon: '🟣' },
  { id: 'markdown', name: 'Markdown', ext: '.md', icon: '📝' },
  { id: 'yaml', name: 'YAML', ext: '.yaml', icon: '⚙️' },
  { id: 'shell', name: 'Shell / Bash', ext: '.sh', icon: '💻' }
];

export const INITIAL_FILES = [
  {
    id: '1',
    name: 'main.py',
    language: 'python',
    content: `# TS Code Editor - Python Algorithmic Demo
import math
import time

def fibonacci_memo(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fibonacci_memo(n - 1, memo) + fibonacci_memo(n - 2, memo)
    return memo[n]

def analyze_performance():
    print("🚀 Running TS Code Editor Optimizer Demo...")
    start_time = time.time()
    
    n_terms = 50
    result = fibonacci_memo(n_terms)
    
    elapsed = (time.time() - start_time) * 1000
    print(f"✅ Fibonacci({n_terms}) = {result:,}")
    print(f"⏱️ Computation completed in {elapsed:.3f} ms")

if __name__ == "__main__":
    analyze_performance()
`,
    modified: false
  },
  {
    id: '2',
    name: 'index.html',
    language: 'html',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TS Code Editor Interactive Preview</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
      color: #f8fafc;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    .card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 2.5rem;
      border-radius: 16px;
      text-align: center;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
      max-width: 400px;
    }
    h1 {
      margin-top: 0;
      background: linear-gradient(90deg, #38bdf8, #818cf8, #c084fc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    button {
      background: linear-gradient(90deg, #0284c7, #6366f1);
      color: white;
      border: none;
      padding: 12px 24px;
      font-weight: 600;
      border-radius: 8px;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(99, 102, 241, 0.4);
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>🚀 TS Code Editor</h1>
    <p>Live interactive web preview engine for modern web apps.</p>
    <button onclick="triggerMagic()">Click for Magic ✨</button>
    <p id="output" style="margin-top: 15px; font-weight: bold; color: #38bdf8;"></p>
  </div>
  <script>
    function triggerMagic() {
      const output = document.getElementById('output');
      output.innerText = "✨ AI Copilot connected! Code running at 60 FPS.";
    }
  </script>
</body>
</html>
`,
    modified: false
  },
  {
    id: '3',
    name: 'app.js',
    language: 'javascript',
    content: `// Modern Async Data Processor in ES6+
class AIProcessor {
  constructor(name) {
    this.name = name;
    this.logs = [];
  }

  async processTasks(tasks) {
    console.log(\`[🤖 \${this.name}] Starting execution queue...\`);
    for (const task of tasks) {
      await this.delay(300);
      console.log(\`  ➜ Completed: \${task.title} (\${task.status})\`);
    }
    console.log(\`✅ All \${tasks.length} tasks processed successfully!\`);
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

const processor = new AIProcessor("TS Code Engine");
processor.processTasks([
  { title: "Syntax Parsing & AST Construction", status: "OK" },
  { title: "Multi-Language Intellisense Indexing", status: "OK" },
  { title: "AI Inline Ghost Completion Readiness", status: "ACTIVE" }
]);
`,
    modified: false
  },
  {
    id: '4',
    name: 'solution.cpp',
    language: 'cpp',
    content: `// C++ High-Performance Algorithm Example
#include <iostream>
#include <vector>
#include <algorithm>

class Solution {
public:
    int maxSubArray(std::vector<int>& nums) {
        int maxSum = nums[0];
        int currentSum = nums[0];
        
        for (size_t i = 1; i < nums.size(); ++i) {
            currentSum = std::max(nums[i], currentSum + nums[i]);
            maxSum = std::max(maxSum, currentSum);
        }
        return maxSum;
    }
};

int main() {
    Solution solver;
    std::vector<int> nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    int result = solver.maxSubArray(nums);
    
    std::cout << "🔥 Maximum Subarray Sum (Kadane's Algorithm): " << result << std::endl;
    return 0;
}
`,
    modified: false
  },
  {
    id: '5',
    name: 'README.md',
    language: 'markdown',
    content: `# TS Code Editor 🚀

Welcome to your next-generation **AI-powered Code Editor**!

## Features Installed
- ⚡ **Multi-Language Engine**: JS/TS, Python, C++, Java, Go, Rust, HTML, CSS, SQL, PHP & more.
- 🤖 **Built-in AI Assistant**: Code generation, refactoring, bug fixes & chat.
- 🔌 **Extension Ecosystem**: Prettier, Linters, Custom Themes, Vim Mode & Snippets.
- 🖥️ **Live Web & Console Preview**: Dual mode for instant web page rendering & code execution logs.

Enjoy coding with super-powers!
`,
    modified: false
  }
];

export const EXTENSIONS_CATALOG = [
  {
    id: 'ext-ai-copilot',
    name: 'AI Copilot Pro',
    category: 'AI & Machine Learning',
    author: 'TS Code Team',
    version: '2.4.0',
    downloads: '1.2M',
    rating: 4.9,
    enabled: true,
    description: 'Provides inline ghost autocomplete, code refactoring, instant bug fixes, and unit test generation.',
    icon: 'Bot'
  },
  {
    id: 'ext-prettier',
    name: 'Prettier Code Formatter',
    category: 'Formatters',
    author: 'Prettier Core Team',
    version: '3.1.0',
    downloads: '8.5M',
    rating: 4.8,
    enabled: true,
    description: 'Opinionated code formatter supporting JS, TS, HTML, CSS, Python, JSON, and Markdown.',
    icon: 'Wand2'
  },
  {
    id: 'ext-themes',
    name: 'Cyberpunk & Modern Theme Pack',
    category: 'Themes',
    author: 'DesignCraft',
    version: '1.8.2',
    downloads: '420K',
    rating: 4.9,
    enabled: true,
    description: 'Collection of stunning dark glass, Synthwave, Dracula, Monokai, and One Dark Pro themes.',
    icon: 'Palette'
  },
  {
    id: 'ext-linter',
    name: 'ESLint & Real-Time Diagnostics',
    category: 'Linters',
    author: 'JS Foundation',
    version: '8.50.0',
    downloads: '6.1M',
    rating: 4.7,
    enabled: true,
    description: 'Highlights syntax mistakes, unused variables, and potential runtime errors live as you type.',
    icon: 'ShieldCheck'
  },
  {
    id: 'ext-vim',
    name: 'Vim Keybindings Emulator',
    category: 'Keymaps',
    author: 'Vim Enthusiasts',
    version: '1.14.0',
    downloads: '980K',
    rating: 4.6,
    enabled: false,
    description: 'Vim modal editing keybindings for ultra-fast keyboard navigation.',
    icon: 'Keyboard'
  },
  {
    id: 'ext-snippets',
    name: 'Universal Code Snippets Pro',
    category: 'Snippets',
    author: 'TS Community',
    version: '2.0.1',
    downloads: '1.5M',
    rating: 4.8,
    enabled: true,
    description: '100+ production-ready snippets for React, Next.js, Python Data Science, C++ DSA, and SQL.',
    icon: 'FileCode2'
  },
  {
    id: 'ext-git-lens',
    name: 'Git History & Diff Tracker',
    category: 'Version Control',
    author: 'GitTools',
    version: '13.2.0',
    downloads: '4.3M',
    rating: 4.9,
    enabled: true,
    description: 'Visual blame annotations, line history, commit message generator, and side-by-side diff editor.',
    icon: 'GitBranch'
  },
  {
    id: 'ext-live-server',
    name: 'Live Web Server Preview',
    category: 'Tooling',
    author: 'WebTools Inc',
    version: '5.7.0',
    downloads: '7.2M',
    rating: 4.8,
    enabled: true,
    description: 'Hot-reloading live iframe preview for HTML/CSS/JS files and Markdown renderer.',
    icon: 'Globe'
  }
];

export const IDE_THEMES = [
  { id: 'vs-dark', name: 'VS Code Dark+' },
  { id: 'dracula', name: 'Dracula Dark' },
  { id: 'synthwave', name: 'Synthwave 84 Cyber' },
  { id: 'onedark', name: 'One Dark Pro' },
  { id: 'monokai', name: 'Monokai Pro' },
  { id: 'github-dark', name: 'GitHub Dark' },
  { id: 'light', name: 'GitHub Light' }
];

export const CODE_SNIPPETS = [
  {
    title: 'React Functional Component (JSX)',
    language: 'javascript',
    code: `import React, { useState, useEffect } from 'react';

export const MyComponent = ({ title = "TS Component" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component mounted with count:", count);
  }, [count]);

  return (
    <div className="p-4 bg-slate-800 rounded-lg shadow-lg border border-slate-700">
      <h2 className="text-xl font-bold text-cyan-400">{title}</h2>
      <p className="mt-2 text-slate-300">Counter: {count}</p>
      <button 
        onClick={() => setCount(prev => prev + 1)}
        className="mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-md transition-all"
      >
        Increment
      </button>
    </div>
  );
};`
  },
  {
    title: 'Python REST API (FastAPI)',
    language: 'python',
    code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="TS Code Microservice")

class Item(BaseModel):
    id: int
    name: str
    price: float
    is_offer: Optional[bool] = None

db: List[Item] = []

@app.get("/")
def read_root():
    return {"status": "online", "message": "Welcome to TS Code API Engine"}

@app.post("/items/", response_model=Item)
def create_item(item: Item):
    db.append(item)
    return item

@app.get("/items/", response_model=List[Item])
def get_items():
    return db`
  },
  {
    title: 'C++ Binary Search Tree (Algorithms)',
    language: 'cpp',
    code: `#include <iostream>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class BinarySearchTree {
public:
    TreeNode* insert(TreeNode* root, int val) {
        if (!root) return new TreeNode(val);
        if (val < root->val) root->left = insert(root->left, val);
        else root->right = insert(root->right, val);
        return root;
    }

    void inorder(TreeNode* root) {
        if (!root) return;
        inorder(root->left);
        std::cout << root->val << " ";
        inorder(root->right);
    }
};`
  },
  {
    title: 'SQL Complex Query with CTE & Joins',
    language: 'sql',
    code: `WITH HighValueCustomers AS (
    SELECT 
        customer_id, 
        SUM(total_amount) AS lifetime_spend
    FROM orders
    WHERE order_date >= DATEADD(year, -1, GETDATE())
    GROUP BY customer_id
    HAVING SUM(total_amount) > 1000
)
SELECT 
    c.first_name, 
    c.last_name, 
    c.email, 
    hvc.lifetime_spend,
    COUNT(o.order_id) AS total_orders
FROM HighValueCustomers hvc
JOIN customers c ON hvc.customer_id = c.customer_id
LEFT JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.first_name, c.last_name, c.email, hvc.lifetime_spend
ORDER BY hvc.lifetime_spend DESC;`
  }
];
