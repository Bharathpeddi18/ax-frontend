import { useQuery } from '@tanstack/react-query';
import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { formatDateToString } from '@/global';
import { fetchQuickLinksAll } from './services';
import { I_QuickLinks } from './types';

// region Main Component
export const PageQuickLinks = () => {
  const { data: quickLinksAllData, isLoading, isFetching } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.QUICK_LINKS.ALL],
    queryFn: fetchQuickLinksAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const quickLinks: I_QuickLinks[] = (quickLinksAllData ?? []).filter(
    (item: I_QuickLinks) => item.id && !item.is_archived
  );

  return (
    <>
      {(isLoading || isFetching) && <AXPageLoader />}

      <AXPageHeader
        propsPageTitle="Quick Links"
        propsLeftContent={
          <div className="ax-flex ax-items-center ax-gap-1">
            <Icon name="link-45deg" size={20} className="ax-text-primary" />
            <h2 className="ax-text-lg ax-font-semibold ax-text-primary" tabIndex={0}>
              Quick Links
            </h2>
          </div>
        }
      />

      <main className="ax-container ax-flex ax-flex-col ax-gap-3">
        {quickLinks.length > 0 ? (
          quickLinks.map((item: I_QuickLinks) => (
            <AXCard
              key={item.id}
              propsSize="lg"
              propsBodyClassName="ax-flex ax-flex-col ax-gap-1 ax-py-3"
              propsBody={
                <>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ax-text-md ax-font-semibold ax-text-primary hover:ax-underline ax-w-fit"
                  >
                    {item.title}
                  </a>
                  <div className="ax-text-sm ax-text-gray-600 ax-break-all">{item.url}</div>
                  <div className="ax-flex ax-flex-col ax-gap-1 ax-mt-auto ax-pt-2 ax-text-xs ax-text-gray-700">
                    <div>
                      Updated by: {item.modifier?.first_name} {item.modifier?.last_name} |{' '}
                      {formatDateToString(item.modified_at, 'datetime')}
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

export default PageQuickLinks;
