import { Users, Star, TrendingUp } from 'lucide-react';

export default function CommunityCard() {
  return (
    <div className="card-elevated">
      <div className="flex items-center gap-2 mb-4">
        <Users className="w-5 h-5 text-primary" />
        <h4 className="text-lg font-semibold text-foreground">Community & Revenue Sharing</h4>
        <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded-full font-medium">
          Mock
        </span>
      </div>
      
      <p className="text-body-small text-muted-foreground mb-6 leading-relaxed">
        A simple feed and contributor dashboard could let brokers post roles, share revenue splits, 
        and demonstrate track records. Below is an example card for a contributor's mini-dashboard.
      </p>

      <div className="p-4 bg-secondary/30 border border-border rounded-lg hover:bg-secondary/50 transition-colors duration-200">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold text-primary">LM</span>
            </div>
            <div>
              <div className="font-semibold text-foreground">Lina M.</div>
              <div className="text-xs text-muted-foreground">Senior Broker</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-medium text-foreground">4.8</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border">
          <div className="text-center">
            <div className="text-sm font-semibold text-foreground">3</div>
            <div className="text-xs text-muted-foreground">Open Roles</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-foreground flex items-center justify-center gap-1">
              <TrendingUp className="w-3 h-3" />
              12%
            </div>
            <div className="text-xs text-muted-foreground">Revenue Share</div>
          </div>
        </div>
      </div>
    </div>
  );
}