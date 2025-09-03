import { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';

interface Recommendation {
  id: number;
  title: string;
  blurb: string;
}

export default function AIRecommender() {
  const [resume, setResume] = useState('');
  const [recommended, setRecommended] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  function handleRecommend(e: React.FormEvent) {
    e.preventDefault();
    if (!resume.trim()) return;

    setIsLoading(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const size = Math.min(3, Math.max(1, Math.floor(resume.length / 50)));
      const list: Recommendation[] = Array.from({ length: size }, (_, i) => ({
        id: i + 1,
        title: `Recommended Role ${i + 1}`,
        blurb: 'AI-driven suggestion based on profile signals (mock).'
      }));
      setRecommended(list);
      setIsLoading(false);
      setResume(''); // Clear the textarea after successful submission
    }, 1000);
  }

  function handleClear() {
    setResume('');
    setRecommended([]);
  }

  return (
    <div className="card-elevated">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary" />
        <h4 className="text-lg font-semibold text-foreground">AI Job Recommender</h4>
        <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded-full font-medium">
          Mock
        </span>
      </div>

      <form onSubmit={handleRecommend} className="space-y-4">
        <div>
          <label htmlFor="resume" className="block text-sm font-medium text-foreground mb-2">
            Resume / Keywords
          </label>
          <textarea
            id="resume"
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Paste a short resume or relevant keywords..."
            rows={4}
            className="input-field resize-none"
          />
        </div>

        <div className="flex gap-3">
          <Button
            type="submit"
            disabled={!resume.trim() || isLoading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              'Get Recommendations'
            )}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={handleClear}
            className="btn-secondary"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Clear
          </Button>
        </div>
      </form>

      {recommended.length > 0 && (
        <div className="mt-6 space-y-3">
          <h5 className="text-sm font-medium text-foreground">Recommendations:</h5>
          {recommended.map(r => (
            <div key={r.id} className="p-4 bg-secondary/50 border border-border rounded-lg hover:bg-secondary/70 transition-colors duration-200">
              <div className="font-medium text-foreground mb-1">{r.title}</div>
              <div className="text-body-small text-muted-foreground">{r.blurb}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}