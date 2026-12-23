import { useQuery } from '@tanstack/react-query';
import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { formatDateToString } from '@/global';
import { fetchPointOfContactsAll } from './services';
import { I_PointOfContacts } from './types';

// region Main Component
export const PagePointsOfContacts = () => {
  const { data: pointOfContactsAllData, isLoading, isFetching } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.POINT_OF_CONTACTS.ALL],
    queryFn: fetchPointOfContactsAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const pointsOfContacts: I_PointOfContacts[] = (pointOfContactsAllData ?? []).filter(
    (item: I_PointOfContacts) => item.id && !item.is_archived
  );

  return (
    <>
      {(isLoading || isFetching) && <AXPageLoader />}

      <AXPageHeader
        propsPageTitle="Points of Contacts"
        propsLeftContent={
          <div className="ax-flex ax-items-center ax-gap-1">
            <Icon name="people-fill" size={20} className="ax-text-primary" />
            <h2 className="ax-text-lg ax-font-semibold ax-text-primary" tabIndex={0}>
              Points of Contacts
            </h2>
          </div>
        }
      />

      <main className="ax-container ax-flex ax-flex-col ax-gap-3">
        {pointsOfContacts.length > 0 ? (
          pointsOfContacts.map((item: I_PointOfContacts) => (
            <AXCard
              key={item.id}
              propsSize="lg"
              propsBodyClassName="ax-flex ax-flex-col ax-gap-2 ax-py-3"
              propsBody={
                <>
                  <div className="ax-flex ax-items-center ax-gap-3">
                    <div className="ax-flex ax-items-center ax-justify-center ax-w-12 ax-h-12 ax-rounded-full ax-bg-primary-light ax-flex-shrink-0">
                      <Icon name="person" size={22} className="ax-text-primary" />
                    </div>

                    <div className="ax-flex ax-flex-col ax-min-w-0 ax-gap-0.5">
                      <h3 className="ax-text-md ax-font-semibold ax-text-primary ax-m-0 ax-truncate" tabIndex={0}>
                        {item.user?.first_name} {item.user?.last_name}
                      </h3>

                      {item.user?.designation && (
                        <div className="ax-flex ax-items-center ax-gap-1-5">
                          <Icon name="briefcase" size={12} className="ax-text-gray-500 ax-flex-shrink-0" />
                          <span className="ax-text-xs ax-font-medium ax-text-gray-600 ax-truncate">
                            {item.user.designation}
                          </span>
                        </div>
                      )}

                      {item.user?.email && (
                        <div className="ax-flex ax-items-center ax-gap-1-5">
                          <Icon name="envelope" size={12} className="ax-text-primary ax-flex-shrink-0" />
                          <a
                            href={`mailto:${item.user.email}`}
                            className="ax-text-xs ax-font-medium ax-text-primary ax-no-underline hover:ax-underline ax-truncate"
                          >
                            {item.user.email}
                          </a>
                        </div>
                      )}

                      {item.user?.mobile_number && (
                        <div className="ax-flex ax-items-center ax-gap-1-5">
                          <Icon name="telephone" size={12} className="ax-text-primary ax-flex-shrink-0" />
                          <span className="ax-text-xs ax-font-medium ax-text-gray-600">
                            {item.user.mobile_number}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {item.description && (
                    <p className="ax-text-sm ax-font-normal ax-text-base ax-m-0">{item.description}</p>
                  )}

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

export default PagePointsOfContacts;
