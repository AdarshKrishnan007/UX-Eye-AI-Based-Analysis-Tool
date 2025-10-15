import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, CheckCircle, XCircle, Eye, Palette, Type, Image, Layout, RotateCcw } from "lucide-react";
import { AnalysisResult, AccessibilityIssue } from "./UXEyeAI";
import { IssueCard } from "./IssueCard";

interface IssuesDashboardProps {
  result: AnalysisResult;
  onNewAnalysis: () => void;
}

export function IssuesDashboard({ result, onNewAnalysis }: IssuesDashboardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 70) return "Good";
    if (score >= 50) return "Needs Improvement";
    return "Poor";
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'contrast': return <Palette className="h-4 w-4" />;
      case 'text': return <Type className="h-4 w-4" />;
      case 'images': return <Image className="h-4 w-4" />;
      case 'layout': return <Layout className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'contrast': return 'from-purple-500 to-pink-500';
      case 'text': return 'from-blue-500 to-cyan-500';
      case 'images': return 'from-green-500 to-emerald-500';
      case 'layout': return 'from-orange-500 to-red-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const filterIssuesByType = (type: string) => {
    return result.issues.filter(issue => issue.type === type);
  };

  return (
    <div className="space-y-6">
      {/* Header with Score and Actions */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-semibold flex items-center gap-3">
                <Eye className="h-6 w-6 text-blue-600" />
                Analysis Results
              </CardTitle>
              <CardDescription className="text-base mt-2">
                {result.url} • Analyzed on {new Date(result.timestamp).toLocaleDateString()}
              </CardDescription>
            </div>
            <Button 
              onClick={onNewAnalysis}
              variant="outline"
              className="flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              New Analysis
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Accessibility Score */}
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
              <div className={`text-4xl font-bold ${getScoreColor(result.score)} mb-2`}>
                {result.score}%
              </div>
              <div className="text-sm font-medium text-muted-foreground mb-3">
                Accessibility Score
              </div>
              <Badge variant="outline" className="text-xs">
                {getScoreLabel(result.score)}
              </Badge>
            </div>

            {/* Total Issues */}
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
              <div className="text-4xl font-bold text-orange-600 mb-2">
                {result.totalIssues}
              </div>
              <div className="text-sm font-medium text-muted-foreground mb-3">
                Issues Found
              </div>
              <div className="flex justify-center gap-1">
                <Badge variant={getSeverityColor('critical')} className="text-xs">
                  {result.issuesBySeverity.critical} Critical
                </Badge>
              </div>
            </div>

            {/* Issues by Severity */}
            <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
              <div className="text-sm font-medium text-muted-foreground mb-3 text-center">
                Issues by Severity
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs">Critical</span>
                  <Badge variant="destructive" className="text-xs">
                    {result.issuesBySeverity.critical}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs">High</span>
                  <Badge variant="destructive" className="text-xs">
                    {result.issuesBySeverity.high}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs">Medium</span>
                  <Badge variant="default" className="text-xs">
                    {result.issuesBySeverity.medium}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs">Low</span>
                  <Badge variant="secondary" className="text-xs">
                    {result.issuesBySeverity.low}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issues by Category */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Issues by Category</CardTitle>
          <CardDescription>
            Detailed breakdown of accessibility and UX issues found on your website
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6">
              <TabsTrigger value="all" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                All ({result.totalIssues})
              </TabsTrigger>
              <TabsTrigger value="contrast" className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Contrast ({result.issuesByType.contrast})
              </TabsTrigger>
              <TabsTrigger value="text" className="flex items-center gap-2">
                <Type className="h-4 w-4" />
                Text ({result.issuesByType.text})
              </TabsTrigger>
              <TabsTrigger value="images" className="flex items-center gap-2">
                <Image className="h-4 w-4" />
                Images ({result.issuesByType.images})
              </TabsTrigger>
              <TabsTrigger value="layout" className="flex items-center gap-2">
                <Layout className="h-4 w-4" />
                Layout ({result.issuesByType.layout})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {result.issues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </TabsContent>

            <TabsContent value="contrast" className="space-y-4">
              {filterIssuesByType('contrast').map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </TabsContent>

            <TabsContent value="text" className="space-y-4">
              {filterIssuesByType('text').map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </TabsContent>

            <TabsContent value="images" className="space-y-4">
              {filterIssuesByType('images').map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </TabsContent>

            <TabsContent value="layout" className="space-y-4">
              {filterIssuesByType('layout').map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}