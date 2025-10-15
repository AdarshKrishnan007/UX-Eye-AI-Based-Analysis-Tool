import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Download, FileText, Share2, CheckCircle, AlertTriangle } from "lucide-react";
import { AnalysisResult } from "./UXEyeAI";

interface ReportPanelProps {
  result: AnalysisResult;
}

export function ReportPanel({ result }: ReportPanelProps) {
  const handleExportPDF = () => {
    // Mock PDF export functionality
    console.log("Exporting PDF report...");
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(result, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `accessibility-report-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'UX Eye AI Accessibility Report',
        text: `Accessibility analysis for ${result.url} - Score: ${result.score}%`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-50 border-green-200";
    if (score >= 70) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-red-600 bg-red-50 border-red-200";
  };

  const getRecommendationPriority = () => {
    const criticalIssues = result.issuesBySeverity.critical;
    const highIssues = result.issuesBySeverity.high;
    
    if (criticalIssues > 0) {
      return {
        level: "Critical",
        message: `Address ${criticalIssues} critical issue${criticalIssues > 1 ? 's' : ''} immediately`,
        color: "text-red-600 bg-red-50 border-red-200"
      };
    } else if (highIssues > 0) {
      return {
        level: "High",
        message: `Focus on ${highIssues} high-priority issue${highIssues > 1 ? 's' : ''} next`,
        color: "text-orange-600 bg-orange-50 border-orange-200"
      };
    } else {
      return {
        level: "Good",
        message: "Great job! Focus on remaining medium and low priority issues",
        color: "text-green-600 bg-green-50 border-green-200"
      };
    }
  };

  const priority = getRecommendationPriority();

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-semibold flex items-center gap-3">
              <FileText className="h-5 w-5 text-blue-600" />
              Accessibility Report
            </CardTitle>
            <CardDescription className="text-base mt-2">
              Export your results and share actionable insights with your team
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleShare} className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button variant="outline" onClick={handleExportJSON} className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export JSON
            </Button>
            <Button onClick={handleExportPDF} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600">
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg border-2 ${getScoreColor(result.score)}`}>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">{result.score}%</div>
              <div className="text-sm font-medium">Overall Score</div>
            </div>
          </div>
          
          <div className="p-4 rounded-lg border-2 bg-blue-50 border-blue-200 text-blue-600">
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">{result.totalIssues}</div>
              <div className="text-sm font-medium">Total Issues</div>
            </div>
          </div>
          
          <div className="p-4 rounded-lg border-2 bg-purple-50 border-purple-200 text-purple-600">
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">4</div>
              <div className="text-sm font-medium">Categories</div>
            </div>
          </div>
          
          <div className="p-4 rounded-lg border-2 bg-gray-50 border-gray-200 text-gray-600">
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">{new Date(result.timestamp).toLocaleDateString()}</div>
              <div className="text-sm font-medium">Analysis Date</div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Priority Recommendation */}
        <div className={`p-6 rounded-lg border-2 ${priority.color}`}>
          <div className="flex items-start gap-4">
            <div className="p-2 bg-white/60 rounded-lg">
              {priority.level === "Critical" ? (
                <AlertTriangle className="h-5 w-5" />
              ) : (
                <CheckCircle className="h-5 w-5" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Next Steps - {priority.level} Priority</h3>
              <p className="text-sm leading-relaxed mb-4">{priority.message}</p>
              
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Recommended Action Plan:</h4>
                <ol className="text-sm space-y-1 list-decimal list-inside">
                  <li>Start with critical and high-severity issues first</li>
                  <li>Focus on contrast and text accessibility for immediate impact</li>
                  <li>Add proper alt text to all images</li>
                  <li>Ensure all interactive elements meet size requirements</li>
                  <li>Test with screen readers and keyboard navigation</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Issues Breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-lg font-semibold text-purple-600 mb-1">
              {result.issuesByType.contrast}
            </div>
            <div className="text-sm text-purple-700">Contrast Issues</div>
          </div>
          
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-lg font-semibold text-blue-600 mb-1">
              {result.issuesByType.text}
            </div>
            <div className="text-sm text-blue-700">Text Issues</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-lg font-semibold text-green-600 mb-1">
              {result.issuesByType.images}
            </div>
            <div className="text-sm text-green-700">Image Issues</div>
          </div>
          
          <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
            <div className="text-lg font-semibold text-orange-600 mb-1">
              {result.issuesByType.layout}
            </div>
            <div className="text-sm text-orange-700">Layout Issues</div>
          </div>
        </div>

        {/* Report Footer */}
        <div className="text-center text-sm text-muted-foreground pt-4 border-t">
          <p>
            Report generated by UX Eye AI • {new Date(result.timestamp).toLocaleString()}
          </p>
          <p className="mt-1">
            For more detailed analysis, visit{" "}
            <a href="https://reimagineweb.dev" className="text-blue-600 hover:underline">
              reimagineweb.dev
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}