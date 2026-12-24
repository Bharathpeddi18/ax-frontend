import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import Icon from '@/assets/icons';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';

import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { formatGMTDateTime } from '@/global';
import { downloadBlob } from '@/services/blob';

import { fetchPolicyMemosGuidelinesAll } from './services';
import { I_PolicyMemosAndGuidelines } from './types';

// region Main Component
export const PagePolicyMemosGuidelines = () => {
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string>('');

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
      .filter((item) => item.id && item.parent_id === currentFolderId)
      .sort((a, b) => {
        if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
        return new Date(b.modified_at).getTime() - new Date(a.modified_at).getTime();
      });
  }, [policyMemosGuidelines, currentFolderId]);

  const breadcrumbs = useMemo(() => {
    const trail: I_PolicyMemosAndGuidelines[] = [];
    const visited = new Set<string>();
    let pointerId = currentFolderId;

    while (pointerId && !visited.has(pointerId)) {
      visited.add(pointerId);
      const folder = policyMemosGuidelines.find((item) => item.id === pointerId);
      if (!folder) break;
      trail.unshift(folder);
      pointerId = folder.parent_id;
    }

    return trail;
  }, [policyMemosGuidelines, currentFolderId]);

  const handleFolderClick = (id: string | null) => {
    setCurrentFolderId(id);
  };

  const handleBackClick = () => {
    const currentFolder = breadcrumbs[breadcrumbs.length - 1];
    setCurrentFolderId(currentFolder?.parent_id ?? null);
  };

  const handleFileDownload = async (item: I_PolicyMemosAndGuidelines) => {
    if (!item.storage_key || downloadingId === item.id) return;
    setDownloadError('');
    setDownloadingId(item.id);
    try {
      await downloadBlob(item.storage_key, item.title);
    } catch (error: any) {
      setDownloadError(error?.message || 'Unable to download file');
    } finally {
      setDownloadingId(null);
    }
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
          <nav aria-label="Folder breadcrumb" className="ax-flex ax-flex-wrap ax-items-center ax-gap-2 ax-px-3 ax-py-2 ax-bg-gray-50 ax-border ax-border-gray-200 ax-rounded-lg">
            <AXButton propsLabel="Back" propsStartIcon={<Icon name="arrow-left" size={14} />} propsSize="xs" propsClassName="ax-bg-white ax-border ax-border-gray-200 ax-text-gray-700 hover:ax-bg-gray-100 ax-rounded-md ax-gap-1" onClick={handleBackClick} />

            <div className="ax-flex ax-flex-wrap ax-items-center ax-gap-1 ax-text-xs ax-min-w-0">
              <button type="button" aria-label="Home" title="Home" className="ax-inline-flex ax-items-center ax-bg-transparent ax-border-0 ax-p-0 ax-text-primary hover:ax-opacity-80 ax-cursor-pointer" onClick={() => handleFolderClick(null)}>
                <Icon name="house-door" size={14} />
              </button>

              {breadcrumbs.map((folder, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <div key={folder.id} className="ax-inline-flex ax-items-center ax-gap-1 ax-min-w-0">
                    <Icon name="chevron-right" size={12} className="ax-text-gray-400 ax-shrink-0" />
                    {isLast ? (
                      <span className="ax-text-xs ax-font-semibold ax-text-gray-700 ax-line-clamp-1" aria-current="page" title={folder.title}>{folder.title}</span>
                    ) : (
                      <button type="button" className="ax-bg-transparent ax-border-0 ax-p-0 ax-text-xs ax-font-medium ax-text-primary hover:ax-underline ax-cursor-pointer ax-line-clamp-1" title={folder.title} onClick={() => handleFolderClick(folder.id)}>
                        {folder.title}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </nav>
        )}

        {downloadError && (
          <div className="ax-p-3 ax-rounded-lg ax-bg-danger-light ax-text-danger ax-text-sm ax-font-medium" role="alert">{downloadError}</div>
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

                  <div className="ax-flex ax-flex-1 ax-flex-col ax-gap-1 ax-min-w-0">
                    {item.type === 'folder' ? (
                      <button type="button" onClick={() => handleFolderClick(item.id)} className="ax-bg-transparent ax-border-0 ax-p-0 ax-text-left ax-text-md ax-font-semibold ax-text-primary hover:ax-underline ax-cursor-pointer ax-line-clamp-1" title={`Open ${item.title}`}>
                        {item.title}
                      </button>
                    ) : (
                      <button type="button" onClick={() => handleFileDownload(item)} disabled={downloadingId === item.id} className="ax-bg-transparent ax-border-0 ax-p-0 ax-text-left ax-text-md ax-font-semibold ax-text-primary hover:ax-underline ax-cursor-pointer ax-line-clamp-1" title={`Download ${item.title}`}>
                        {downloadingId === item.id ? `${item.title} (Downloading...)` : item.title}
                      </button>
                    )}

                    <div className="ax-text-sm ax-text-gray-700">
                      Updated by: {item.modifier?.first_name} {item.modifier?.last_name} • {formatGMTDateTime(item.modified_at)}
                    </div>
                  </div>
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