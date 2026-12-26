import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import { KEYS_ROUTER } from '@/constants/keys-routes';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { fetchAnnouncementsAll } from './services';
import { I_Announcements } from './types';
import { formatGMTDateTime } from '@/global';
import { useMemo } from 'react';

export const CardAnnouncements = () => {
  const navigate = useNavigate();

  const { data: announcementAllData } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.ANNOUNCEMENT.ALL],
    queryFn: fetchAnnouncementsAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const filteredAnnouncements: I_Announcements[] = useMemo(() => {
    if (announcementAllData && announcementAllData.length > 0) {
      return announcementAllData.filter((item: I_Announcements) => !item.is_archived).slice(0, 3)
    }
    else {
      return []
    }
  }, [announcementAllData])

  return (
    <AXCard
      propsSize="lg"
      propsHeaderClassName="ax-pt-2 ax-pb-0"
      propsBodyClassName="ax-py-0 ax-divide-y ax-divide-gray-300"
      propsHeader={
        <div className="ax-flex ax-items-center ax-gap-1">
          <h3 className="ax-text-md ax-font-semibold ax-title-border ax-title-border-primary" tabIndex={0}>
            Announcements
          </h3>
          <div className="ax-flex ax-items-center ax-ms-auto">
            <Link to={KEYS_ROUTER.ANNOUNCEMENTS} className="ax-text-sm ax-font-semibold ax-text-primary hover:ax-underline">View All</Link>
          </div>
        </div>
      }
      propsBody={
        filteredAnnouncements.length > 0 ?
          filteredAnnouncements.map((item: I_Announcements) => (
            <div className="ax-flex ax-flex-col ax-py-3" key={item.id}>
              <Link to={KEYS_ROUTER.ANNOUNCEMENTS} className="ax-line-clamp-1 ax-text-sm ax-font-semibold ax-text-primary">{item.title}</Link>
              <div className="ax-line-clamp-3 ax-text-break ax-text-sm ax-font-normal" dangerouslySetInnerHTML={{ __html: item.description }} />
              <div className="ax-line-clamp-1 ax-text-sm ax-text-gray-500">
                Updated by {item.modifier.first_name} {item.modifier?.last_name} • {formatGMTDateTime(item.modified_at)}
              </div>
            </div>))
          : <AXNoResults />
      }
    />
  );
};

export default CardAnnouncements;
