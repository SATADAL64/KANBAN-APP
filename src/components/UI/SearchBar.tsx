import type { Priority } from '../../types';
import './SearchBar.css';

interface SearchBarProps {
    searchQuery: string;
    onSearchChange: (q: string) => void;
    priorityFilter: Priority | 'all';
    onPriorityChange: (p: Priority | 'all') => void;
}

const FILTER_OPTIONS: { value: Priority | 'all'; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
];

export default function SearchBar({
    searchQuery,
    onSearchChange,
    priorityFilter,
    onPriorityChange,
}: SearchBarProps) {
    return (
        <div className="search-bar">
            <div className="search-bar__inner">
                <div className="search-bar__input-wrap">
                    <span className="search-bar__icon">🔍</span>
                    <input
                        className="search-bar__input"
                        type="text"
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={e => onSearchChange(e.target.value)}
                    />
                </div>
                <div className="search-bar__filters">
                    {FILTER_OPTIONS.map(opt => (
                        <button
                            key={opt.value}
                            className={`search-bar__filter-btn ${priorityFilter === opt.value ? 'search-bar__filter-btn--active' : ''
                                }`}
                            onClick={() => onPriorityChange(opt.value)}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
