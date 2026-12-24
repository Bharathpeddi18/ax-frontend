import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';

import { KEYS_ROUTER } from '@/constants/keys-routes';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';

import { fetchPolicyMemosGuidelinesAll } from './services';
import { I_PolicyMemosAndGuidelines } from './types';

// region Main Component
export const CardPolicyMemosGuidelines = () => {
  const { data: policyMemosGuidelinesAllData } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.POLICY_MEMOS_AND_GUIDELINES.ALL],
    queryFn: fetchPolicyMemosGuidelinesAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const filteredItems: I_PolicyMemosAndGuidelines[] = useMemo(() => {
    if (!policyMemosGuidelinesAllData?.length) return [];

    return policyMemosGuidelinesAllData
      .filter(
        (item: I_PolicyMemosAndGuidelines) =>
          item.id && item.parent_id === null
      )
      .sort((a: any, b: any) => {
        if (a.type === b.type) return 0;
        return a.type === 'FOLDER' ? -1 : 1;
      })
      .slice(0, 3);
  }, [policyMemosGuidelinesAllData]);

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
            Policy Memos & Guidelines
          </h3>

          <div className="ax-flex ax-items-center ax-ms-auto">
            <Link
              to={KEYS_ROUTER.POLICY_MEMOS_AND_GUIDELINES}
              className="ax-text-sm ax-font-semibold ax-text-primary hover:ax-underline"
            >
              View All
            </Link>
          </div>
        </div>
      }
      propsBody={
        filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className="ax-flex ax-items-center ax-gap-2 ax-py-3"
            >
              <Icon
                name={
                  item.type === 'folder'
                    ? 'folder-fill'
                    : 'file-earmark-text'
                }
                size={20}
                className="ax-text-primary"
              />
              <Link to={KEYS_ROUTER.POLICY_MEMOS_AND_GUIDELINES} className="ax-line-clamp-1 ax-text-sm ax-font-semibold ax-text-primary">{item.title}</Link>
            </div>
          ))
        ) : (
          <AXNoResults />
        )
      }
    />
  );
};

export default CardPolicyMemosGuidelines;