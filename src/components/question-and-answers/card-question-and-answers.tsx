import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AXButton from '@/reusables/ax-button/ax-button';
import AXCard from '@/reusables/ax-card/ax-card';
import AXNoResults from '@/reusables/ax-no-results/ax-no-results';
import { KEYS_ROUTER } from '@/constants/keys-routes';
import { KEYS_CACHE_TAN_STACK } from '@/constants/keys-cache-tan-stack';
import { formatDateToString } from '@/global';
import { useMemo } from 'react';
import { fetchQuestionAndAnswersAll } from './services';
import { I_QuestionAndAnswers } from './types';

export const CardQuestionsAnswers = () => {
  const navigate = useNavigate();

  const { data: questionsAnswersAllData } = useQuery({
    queryKey: [KEYS_CACHE_TAN_STACK.QUESTION_AND_ANSWERS.ALL],
    queryFn: fetchQuestionAndAnswersAll,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 1,
  });

  const filteredQuestionsAnswers: I_QuestionAndAnswers[] = useMemo(() => {
    if (questionsAnswersAllData && questionsAnswersAllData.length > 0) {
      return questionsAnswersAllData
        .filter((item: I_QuestionAndAnswers) => !item.is_archived)
        .slice(0, 3);
    } else {
      return [];
    }
  }, [questionsAnswersAllData]);

  return (
    <AXCard
      propsSize="lg"
      propsHeaderClassName="ax-pt-2 ax-pb-0"
      propsBodyClassName="ax-py-0 ax-divide-y ax-divide-gray-300"
      propsHeader={
        <div className="ax-flex ax-items-center ax-gap-1">
          <h3 className="ax-text-md ax-font-semibold ax-title-border ax-title-border-primary" tabIndex={0}>
            Questions & Answers
          </h3>
          <div className="ax-flex ax-items-center ax-ms-auto">
            <Link to={KEYS_ROUTER.QUESTION_AND_ANSWERS} className="ax-text-xs ax-font-semibold ax-text-primary hover:ax-underline">View All</Link>
          </div>
        </div>
      }
      propsBody={
        filteredQuestionsAnswers.length > 0 ? (
          filteredQuestionsAnswers.map((item: I_QuestionAndAnswers) => (
            <div key={item.id} className="ax-flex ax-flex-col ax-py-3">
              <h2 className="ax-line-clamp-1 ax-text-sm ax-font-semibold ax-text-primary">
                {item.question}
              </h2>
              <div
                className="ax-line-clamp-3 ax-text-break ax-text-sm ax-font-normal"
                dangerouslySetInnerHTML={{ __html: item.answer }}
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

export default CardQuestionsAnswers;