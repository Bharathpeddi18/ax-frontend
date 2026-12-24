export const KEYS_CACHE_TAN_STACK = {
    ANNOUNCEMENTS: {
        ALL: 'announcements:all',
        BY_ID:(id:string) => `announcements:${id}`
    },
    CALENDAR: {
        ALL: 'calendar:all',
        BY_ID:(id:string) => `calendar:${id}`
    },
    KNOWLEDGE_ARTICLES: {
        ALL: 'knowledge_articles:all',
        BY_ID:(id:string) => `knowledge_articles:${id}`
    },
    QUESTION_AND_ANSWERS: {
        ALL: 'question_and_answers:all',
        BY_ID:(id:string) => `question_and_answers:${id}`
    },
    QUICK_LINKS: {
        ALL: 'quick_links:all',
        BY_ID:(id:string) => `quick_links:${id}`
    },
    POINT_OF_CONTACTS: {
        ALL: 'point_of_contacts:all',
        BY_ID:(id:string) => `point_of_contacts:${id}`
    },
    POLICY_MEMOS_AND_GUIDELINES: {
        ALL: 'policy_memos_and_guidelines:all',
        BY_ID:(id:string) => `policy_memos_and_guidelines:${id}`
    },
}