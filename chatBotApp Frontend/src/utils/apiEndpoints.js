const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
  },

  USER: {
    ME: "/user/me",
    UPDATE: "/user",
    DELETE: "/user",
  },

  CONVERSATION: {
    GET_ALL: "/conversations/user",
    CREATE: "/conversations",
    GET_BY_ID: (id) => `/conversations/${id}`,
    UPDATE: (id) => `/conversations/${id}`,
    DELETE: (id) => `/conversations/${id}`,
  },

  MESSAGE: {
    GET_ALL: (conversationId) => `/message/conversation/${conversationId}`,

    CREATE: (conversationId) => `/message/${conversationId}`,

    UPDATE: (id) => `/message/${id}`,

    DELETE: (id) => `/message/${id}`,
  },

  CHAT: {
    SEND: (conversationId) => `/chat/${conversationId}`,
  },
};

export default API_ENDPOINTS;
