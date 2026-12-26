import { useQuery } from '@tanstack/react-query';
import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { formatGMTDateTime } from '@/global';
import { fetchKnowledgeArticlesAll } from './services';
import { I_KnowledgeArticles } from './types';

// region Main Component
export const PageKnowledgeArticles = () => {
  const { data: knowledgeArticlesAllData, isLoading, isFetching } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.CONTENT_MANAGEMENT.KNOWLEDGE_ARTICLE.ALL],
    queryFn: fetchKnowledgeArticlesAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const knowledgeArticles: I_KnowledgeArticles[] = (knowledgeArticlesAllData ?? []).filter(
    (item: I_KnowledgeArticles) => item.id && !item.is_archived
  );

  return (
    <>
      {(isLoading || isFetching) && <AXPageLoader />}

      <AXPageHeader
        propsPageTitle="Knowledge Articles"
        propsLeftContent={
          <div className="ax-flex ax-items-center ax-gap-1">
            <Icon name="book-fill" size={20} className="ax-text-primary" />
            <h2 className="ax-text-lg ax-font-semibold ax-text-primary" tabIndex={0}>Knowledge Articles</h2>
          </div>
        }
      />

      <main className="ax-container ax-flex ax-flex-col ax-gap-3">
        {knowledgeArticles.length > 0 ? (
          knowledgeArticles.map((item: I_KnowledgeArticles) => (
            <AXCard
              key={item.id}
              propsSize="lg"
              propsBodyClassName="ax-flex ax-flex-col ax-py-3"
              propsBody={
                <>
                  <h3 className="ax-text-md ax-font-semibold ax-text-primary" tabIndex={0}>{item.title}</h3>
                  <div className="ax-text-sm ax-font-normal ax-text-base ax-m-0" dangerouslySetInnerHTML={{ __html: item.description }} />
                  <div className="ax-flex ax-flex-col ax-gap-1 ax-mt-auto ax-pt-2 ax-text-sm ax-text-gray-700">
                    Updated by: {item.modifier?.first_name} {item.modifier?.last_name} • {formatGMTDateTime(item.modified_at)}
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

export default PageKnowledgeArticles;
