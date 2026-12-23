import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';

import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { formatDateToString } from '@/global';

import { fetchPolicyMemosGuidelinesAll } from './services';
import { I_PolicyMemosAndGuidelines } from './types';

// region Main Component
export const PagePolicyMemosGuidelines = () => {
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);

  const {
    data: policyMemosGuidelinesAllData,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.POLICY_MEMOS_AND_GUIDELINES.ALL],
    queryFn: fetchPolicyMemosGuidelinesAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const policyMemosGuidelines: I_PolicyMemosAndGuidelines[] =
    policyMemosGuidelinesAllData ?? [];

  const filteredItems = useMemo(() => {
    return policyMemosGuidelines
      .filter(
        (item) =>
          item.id &&
          item.parent_id === currentFolderId
      )
      .sort((a, b) => {
        if (a.type === b.type) return 0;
        return a.type === 'folder' ? -1 : 1;
      });
  }, [policyMemosGuidelines, currentFolderId]);

  const currentFolder = policyMemosGuidelines.find(
    (item) => item.id === currentFolderId
  );

  const handleFolderClick = (id: string) => {
    setCurrentFolderId(id);
  };

  const handleBackClick = () => {
    setCurrentFolderId(currentFolder?.parent_id ?? null);
  };

  return (
    <>
      {(isLoading || isFetching) && <AXPageLoader />}

      <AXPageHeader
        propsPageTitle="Policy Memos & Guidelines"
        propsLeftContent={
          <div className="ax-flex ax-items-center ax-gap-1">
            <Icon
              name="folder2-open"
              size={20}
              className="ax-text-primary"
            />

            <h2
              className="ax-text-lg ax-font-semibold ax-text-primary"
              tabIndex={0}
            >
              Policy Memos & Guidelines
            </h2>
          </div>
        }
      />

      <main className="ax-container ax-flex ax-flex-col ax-gap-3">
        {currentFolderId && (
          <div className="ax-flex ax-items-center ax-gap-2">
            <button
              type="button"
              onClick={handleBackClick}
              className="ax-flex ax-items-center ax-gap-1 ax-text-sm ax-font-medium ax-text-primary hover:ax-underline"
            >
              <Icon name="arrow-left" size={16} />
              Back
            </button>

            <span className="ax-text-sm ax-text-gray-600">
              / {currentFolder?.title}
            </span>
          </div>
        )}

        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <AXCard
              key={item.id}
              propsSize="lg"
              propsBodyClassName="ax-flex ax-items-center ax-gap-3 ax-py-3"
              propsBody={
                <>
                  <div className="ax-flex ax-items-center">
                    <Icon
                      name={
                        item.type === 'folder'
                          ? 'folder-fill'
                          : 'file-earmark-text'
                      }
                      size={24}
                      className="ax-text-primary"
                    />
                  </div>

                  <div className="ax-flex ax-flex-1 ax-flex-col ax-gap-1">
                    <div className="ax-text-md ax-font-semibold ax-text-primary">
                      {item.title}
                    </div>

                    <div className="ax-text-xs ax-text-gray-700">
                      Updated by: {item.modifier?.first_name}{' '}
                      {item.modifier?.last_name} |{' '}
                      {formatDateToString(item.modified_at, 'datetime')}
                    </div>
                  </div>

                  {item.type === 'folder' && (
                    <button
                      type="button"
                      onClick={() => handleFolderClick(item.id)}
                      className="ax-flex ax-items-center ax-gap-1 ax-text-sm ax-font-medium ax-text-primary hover:ax-underline"
                    >
                      Open
                      <Icon name="chevron-right" size={16} />
                    </button>
                  )}
                </>
              }
            />
          ))
        ) : (
          <AXNoResults />
        )}
      </main>
    </>
  );
};

export default PagePolicyMemosGuidelines;