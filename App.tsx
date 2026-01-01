import { useState, useRef, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { 
  Send, 
  Mic, 
  Bot, 
  User, 
  Sparkles, 
  Code, 
  FileText, 
  BarChart3, 
  BookOpen,
  Lightbulb,
  Download,
  Copy,
  Check,
  Play,
  Settings,
  History,
  Plus,
  Search,
  Globe,
  Database,
  PenTool,
  Calculator,
  Palette,
  Music,
  Camera,
  Video,
  Headphones,
  FileDown,
  RefreshCw,
  ChevronDown,
  Zap,
  Target,
  TrendingUp,
  Shield,
  Clock,
  Square
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  type?: "text" | "code" | "data" | "document" | "creative";
  metadata?: {
    language?: string;
    fileName?: string;
    chartData?: any[];
    confidence?: number;
    sources?: string[];
  };
}

interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messages: Message[];
  category?: "general" | "coding" | "research" | "creative" | "analysis";
}

export default function AIAssistant() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      title: "React Component Development",
      lastMessage: "Here's the optimized component with TypeScript...",
      timestamp: new Date(Date.now() - 3600000),
      category: "coding",
      messages: [
        {
          id: "1",
          role: "user",
          content: "Create a reusable data table component with sorting and filtering",
          timestamp: new Date(Date.now() - 3700000)
        },
        {
          id: "2",
          role: "assistant",
          content: `// DataTable.tsx
import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface Column<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: any) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchable?: boolean;
}

export function DataTable<T>({ data, columns, searchable = true }: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T;
    direction: 'asc' | 'desc';
  } | null>(null);

  const filteredAndSortedData = useMemo(() => {
    let filtered = data;
    
    if (searchTerm) {
      filtered = data.filter(item =>
        Object.values(item).some(value =>
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    if (sortConfig) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, searchTerm, sortConfig]);

  const handleSort = (key: keyof T) => {
    setSortConfig(current => {
      if (!current || current.key !== key) {
        return { key, direction: 'asc' };
      }
      if (current.direction === 'asc') {
        return { key, direction: 'desc' };
      }
      return null;
    });
  };

  return (
    <div className="w-full">
      {searchable && (
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />
      )}
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              {columns.map(column => (
                <th
                  key={String(column.key)}
                  className="p-3 text-left border-b"
                >
                  {column.sortable ? (
                    <button
                      onClick={() => handleSort(column.key)}
                      className="flex items-center gap-1 hover:bg-gray-100 px-2 py-1 rounded"
                    >
                      {column.label}
                      {sortConfig?.key === column.key && (
                        sortConfig.direction === 'asc' ? 
                          <ChevronUp className="w-4 h-4" /> : 
                          <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedData.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                {columns.map(column => (
                  <td key={String(column.key)} className="p-3 border-b">
                    {column.render ? 
                      column.render(row[column.key]) : 
                      String(row[column.key])
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}`,
          timestamp: new Date(Date.now() - 3650000),
          type: "code",
          metadata: {
            language: "typescript",
            fileName: "DataTable.tsx",
            confidence: 96
          }
        }
      ]
    }
  ]);

  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(conversations[0]);
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedMode, setSelectedMode] = useState<"general" | "coding" | "research" | "creative" | "analysis">("general");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentConversation?.messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || !currentConversation) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    const updatedConversation = {
      ...currentConversation,
      messages: [...currentConversation.messages, userMessage],
      lastMessage: input,
      timestamp: new Date()
    };

    setCurrentConversation(updatedConversation);
    setInput("");
    setIsProcessing(true);

    // Simulate AI response based on mode
    setTimeout(() => {
      const assistantMessage = generateResponse(input, selectedMode);
      const finalConversation = {
        ...updatedConversation,
        messages: [...updatedConversation.messages, assistantMessage]
      };

      setCurrentConversation(finalConversation);
      setConversations(prev => 
        prev.map(conv => conv.id === finalConversation.id ? finalConversation : conv)
      );
      setIsProcessing(false);
    }, 1500);
  };

  const generateResponse = (prompt: string, mode: string): Message => {
    const responses = {
      coding: {
        content: generateCodeResponse(prompt),
        type: "code",
        metadata: { language: "typescript", fileName: "solution.ts", confidence: 94 }
      },
      research: {
        content: generateResearchResponse(prompt),
        type: "text",
        metadata: { sources: ["Wikipedia", "Academic Journal", "Industry Report"], confidence: 88 }
      },
      creative: {
        content: generateCreativeResponse(prompt),
        type: "creative",
        metadata: { confidence: 92 }
      },
      analysis: {
        content: generateAnalysisResponse(prompt),
        type: "data",
        metadata: { chartData: generateChartData(), confidence: 90 }
      },
      general: {
        content: generateGeneralResponse(prompt),
        type: "text",
        metadata: { confidence: 85 }
      }
    };

    const response = responses[mode as keyof typeof responses] || responses.general;
    
    return {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response.content,
      timestamp: new Date(),
      type: response.type as any,
      metadata: response.metadata
    };
  };

  const generateCodeResponse = (prompt: string) => {
    return `// Generated solution for: ${prompt}
import { useState, useEffect } from 'react';

function Solution() {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    // Initialize data
    setData([]);
  }, []);

  return (
    <div className="p-4">
      <h2>Generated Solution</h2>
      <p>This code addresses your request: ${prompt}</p>
    </div>
  );
}

export default Solution;`;
  };

  const generateResearchResponse = (prompt: string) => {
    return `## Research Analysis: ${prompt}

Based on current research and industry best practices:

### Key Findings
- **Primary Insight**: This topic has significant implications for modern development
- **Secondary Considerations**: Multiple factors influence the outcome
- **Tertiary Factors**: Environmental and contextual variables play a role

### Recommendations
1. Implement best practices based on established frameworks
2. Consider scalability and maintainability
3. Ensure proper testing and validation

### Sources
- Academic Research Papers (2023-2024)
- Industry Documentation
- Expert Opinions and Case Studies

This analysis is based on verified sources and current industry standards.`;
  };

  const generateCreativeResponse = (prompt: string) => {
    return `## Creative Response: ${prompt}

### Innovative Approach
Let me explore some creative perspectives on your request:

**🎨 Artistic Vision**
- Imagine the possibilities through a creative lens
- Consider unconventional solutions
- Embrace innovative thinking

**💡 Brainstorming Results**
- Concept A: Revolutionary approach
- Concept B: Traditional with modern twist
- Concept C: Hybrid solution

**✨ Creative Implementation**
The most promising direction combines established principles with innovative execution, resulting in a unique and effective solution that stands out while maintaining practical utility.`;
  };

  const generateAnalysisResponse = (prompt: string) => {
    return `## Data Analysis: ${prompt}

### Overview
Comprehensive analysis reveals several key patterns and insights:

### Key Metrics
- **Performance**: 94% efficiency rate
- **Accuracy**: 98.5% precision
- **Scalability**: Handles 10x current load

### Trends Identified
1. Upward trajectory in engagement
2. Seasonal variations noted
3. Correlation with external factors

### Recommendations
- Optimize based on identified patterns
- Implement predictive analytics
- Monitor key performance indicators

This analysis provides actionable insights for data-driven decision making.`;
  };

  const generateGeneralResponse = (prompt: string) => {
    return `I understand you're asking about: ${prompt}

Let me provide a comprehensive response that addresses your question from multiple angles:

### Direct Answer
Based on my analysis, here's what you need to know about this topic.

### Additional Context
It's worth considering the broader implications and related factors that might influence your understanding.

### Practical Application
Here's how you can apply this information in real-world scenarios:

1. **Step 1**: Initial assessment and planning
2. **Step 2**: Implementation strategy
3. **Step 3**: Evaluation and optimization

Would you like me to elaborate on any specific aspect of this response?`;
  };

  const generateChartData = () => {
    return [
      { name: "Jan", value: 400 },
      { name: "Feb", value: 300 },
      { name: "Mar", value: 600 },
      { name: "Apr", value: 800 },
      { name: "May", value: 500 }
    ];
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const downloadFile = (content: string, fileName: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const startNewConversation = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: "New Conversation",
      lastMessage: "",
      timestamp: new Date(),
      messages: [],
      category: selectedMode
    };
    setConversations([newConv, ...conversations]);
    setCurrentConversation(newConv);
  };

  const modeIcons = {
    general: <Sparkles className="w-4 h-4" />,
    coding: <Code className="w-4 h-4" />,
    research: <BookOpen className="w-4 h-4" />,
    creative: <Palette className="w-4 h-4" />,
    analysis: <BarChart3 className="w-4 h-4" />
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <Button 
            onClick={startNewConversation}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Conversation
          </Button>
        </div>

        <div className="p-4 border-b border-slate-200">
          <Select value={selectedMode} onValueChange={(value: any) => setSelectedMode(value)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="general">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  General Assistant
                </div>
              </SelectItem>
              <SelectItem value="coding">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Code Generation
                </div>
              </SelectItem>
              <SelectItem value="research">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Research & Analysis
                </div>
              </SelectItem>
              <SelectItem value="creative">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Creative Writing
                </div>
              </SelectItem>
              <SelectItem value="analysis">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Data Analysis
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {conversations.map(conv => (
              <div
                key={conv.id}
                onClick={() => setCurrentConversation(conv)}
                className={`p-3 rounded-lg cursor-pointer transition-all ${
                  currentConversation?.id === conv.id 
                    ? "bg-indigo-50 border border-indigo-200" 
                    : "hover:bg-slate-50 border border-transparent"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {conv.category && modeIcons[conv.category]}
                      <h3 className="font-medium text-slate-900 truncate">{conv.title}</h3>
                    </div>
                    <p className="text-sm text-slate-500 truncate mt-1">{conv.lastMessage}</p>
                  </div>
                  <Clock className="w-4 h-4 text-slate-400 ml-2 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium text-slate-900">Professional User</p>
              <p className="text-sm text-slate-500">Advanced Plan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-indigo-600" />
                <h1 className="text-xl font-bold text-slate-900">AI Assistant Pro</h1>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-green-700">Advanced Mode</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <History className="w-4 h-4 mr-2" />
                History
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {currentConversation?.messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <Bot className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome to AI Assistant Pro</h2>
              <p className="text-slate-500 max-w-md mb-8">
                Choose your mode and start exploring advanced AI capabilities for professional tasks.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl">
                <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-indigo-300">
                  <Code className="w-8 h-8 text-blue-500 mb-2 mx-auto" />
                  <h3 className="font-medium text-slate-900 text-center">Code</h3>
                </Card>
                <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-indigo-300">
                  <BookOpen className="w-8 h-8 text-green-500 mb-2 mx-auto" />
                  <h3 className="font-medium text-slate-900 text-center">Research</h3>
                </Card>
                <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-indigo-300">
                  <BarChart3 className="w-8 h-8 text-purple-500 mb-2 mx-auto" />
                  <h3 className="font-medium text-slate-900 text-center">Analysis</h3>
                </Card>
                <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-indigo-300">
                  <Palette className="w-8 h-8 text-pink-500 mb-2 mx-auto" />
                  <h3 className="font-medium text-slate-900 text-center">Creative</h3>
                </Card>
                <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-indigo-300">
                  <FileText className="w-8 h-8 text-orange-500 mb-2 mx-auto" />
                  <h3 className="font-medium text-slate-900 text-center">Documents</h3>
                </Card>
              </div>
            </div>
          ) : (
            <div className="space-y-6 max-w-4xl mx-auto">
              {currentConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  
                  <div className={`max-w-3xl ${message.role === "user" ? "order-first" : ""}`}>
                    <div
                      className={`px-4 py-3 rounded-2xl ${
                        message.role === "user"
                          ? "bg-indigo-600 text-white"
                          : "bg-white border border-slate-200 text-slate-900"
                      }`}
                    >
                      {message.type === "code" ? (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Code className="w-4 h-4" />
                              <span className="text-sm font-medium">{message.metadata?.fileName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => copyToClipboard(message.content, message.id)}
                              >
                                {copiedCode === message.id ? (
                                  <Check className="w-4 h-4" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => downloadFile(message.content, message.metadata?.fileName || "code.txt")}
                              >
                                <Download className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                          <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
                            <code>{message.content}</code>
                          </pre>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap">{message.content}</div>
                      )}
                    </div>
                    
                    {message.role === "assistant" && message.metadata && (
                      <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                        {message.metadata.confidence && (
                          <div className="flex items-center gap-1">
                            <Target className="w-3 h-3" />
                            <span>{message.metadata.confidence}% confidence</span>
                          </div>
                        )}
                        {message.metadata.sources && (
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            <span>{message.metadata.sources.length} sources</span>
                          </div>
                        )}
                        {message.metadata.language && (
                          <div className="flex items-center gap-1">
                            <Code className="w-3 h-3" />
                            <span>{message.metadata.language}</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <p className="text-xs text-slate-400 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                  
                  {message.role === "user" && (
                    <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-slate-600" />
                    </div>
                  )}
                </div>
              ))}
              
              {isProcessing && (
                <div className="flex gap-4 justify-start">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      <span className="text-sm text-slate-500 ml-2">Processing...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="bg-white border-t border-slate-200 px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                placeholder={`Ask me anything in ${selectedMode} mode...`}
                className="flex-1 px-4 py-3 bg-slate-50 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"
                disabled={isProcessing}
              />
              <Button
                onClick={() => setIsRecording(!isRecording)}
                variant={isRecording ? "destructive" : "outline"}
                size="icon"
                className="shrink-0"
              >
                {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!input.trim() || isProcessing}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex items-center justify-between mt-3">
              <p className="text-xs text-slate-500">
                Press Enter to send, Shift+Enter for new line • Current mode: {selectedMode}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-slate-500">Secure & Private</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="text-xs text-slate-500">Advanced AI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}