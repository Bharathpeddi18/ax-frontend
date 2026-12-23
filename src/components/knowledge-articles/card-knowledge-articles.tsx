import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import { KEYS_ROUTER } from '@/constants/keys-routes';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { fetchKnowledgeArticlesAll } from './services';
import { formatDateToString } from '@/global';
import { useMemo } from 'react';
import { I_KnowledgeArticles } from './types';

export const CardKnowledgeArticles = () => {
  const navigate = useNavigate();

  const { data: knowledgeArticlesAllData } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.KNOWLEDGE_ARTICLES.ALL],
    queryFn: fetchKnowledgeArticlesAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const filteredKnowledgeArticles: I_KnowledgeArticles[] = useMemo(() => {
    if (knowledgeArticlesAllData && knowledgeArticlesAllData.length > 0) {
      return knowledgeArticlesAllData
        .filter((item: I_KnowledgeArticles) => !item.is_archived)
        .slice(0, 3);
    } else {
      return [];
    }
  }, [knowledgeArticlesAllData]);

  return (
    <AXCard
      propsSize="lg"
      propsHeaderClassName="ax-pt-2 ax-pb-0"
      propsBodyClassName="ax-py-0 ax-divide-y ax-divide-gray-300"
      propsHeader={
        <div className="ax-flex ax-items-center ax-gap-1">
          <h3 className="ax-text-md ax-font-semibold ax-title-border ax-title-border-primary" tabIndex={0}>
            Knowledge Articles
          </h3>
          <div className="ax-flex ax-items-center ax-ms-auto">
            <Link to={KEYS_ROUTER.KNOWLEDGE_ARTICLES} className="ax-text-xs ax-font-semibold ax-text-primary hover:ax-underline">View All</Link>
          </div>
        </div>
      }
      propsBody={
        filteredKnowledgeArticles.length > 0 ? (
          filteredKnowledgeArticles.map((item: I_KnowledgeArticles) => (
            <div key={item.id} className="ax-flex ax-flex-col ax-py-3">
              <h2 className="ax-line-clamp-1 ax-text-sm ax-font-semibold ax-text-primary">
                {item.title}
              </h2>
              <div
                className="ax-line-clamp-3 ax-text-break ax-text-sm ax-font-normal"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
              <div className="ax-line-clamp-1 ax-text-xs ax-text-gray-500">
                Updated by {item.modifier.first_name} {item.modifier?.last_name} |{' '}
                {formatDateToString(item.modified_at, 'datetime')}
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

export default CardKnowledgeArticles;