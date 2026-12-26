import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import { KEYS_ROUTER } from '@/constants/keys-routes';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { fetchQuickLinksAll } from './services';
import { I_QuickLinks } from './types';
import { useMemo } from 'react';

export const CardQuickLinks = () => {
  const navigate = useNavigate();

  const { data: quickLinksAllData } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.QUICK_LINK.ALL],
    queryFn: fetchQuickLinksAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const filteredQuickLinks: I_QuickLinks[] = useMemo(() => {
    if (quickLinksAllData && quickLinksAllData.length > 0) {
      return quickLinksAllData
        .filter((item: I_QuickLinks) => !item.is_archived)
        .slice(0, 3);
    } else {
      return [];
    }
  }, [quickLinksAllData]);

  return (
    <AXCard
      propsSize="lg"
      propsHeaderClassName="ax-pt-2 ax-pb-0"
      propsBodyClassName="ax-py-0 ax-divide-y ax-divide-gray-300"
      propsHeader={
        <div className="ax-flex ax-items-center ax-gap-1">
          <h3 className="ax-text-md ax-font-semibold ax-title-border ax-title-border-primary" tabIndex={0}>
            Quick Links
          </h3>
          <div className="ax-flex ax-items-center ax-ms-auto">
            <Link to={KEYS_ROUTER.QUICK_LINKS} className="ax-text-sm ax-font-semibold ax-text-primary hover:ax-underline">View All</Link>
          </div>
        </div>
      }
      propsBody={
        filteredQuickLinks.length > 0 ? (
          filteredQuickLinks.map((item: I_QuickLinks) => (
            <div key={item.id} className="ax-flex ax-flex-col ax-py-3">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ax-line-clamp-1 ax-text-sm ax-font-semibold ax-text-primary hover:ax-underline"
              >
                {item.title}
              </a>
            </div>
          ))
        ) : (
          <AXNoResults />
        )
      }
    />
  );
};

export default CardQuickLinks;