import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Globe, Search } from "lucide-react";

interface AnalysisPanelProps {
  url: string;
  setUrl: (url: string) => void;
  isAnalyzing: boolean;
  onAnalyze: () => void;
  error: string | null;
}

export function AnalysisPanel({
  url,
  setUrl,
  isAnalyzing,
  onAnalyze,
  error,
}: AnalysisPanelProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze();
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-lg border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-6">
        <div className="mx-auto mb-4 p-4 bg-gradient-to-r from-blue-100 to-black-100 rounded-full w-fit">
          <Globe className="h-8 w-8 text-blue-600" />
        </div>
        <CardTitle className="text-2xl font-semibold">
          Website Analysis
        </CardTitle>
        <CardDescription className="text-base">
          Enter any website URL to get a comprehensive accessibility and UX
          analysis
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="pl-12 h-12 text-lg border-2 focus:border-blue-500 transition-colors"
              disabled={isAnalyzing}
            />
            <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-lg font-medium bg-gradient-to-r from-blue-600 to-blue-600 hover:from-blue-900 hover:to-blue-800 transition-all duration-200"
            disabled={isAnalyzing || !url.trim()}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing Website...
              </>
            ) : (
              <>
                <Search className="mr-2 h-5 w-5" />
                Analyze Website
              </>
            )}
          </Button>
        </form>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {isAnalyzing && (
          <div className="space-y-4 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-blue-700">
                <Loader2 className="h-4 w-4 animate-spin" />
                Scanning your website for accessibility issues...
              </div>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                Checking color contrast ratios
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                Analyzing text readability
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 bg-green-500 rounded-full animate-pulse"
                  style={{ animationDelay: "1s" }}
                ></div>
                Reviewing image accessibility
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"
                  style={{ animationDelay: "1.5s" }}
                ></div>
                Evaluating layout structure
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
