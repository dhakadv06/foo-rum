interface PillContainerProps {
  children: React.ReactNode;
  secondaryChildren?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'outlined' | 'filled';
}

export default function PillContainer({ 
  children, 
  secondaryChildren,
  className = '', 
  variant = 'default' 
}: PillContainerProps) {
  const baseClasses = "max-w-142 mx-2 p-1.5 rounded-[21px] mx-auto";
  const innerClasses = "rounded-[18px] border border-black/13 shadow-[0_4px_4px_rgba(0,0,0,0.05)]";
  
  const variantClasses = {
    default: "bg-black/3",
    outlined: "bg-transparent border border-black/13",
    filled: "bg-black/5"
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      <div className={`${innerClasses} ${variant === 'outlined' ? 'bg-transparent' : 'bg-white'}`}>
        {children}
      </div>
      {secondaryChildren && (
        secondaryChildren
      )}
    </div>
  );
}
