import { useQuery } from '@tanstack/react-query';
import Icon from '@/assets/icons';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import AXPageHeader from '@/reusables/ax-page-header/ax-page-header';
import AXPageLoader from '@/reusables/ax-page-loader/ax-page-loader';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { formatDateToString } from '@/global';
import { fetchQuestionAndAnswersAll } from './services';
import { I_QuestionAndAnswers } from './types';

// region Main Component
export const PageQuestionAndAnswers = () => {
  const { data: questionAndAnswersAllData, isLoading, isFetching } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.QUESTION_AND_ANSWERS.ALL],
    queryFn: fetchQuestionAndAnswersAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const questionAndAnswers: I_QuestionAndAnswers[] = (questionAndAnswersAllData ?? []).filter(
    (item: I_QuestionAndAnswers) => item.id && !item.is_archived
  );

  return (
    <>
      {(isLoading || isFetching) && <AXPageLoader />}

      <AXPageHeader
        propsPageTitle="Questions & Answers"
        propsLeftContent={
          <div className="ax-flex ax-items-center ax-gap-1">
            <Icon name="question-octagon-fill" size={20} className="ax-text-primary" />
            <h2 className="ax-text-lg ax-font-semibold ax-text-primary" tabIndex={0}>
              Questions & Answers
            </h2>
          </div>
        }
      />

      <main className="ax-container ax-flex ax-flex-col ax-gap-3">
        {questionAndAnswers.length > 0 ? (
          questionAndAnswers.map((item: I_QuestionAndAnswers) => (
            <AXCard
              key={item.id}
              propsSize="lg"
              propsBodyClassName="ax-flex ax-flex-col ax-py-3"
              propsBody={
                <>
                  <h3 className="ax-text-md ax-font-semibold ax-text-primary" tabIndex={0}>
                    {item.question}
                  </h3>
                  <div
                    className="ax-text-sm ax-font-normal ax-text-base ax-m-0"
                    dangerouslySetInnerHTML={{ __html: item.answer }}
                  />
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

export default PageQuestionAndAnswers;
