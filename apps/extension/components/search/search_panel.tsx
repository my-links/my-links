import { useState } from 'react';

import { CollectionTree } from '@/components/collections/collection_tree';
import { SearchBar } from '@/components/search/search_bar';
import { SearchResults } from '@/components/search/search_results';
import { useSearchFocus } from '@/hooks/use_search_focus';

export function SearchPanel() {
	const [term, setTerm] = useState('');
	const isSearching = term.trim().length > 0;
	const searchInputRef = useSearchFocus();

	return (
		<div className="flex flex-1 flex-col overflow-hidden">
			<SearchBar value={term} onChange={setTerm} inputRef={searchInputRef} />
			{isSearching ? (
				<SearchResults term={term} onResultActivate={() => setTerm('')} />
			) : (
				<CollectionTree />
			)}
		</div>
	);
}
