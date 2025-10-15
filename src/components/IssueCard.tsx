import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, Lightbulb, MapPin, Code, Palette, Type, Image, Layout } from "lucide-react";
import { AccessibilityIssue } from "./UXEyeAI";

interface IssueCardProps {
  issue: AccessibilityIssue;
}

export function IssueCard({ issue }: IssueCardProps) {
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
      case 'contrast': return <Palette className="h-5 w-5 text-purple-600" />;
      case 'text': return <Type className="h-5 w-5 text-blue-600" />;
      case 'images': return <Image className="h-5 w-5 text-green-600" />;
      case 'layout': return <Layout className="h-5 w-5 text-orange-600" />;
      default: return <AlertTriangle className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'contrast': return 'from-purple-50 to-pink-50 border-purple-200';
      case 'text': return 'from-blue-50 to-cyan-50 border-blue-200';
      case 'images': return 'from-green-50 to-emerald-50 border-green-200';
      case 'layout': return 'from-orange-50 to-red-50 border-orange-200';
      default: return 'from-gray-50 to-gray-100 border-gray-200';
    }
  };

  return (
    <Card className={`border-2 bg-gradient-to-r ${getTypeColor(issue.type)} hover:shadow-md transition-shadow`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {getTypeIcon(issue.type)}
            <div>
              <CardTitle className="text-lg font-semibold">{issue.title}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={getSeverityColor(issue.severity)} className="text-xs">
                  {issue.severity.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="text-xs capitalize">
                  {issue.type}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Human-Friendly Explanation */}
        <div className="p-4 bg-white/60 rounded-lg border border-white/40">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Lightbulb className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-sm text-blue-900 mb-2">What this means:</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                {issue.humanExplanation}
              </p>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="p-4 bg-white/40 rounded-lg border border-white/40">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Code className="h-4 w-4 text-gray-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-sm text-gray-900 mb-2">Technical details:</h4>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                {issue.description}
              </p>
              {(issue.element || issue.location) && (
                <div className="flex flex-wrap gap-2">
                  {issue.element && (
                    <div className="flex items-center gap-1 text-xs bg-white/60 px-2 py-1 rounded border">
                      <Code className="h-3 w-3" />
                      <span className="font-mono">{issue.element}</span>
                    </div>
                  )}
                  {issue.location && (
                    <div className="flex items-center gap-1 text-xs bg-white/60 px-2 py-1 rounded border">
                      <MapPin className="h-3 w-3" />
                      <span>{issue.location}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recommendation */}
        <div className="p-4 bg-green-50/80 rounded-lg border border-green-200/60">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-sm text-green-900 mb-2">How to fix it:</h4>
              <p className="text-sm text-green-800 leading-relaxed">
                {issue.recommendation}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}