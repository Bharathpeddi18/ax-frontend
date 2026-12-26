import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import Icon from '@/assets/icons';
import { KEYS_ROUTER } from '@/constants/keys-routes';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { fetchPointOfContactsAll } from './services';
import { I_PointOfContacts } from './types';
import { useMemo } from 'react';

export const CardPointOfContact = () => {
  const navigate = useNavigate();

  const { data: pointsOfContactAllData } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.POINT_OF_CONTACTS.ALL],
    queryFn: fetchPointOfContactsAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const filteredPointsOfContact: I_PointOfContacts[] = useMemo(() => {
    if (pointsOfContactAllData && pointsOfContactAllData.length > 0) {
      return pointsOfContactAllData
        .filter((item: I_PointOfContacts) => !item.is_archived)
        .slice(0, 4);
    } else {
      return [];
    }
  }, [pointsOfContactAllData]);

  return (
    <AXCard
      propsSize="lg"
      propsHeaderClassName="ax-pt-2 ax-pb-0"
      propsBodyClassName="ax-py-0 ax-divide-y ax-divide-gray-300"
      propsHeader={
        <div className="ax-flex ax-items-center ax-gap-1">
          <h3
            className="ax-text-md ax-font-semibold ax-title-border ax-title-border-primary"
            tabIndex={0}
          >
            Point of Contact
          </h3>
          <div className="ax-flex ax-items-center ax-ms-auto">
            <Link to={KEYS_ROUTER.POINT_OF_CONTACTS} className="ax-text-sm ax-font-semibold ax-text-primary hover:ax-underline">View All</Link>
          </div>
        </div>
      }
      propsBody={
        filteredPointsOfContact.length > 0 ? (
          filteredPointsOfContact.map((item: I_PointOfContacts) => (
            <div
              key={item.id}
              className="ax-flex ax-items-center ax-gap-4 ax-py-3"
            >
              <div className="ax-flex ax-items-center ax-justify-center ax-w-12 ax-h-12 ax-rounded-full ax-bg-primary-light ax-text-primary ax-flex-shrink-0">
                <Icon
                  name="person"
                  size={22}
                  className="ax-text-primary"
                />
              </div>

              <div className="ax-flex ax-flex-col ax-min-w-0 ax-gap-0.5">
                <Link to={KEYS_ROUTER.POINT_OF_CONTACTS} className="ax-line-clamp-1 ax-text-sm ax-font-semibold ax-text-primary">{item.user.first_name} {item.user.last_name}</Link>


                <div className="ax-flex ax-items-center ax-gap-1-5">
                  <Icon
                    name="briefcase"
                    size={12}
                    className="ax-text-gray-500 ax-flex-shrink-0"
                  />
                  <span className="ax-text-sm ax-font-medium ax-text-gray-500 ax-truncate">
                    {item.user.designation}
                  </span>
                </div>

                <div className="ax-flex ax-items-center ax-gap-1-5">
                  <Icon
                    name="envelope"
                    size={12}
                    className="ax-text-primary ax-flex-shrink-0"
                  />
                  <a
                    href={`mailto:${item.user.email}`}
                    className="ax-text-sm ax-font-medium ax-text-primary ax-no-underline hover:ax-underline ax-truncate"
                  >
                    {item.user.email}
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <AXNoResults />
        )
      }
    />
  );
};

export default CardPointOfContact;