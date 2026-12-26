export const KEYS_CACHE_TAN_STACK = {
    USER_MANAGEMENT: {
        USER: {
            ALL: 'user:all',
            BY_ID: (id: string) => `user:${id}`
        },
    },
    CONTENT_MANAGEMENT: {
        ANNOUNCEMENT: {
            ALL: 'announcement:all',
            BY_ID: (id: string) => `announcement:${id}`
        },
        CALENDAR: {
            ALL: 'calendar:all',
            BY_ID: (id: string) => `calendar:${id}`
        },
        KNOWLEDGE_ARTICLE: {
            ALL: 'knowledge_article:all',
            BY_ID: (id: string) => `knowledge_article:${id}`
        },
        QUESTION_AND_ANSWER: {
            ALL: 'question_and_answer:all',
            BY_ID: (id: string) => `question_and_answer:${id}`
        },
        QUICK_LINK: {
            ALL: 'quick_link:all',
            BY_ID: (id: string) => `quick_link:${id}`
        },
        POINT_OF_CONTACT: {
            ALL: 'point_of_contact:all',
            BY_ID: (id: string) => `point_of_contact:${id}`
        },
        POLICY_MEMO_AND_GUIDELINE: {
            ALL: 'policy_memos_and_guideline:all',
            BY_ID: (id: string) => `policy_memos_and_guideline:${id}`
        },
    }
}