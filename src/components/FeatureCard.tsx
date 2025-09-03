interface FeatureCardProps {
  title: string;
  description: string;
  className?: string;
}

export default function FeatureCard({ title, description, className = '' }: FeatureCardProps) {
  return (
    <div className={`card-elevated group cursor-default ${className}`}>
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
          {title}
        </h3>
        <p className="text-body-small text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}