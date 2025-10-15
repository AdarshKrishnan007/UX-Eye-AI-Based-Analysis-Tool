import { useState } from "react";
import { AnalysisPanel } from "./AnalysisPanel";
import { IssuesDashboard } from "./IssuesDashboard";
import { ReportPanel } from "./ReportPanel";
import { Eye } from "lucide-react";

export interface AccessibilityIssue {
  id: string;
  type: "contrast" | "text" | "images" | "layout";
  severity: "low" | "medium" | "high" | "critical";
  title: string;
  description: string;
  humanExplanation: string;
  recommendation: string;
  element?: string;
  location?: string;
}

export interface AnalysisResult {
  url: string;
  timestamp: string;
  totalIssues: number;
  issuesByType: {
    contrast: number;
    text: number;
    images: number;
    layout: number;
  };
  issuesBySeverity: {
    low: number;
    medium: number;
    high: number;
    critical: number;
  };
  issues: AccessibilityIssue[];
  score: number;
}

export default function UXEyeAI() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  // 💡 Local mock data (used instead of API)
  const mockResult: AnalysisResult = {
    url: "",
    timestamp: new Date().toISOString(),
    totalIssues: 4,
    issuesByType: {
      contrast: 1,
      text: 1,
      images: 1,
      layout: 1,
    },
    issuesBySeverity: {
      low: 1,
      medium: 1,
      high: 1,
      critical: 1,
    },
    score: 80,
    issues: [
      {
        id: "1",
        type: "contrast",
        severity: "high",
        title: "Low Color Contrast",
        description:
          "Button text color #999999 against background #ffffff has insufficient contrast ratio of 2.85:1.",
        humanExplanation:
          "Your button text is too light for older users to read clearly. Try darker text.",
        recommendation:
          "Use darker text color like #333333 to meet 4.5:1 contrast ratio.",
        element: "button.submit-btn",
        location: "Header navigation",
      },
      {
        id: "2",
        type: "text",
        severity: "critical",
        title: "Missing Alt Text",
        description: "Image elements lack alternative text descriptions.",
        humanExplanation:
          "Your images don’t have alt text, so screen readers can’t describe them to blind users.",
        recommendation: "Add descriptive alt text to all product images.",
        element: "img.product-image",
        location: "Product gallery",
      },
      {
        id: "3",
        type: "layout",
        severity: "medium",
        title: "Small Touch Targets",
        description: "Buttons are smaller than 44x44 pixels.",
        humanExplanation:
          "Your menu buttons are too small for users with motor issues on touch devices.",
        recommendation: "Increase touch area size to at least 44x44 pixels.",
        element: ".mobile-menu-item",
        location: "Mobile navigation",
      },
      {
        id: "4",
        type: "images",
        severity: "low",
        title: "Decorative Images Not Marked",
        description: "Decorative images should have empty alt attributes.",
        humanExplanation:
          "Background decorations are read aloud unnecessarily by screen readers.",
        recommendation: "Add alt='' to decorative images.",
        element: "img.decoration",
        location: "Hero section",
      },
    ],
  };

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError("Please enter a valid URL");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      // Simulate analysis delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Use mock result but with user-entered URL
      const result = { ...mockResult, url };
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewAnalysis = () => {
    setAnalysisResult(null);
    setUrl("");
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-blue-600 rounded-xl">
              <Eye className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">
              UX Eye AI
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Intelligent Accessibility Assistant that translates technical issues
            into simple, human-readable explanations for better user experience.
          </p>
        </div>

        {!analysisResult ? (
          <AnalysisPanel
            url={url}
            setUrl={setUrl}
            isAnalyzing={isAnalyzing}
            onAnalyze={handleAnalyze}
            error={error}
          />
        ) : (
          <div className="space-y-6">
            <IssuesDashboard
              result={analysisResult}
              onNewAnalysis={handleNewAnalysis}
            />
            <ReportPanel result={analysisResult} />
          </div>
        )}
      </div>
    </div>
  );
}
