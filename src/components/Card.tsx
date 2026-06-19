/**
 * Card Component
 * Reusable card component for displaying information
 * Supports icon, title, description, and category badge
 */

type CardProps = {
  icon: string;
  title: string;
  description: string;
  category?: string;
  children?: React.ReactNode;
};

export default function Card({ 
  icon, 
  title, 
  description, 
  category,
  children 
}: CardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 group">
      {/* Card Header with Icon */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          {/* Icon */}
          <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
            {icon}
          </span>
          
          {/* Category Badge */}
          {category && (
            <span className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
              {category}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* Optional Children Content */}
      {children && (
        <div className="px-6 pb-6">
          {children}
        </div>
      )}
    </div>
  );
}
