export const CACHE_KEYS_TAN_STACK = {
    ANNOUNCEMENTS: {
        ALL: 'announcements:all',
        BY_ID:(id:string) => `announcements:${id}`
    },
    KNOWLEDGE_ARTICLES: {
        ALL: 'knowledge-articles:all',
        BY_ID:(id:string) => `knowledge-articles:${id}`
    },
    QUESTION_AND_ANSWERS: {
        ALL: 'question-answers:all',
        BY_ID:(id:string) => `question-answers:${id}`
    },
}