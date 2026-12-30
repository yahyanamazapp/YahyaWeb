(function () {
  'use strict';

  var CFG = window.YAHYA_SOCIAL_CONFIG || {};
  var LOCAL_KEY = 'yahyaSocialConfig';
  var ACCOUNTS_KEY = 'yahyaSocialAccounts';
  var SHARE_FALLBACK_KEY = 'yahyaCommunityShare';
  var NOTIF_SEEN_KEY = 'yahyaSocialNotifSeen';
  var BOOKMARKS_KEY = 'yahyaSocialBookmarks';
  var THEME_KEY = 'yahyaSocialTheme';
  var PAGE_LIMIT = 20;
  var VIDEO_MAX_SECONDS = 60;
  var VIDEO_MAX_BYTES = 30 * 1024 * 1024;
  var VIDEO_SOURCE_MAX_BYTES = 300 * 1024 * 1024;
  var VOICE_MAX_SECONDS = 60;
  var VOICE_PREFIX = '[[voice]]';
  var FORWARD_PREFIX = '[[forward]]';
  var PHOTO_PREFIX = '[[photo]]';
  var EDIT_PREFIX = '[[edit]]';
  var PIN_MSG_PREFIX = '[[pinmsg]]';
  var UNPIN_MSG_PREFIX = '[[unpinmsg]]';
  var EDITED_MARK = '[[edited]]';
  var PIN_COMMENT_PREFIX = '[[pinpost]]';
  var REACTION_PREFIX = '[[reaction]]';
  var REACTION_EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
  var POLL_MARK = '\n[[poll]]';
  var POLL_VOTE_PREFIX = '[[pollvote]]';
  var COMMENT_LIKE_PREFIX = '[[clike]]';
  var COMMENT_REPLY_PREFIX = '[[reply]]';
  var STORY_PREFIX = '[[story]]';
  var STORY_LIKE_PREFIX = '[[storylike]]';
  var HIGHLIGHT_PREFIX = '[[highlight]]';
  var STORY_TTL_MS = 24 * 60 * 60 * 1000;
  var STORY_DURATION_MS = 5000;
  var STORY_MAX_TEXT = 200;
  var HIGHLIGHT_TITLE_MAX = 30;
  var MAX_HIGHLIGHT_ITEMS = 8;
  var GROUP_PREFIX = '[[group]]';
  var GROUP_MEMBER_PREFIX = '[[gmember]]';
  var GROUP_LEAVE_PREFIX = '[[gleave]]';
  var GROUP_MSG_PREFIX = '[[gmsg]]';
  var GROUP_TEXT_MAX = 980;
  var MESSAGE_REPLY_MARK = '\n[[replymsg]]';
  var PHOTO_MARK = '\n[[photos]]';
  var MAX_PHOTOS = 4;
  var MAX_CHAT_PHOTOS = 4;
  var CHAT_DRAFTS_KEY = 'yahyaSocialChatDrafts';
  var DM_FOLLOWING_MARK = '\n[[dm:following]]';
  var STORY_CLOSE_MARK = '\n[[close:';
  var CLOSE_FRIENDS_KEY = 'yahyaSocialCloseFriends';
  var MUTE_KEY = 'yahyaSocialMuted';
  var GROUP_SEEN_KEY = 'yahyaSocialGroupSeen';
  var REC_POSTS_POOL = 100;
  var REC_POSTS_LIMIT = 20;
  var VISIT_REASON = '[[visit]]';
  var VISIT_KEY = 'yahyaSocialVisit';

  var ICON = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    heartFilled: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    comment: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v6A2.5 2.5 0 0 1 17 15h-5.6l-3.8 3v-3H7a2.5 2.5 0 0 1-2.5-2.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    repost: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 10.4 5-3.2v9.6l-5-3.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor"/><path d="m5 17 4.6-4.2 3.2 2.8 2.5-2.2L19.5 17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H11l-4.4 3.4a.6.6 0 0 1-1-.5V16H6.5A2.5 2.5 0 0 1 4 13.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-4.5 16-3.6-6.2L4 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3.5" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-3 0h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    micStop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5.5" width="3.5" height="13" rx="1.2" fill="currentColor"/><rect x="13.5" y="5.5" width="3.5" height="13" rx="1.2" fill="currentColor"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h10a1 1 0 0 1 1 1v14l-6-3.6-6 3.6v-14a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    bookmarkFilled: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h10a1 1 0 0 1 1 1v14l-6-3.6-6 3.6v-14a1 1 0 0 1 1-1Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 2 15 22l-4-9-9-4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.3 17.5h11.4l-1.3-1.8v-4.2a4.4 4.4 0 0 0-8.8 0v4.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 19.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    bellOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.3 17.5h11.4l-1.3-1.8v-4.2a4.4 4.4 0 0 0-8.8 0v4.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 19.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4.5 4.5l15 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l-1 5 4 3v2H6v-2l4-3-1-5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 13v7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    reply: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7 4 12l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12h8.5a5.5 5.5 0 0 1 5.5 5.5V18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l.8 12.2a1.5 1.5 0 0 0 1.5 1.3h6.4a1.5 1.5 0 0 0 1.5-1.3L17.5 7M10 10.5v6.5M14 10.5v6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5h4l10-10a2.1 2.1 0 0 0-3-3l-10 10v3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="m13.8 8.2 2.6 2.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 20V4.5M6 5h9.5l-1.8 3.4 1.8 3.4H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 1 0-5.7l2.3-2.3a4 4 0 0 1 5.7 5.7l-1.2 1.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14 10a4 4 0 0 1 0 5.7l-2.3 2.3a4 4 0 0 1-5.7-5.7l1.2-1.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3.5 3 10.7l6 2.2 2.2 6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="m9 12.9 12-9.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.6a8 8 0 0 1-11.6 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.2 8.7c.7 2.8 2.6 4.7 5.4 5.4l1.2-1.4 1.8.9c-.3 1.6-1.6 2.1-3.1 1.8-2.9-.6-5.1-2.8-5.7-5.7-.3-1.5.2-2.8 1.8-3.1l.9 1.8Z" fill="currentColor"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="7" r="1.1" fill="currentColor"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9.3v5.4l4.5-2.7Z" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4v10.2a3.8 3.8 0 1 1-3.8-3.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14 4.5c.6 2.4 2.2 3.8 4.5 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    vk: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="currentColor">VK</text></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 12h16M12 4c2.4 2.2 3.6 4.9 3.6 8s-1.2 5.8-3.6 8c-2.4-2.2-3.6-4.9-3.6-8S9.6 6.2 12 4Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  };

  var PROFILE_LINKS_MARK = '[[links]]';
  var MAX_PROFILE_LINKS = 6;
  var PROFILE_LINK_SERVICES = [
    { id: 'tg', name: 'Telegram', hint: 'https://t.me/username', icon: ICON.telegram },
    { id: 'wa', name: 'WhatsApp', hint: 'https://wa.me/username', icon: ICON.whatsapp },
    { id: 'ig', name: 'Instagram', hint: 'https://instagram.com/username', icon: ICON.instagram },
    { id: 'yt', name: 'YouTube', hint: 'https://youtube.com/@channel', icon: ICON.youtube },
    { id: 'tt', name: 'TikTok', hint: 'https://tiktok.com/@username', icon: ICON.tiktok },
    { id: 'vk', name: 'VK', hint: 'https://vk.com/username', icon: ICON.vk },
    { id: 'site', name: 'Сайт', hint: 'https://example.com', icon: ICON.globe }
  ];

  function trackGoal(name, params) {
    if (window.YahyaAnalytics && typeof window.YahyaAnalytics.goal === 'function') {
      window.YahyaAnalytics.goal(name, params);
    }
  }

  var sb = null;
  var session = null;
  var me = null;
  var config = null;
  var pendingCommunity = null;
  var voiceRecorder = null;
  var voiceStream = null;
  var voiceChunks = [];
  var voiceTimer = null;
  var voiceStartedAt = 0;
  var voiceStartedConv = null;
  var voiceStartedGroup = false;
  var voiceStartedReply = null;
  var voiceStarting = false;
  var voiceAudio = null;
  var voiceAudioId = null;
  var pendingPostFocus = null;
  var lastPostTapId = null;
  var lastPostTapAt = 0;
  var postEditBusy = false;
  var lpTimer = null;
  var lpMsgId = null;
  var lpX = 0;
  var lpY = 0;
  var reactionBusy = false;
  var deleteMessageBusy = false;
  var editMessageBusy = false;
  var chatPhotoTarget = null;
  var chatPhotoBusy = false;
  var chatLongPressUntil = 0;
  var chatUnreadDivider = null;
  var groupUnreadDivider = null;
  var chatPinned = null;
  var groupPinned = null;
  var pinMessageBusy = false;
  var chatSearchOpen = false;
  var chatSearchQuery = '';
  var chatSearchMatches = [];
  var chatSearchIndex = -1;
  var photoViewerUrls = [];
  var photoViewerIndex = 0;
  var mentionTimer = null;
  var mentionSeq = 0;
  var mentionInputId = null;
  var mentionStart = 0;
  var mentionEnd = 0;
  var mentionCache = {};
  var searchTimer = null;
  var pollBusy = false;
  var commentLikeBusy = {};
  var pinBusy = false;
  var storyTimer = null;
  var storyDeadline = 0;
  var storyRemaining = STORY_DURATION_MS;
  var highlightTimer = null;
  var storyReplyBusy = false;
  var storyLikeBusy = {};
  var groupLeaveBusy = false;
  var groupMembersSeq = 0;
  var groupMembersSheet = null;
  var groupAddSheet = null;
  var groupMemberBusy = false;
  var storySwipe = null;
  var storySwipeGuardUntil = 0;
  var storySwipeResetTimer = null;
  var storySwipeCloseTimer = null;
  var forwardPostId = null;
  var forwardPeople = {};
  var forwardSeq = 0;
  var forwardBusy = false;
  var pageSwipe = null;
  var communityHistoryGuard = false;
  var chatsSearchTimer = null;
  var pendingChatFocus = null;
  var pendingGroupFocus = null;
  var chatFocusAnchor = null;
  var groupFocusAnchor = null;
  var profileLinkDraft = null;

  var state = {
    ready: false,
    view: 'setup',
    theme: 'yahya',
    authMode: 'signin',
    authForm: { email: '', password: '', nick: '', name: '', consent: false },
    authBusy: false,
    signupGender: '',
    justSignedUp: false,
    recoveryMode: false,
    composeText: '',
    composeImages: [],
    composeVideo: null,
    composePoll: null,
    composeBusy: false,
    feed: [],
    feedBusy: false,
    feedLoaded: false,
    feedDone: false,
    stories: [],
    storiesLoaded: false,
    storiesBusy: false,
    storiesSeq: 0,
    storyCreate: null,
    storyText: '',
    storyViewer: null,
    highlightsByUser: {},
    highlightOwnerId: null,
    highlightSelected: null,
    highlightIndex: 0,
    highlightEditor: null,
    highlightPickStory: null,
    closePeople: [],
    closePeopleLoaded: false,
    chatsPromise: null,
    groupsPromise: null,
    commentsOpen: {},
    commentReply: {},
    comments: {},
    follows: {},
    followers: {},
    blocked: {},
    people: [],
    peopleQuery: '',
    peopleBusy: false,
    peopleLoaded: false,
    peopleSeq: 0,
    recs: [],
    recsLoaded: false,
    recsBusy: false,
    recsSeq: 0,
    recPosts: [],
    recPostsLoaded: false,
    chats: [],
    chatsBusy: false,
    chatsLoaded: false,
    chatsQuery: '',
    chatsSearchBusy: false,
    chatsSearchLoaded: true,
    chatsSearchSeq: 0,
    chatsSearchChats: [],
    chatsSearchMessages: [],
    groups: [],
    groupsLoaded: false,
    groupsBusy: false,
    groupCreate: null,
    activeGroupId: null,
    activeGroup: null,
    groupMessages: [],
    groupReactions: {},
    groupMessagesSig: '',
    groupSending: false,
    activeChatId: null,
    chatOther: null,
    messages: [],
    chatSending: false,
    chatTimer: null,
    messagesSig: '',
    reactions: {},
    chatReply: null,
    voiceRecording: false,
    voiceSending: false,
    profilePosts: [],
    profilePostsBusy: false,
    profilePostsLoaded: false,
    profileEdit: false,
    meBusy: false,
    prevView: 'feed',
    user: null,
    userId: null,
    userPosts: [],
    userPostsBusy: false,
    userPostsLoaded: false,
    pickTarget: null,
    addingAccount: false,
    prevAccountId: null,
    followRequests: [],
    myCounts: null,
    userCounts: null,
    notifications: [],
    notificationsLoaded: false,
    notificationsBusy: false,
    notifSeq: 0,
    notifFilter: 'all',
    notifUnread: {},
    bookmarkIds: [],
    bookmarks: [],
    bookmarksLoaded: false,
    bookmarksBusy: false,
    bookmarksQuery: '',
    searchQuery: '',
    searchTab: 'posts',
    searchPosts: [],
    searchPeople: [],
    searchBusy: false,
    searchLoaded: true,
    searchSeq: 0,
    admin: { section: 'stats', loaded: {}, busy: false, stats: null, reports: [], posts: [], people: [], messages: [] }
  };

  // MARK: - Helpers

  function $(id) {
    return document.getElementById(id);
  }

  function val(id) {
    var el = $(id);
    return el ? el.value : '';
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function newId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  var toastTimer = null;

  function toast(message) {
    var el = $('socialToast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function genderLabel(g) {
    return g === 'f' ? 'Женщина' : 'Мужчина';
  }

  function visibilityLabel(v) {
    if (v === 'men') return 'только мужчины';
    if (v === 'women') return 'только женщины';
    if (v === 'followers') return 'только подписчики';
    return 'все';
  }

  function readTheme() {
    try {
      var t = localStorage.getItem(THEME_KEY);
      return t === 'dark' || t === 'light' ? t : 'yahya';
    } catch (e) {
      return 'yahya';
    }
  }

  function applyTheme(theme) {
    var t = theme === 'dark' || theme === 'light' ? theme : 'yahya';
    state.theme = t;
    document.documentElement.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f4f5f7' : (t === 'dark' ? '#0b0c0e' : '#05150f'));
    return t;
  }

  function setTheme(theme) {
    var t = applyTheme(theme);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    if (state.view === 'settings') render();
  }

  function timeAgo(iso) {
    if (!iso) return '';
    var t = new Date(iso).getTime();
    if (!t) return '';
    var diff = Math.max(0, Date.now() - t);
    var m = Math.floor(diff / 60000);
    if (m < 1) return 'только что';
    if (m < 60) return m + ' мин';
    var h = Math.floor(m / 60);
    if (h < 24) return h + ' ч';
    var d = Math.floor(h / 24);
    if (d === 1) return 'вчера';
    if (d < 7) return d + ' дн';
    var date = new Date(t);
    try {
      return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
    } catch (err) {
      return pad2(date.getDate()) + '.' + pad2(date.getMonth() + 1);
    }
  }

  function timeShort(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (!d.getTime()) return '';
    var now = new Date();
    if (d.toDateString() === now.toDateString()) return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1);
  }

  function chatTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (!d.getTime()) return '';
    var now = new Date();
    var hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    if (d.toDateString() === now.toDateString()) return hm;
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + ' ' + hm;
  }

  function avatarHtml(profile, size) {
    var p = profile || {};
    var cls = 'avatar avatar-' + (size || 'sm') + ' ' + (p.gender === 'f' ? 'avatar-f' : 'avatar-m');
    if (p.avatar_url) {
      return '<span class="' + cls + '"><img src="' + esc(p.avatar_url) + '" alt="" loading="lazy"></span>';
    }
    var letter = String(p.name || p.nick || '?').trim().charAt(0).toUpperCase();
    return '<span class="' + cls + '">' + esc(letter) + '</span>';
  }

  // MARK: - Config

  function currentLocalConfig() {
    try {
      var saved = JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null');
      if (saved && saved.url && saved.key) return saved;
    } catch (err) {}
    return null;
  }

  function readConfig() {
    var url = String(CFG.url || '').trim();
    var key = String(CFG.key || '').trim();
    if (!url || !key) {
      var saved = currentLocalConfig();
      if (saved) { url = String(saved.url).trim(); key = String(saved.key).trim(); }
    }
    if (!url || !key) return null;
    return { url: url.replace(/\/+$/, ''), key: key };
  }

  function saveSetup() {
    var url = val('setupUrl').trim();
    var key = val('setupKey').trim();
    if (!/^https:\/\/\S+$/i.test(url)) {
      toast('Адрес должен начинаться с https://');
      return;
    }
    if (!key) {
      toast('Вставьте anon public key');
      return;
    }
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify({ url: url, key: key }));
    } catch (err) {}
    window.location.reload();
  }

  function copySchema() {
    fetch('supabase/schema.sql').then(function (res) {
      return res.text();
    }).then(function (text) {
      return copyText(text).then(function () {
        toast('SQL скопирован — вставьте его в SQL Editor');
      });
    }).catch(function () {
      toast('Не удалось скопировать');
    });
  }

  // MARK: - Auth

  function authErrorText(error) {
    var msg = error && error.message ? String(error.message) : '';
    var code = error && error.code ? String(error.code) : '';
    if (/invalid login credentials/i.test(msg)) return 'Неверная почта или пароль';
    if (/email not confirmed/i.test(msg)) return 'Почта не подтверждена — проверьте письмо';
    if (/user already registered/i.test(msg)) return 'Эта почта уже зарегистрирована';
    if (/password/i.test(msg) && /(at least|short)/i.test(msg)) return 'Пароль слишком короткий (минимум 6 символов)';
    if (/rate limit|too many/i.test(msg) || code === 'over_email_send_rate_limit') return 'Слишком много попыток. Попробуйте через несколько минут';
    if (/failed to fetch|network/i.test(msg)) return 'Нет связи с сервером';
    return msg || 'Что-то пошло не так';
  }

  function writeErrorText(error, fallback) {
    var msg = error && error.message ? String(error.message) : '';
    var code = error && error.code ? String(error.code) : '';
    if (code === 'PT429' || /Слишком много запросов/.test(msg)) return 'Слишком много запросов — попробуйте через минуту';
    return fallback;
  }

  function showAuthError(msg) {
    var err = $('authError');
    var info = $('authInfo');
    if (err) { err.textContent = msg; err.hidden = false; }
    if (info) info.hidden = true;
  }

  function showAuthInfo(msg) {
    var err = $('authError');
    var info = $('authInfo');
    if (info) { info.textContent = msg; info.hidden = false; }
    if (err) err.hidden = true;
  }

  function submitAuth() {
    var email = val('authEmail').trim();
    var password = val('authPassword');
    if (!email || !password) {
      showAuthError('Введите почту и пароль');
      return;
    }
    if (state.authBusy) return;
    if (state.authMode === 'signin') {
      state.authBusy = true;
      sb.auth.signInWithPassword({ email: email, password: password }).then(function (res) {
        state.authBusy = false;
        if (res.error) { showAuthError(authErrorText(res.error)); return; }
        if (res.data && res.data.session && !session) startSession(res.data.session);
      }).catch(function () {
        state.authBusy = false;
        showAuthError('Нет связи с сервером');
      });
      return;
    }
    var nick = val('authNick').trim();
    if (!/^[A-Za-z0-9_.]{3,24}$/.test(nick)) {
      showAuthError('Ник: от 3 до 24 символов, латиница, цифры, _ и .');
      return;
    }
    if (password.length < 6) {
      showAuthError('Пароль должен быть не короче 6 символов');
      return;
    }
    if (!state.signupGender) {
      showAuthError('Выберите пол');
      return;
    }
    if (!state.authForm.consent) {
      showAuthError('Подтвердите согласие на обработку персональных данных');
      return;
    }
    var name = String(state.authForm.name || '').trim();
    state.authBusy = true;
    sb.rpc('social_nick_taken', { nick_to_check: nick }).then(function (res) {
      if (res.error) throw res.error;
      if (res.data) {
        state.authBusy = false;
        showAuthError('Этот ник уже занят');
        return null;
      }
      return sb.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            nick: nick,
            name: name,
            gender: state.signupGender,
            consent: true,
            consent_at: new Date().toISOString(),
            consent_version: '2026-12-28'
          }
        }
      });
    }).then(function (res) {
      if (!res) return;
      state.authBusy = false;
      if (res.error) { showAuthError(authErrorText(res.error)); return; }
      trackGoal('registration', { method: 'email' });
      if (res.data && res.data.session) {
        state.justSignedUp = true;
        if (!session) startSession(res.data.session);
        toast('Аккаунт создан — добро пожаловать в Бадр!');
        return;
      }
      state.authMode = 'signin';
      state.authForm.email = email;
      state.authForm.password = '';
      state.authForm.nick = '';
      state.authForm.name = '';
      state.authForm.consent = false;
      render();
      showAuthInfo('Аккаунт создан! Мы отправили письмо на ' + email + ' — подтвердите почту и войдите.');
    }).catch(function (err) {
      state.authBusy = false;
      var msg = err && err.message ? err.message : 'Нет связи с сервером';
      if (/duplicate key/i.test(msg)) showAuthError('Этот ник уже занят');
      else if (/database error/i.test(msg)) showAuthError('Не удалось создать аккаунт. Попробуйте другой ник.');
      else showAuthError(authErrorText(err));
    });
  }

  function forgotPassword() {
    var email = val('authEmail').trim();
    if (!email) {
      showAuthError('Введите почту, на которую зарегистрированы');
      return;
    }
    sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }).then(function (res) {
      if (res.error) showAuthError(authErrorText(res.error));
      else showAuthInfo('Письмо для смены пароля отправлено на ' + email);
    }).catch(function () {
      showAuthError('Нет связи с сервером');
    });
  }

  function savePassword() {
    var pwd = val('recoverPassword');
    var err = $('recoverError');
    if (pwd.length < 6) {
      if (err) { err.textContent = 'Пароль должен быть не короче 6 символов'; err.hidden = false; }
      return;
    }
    sb.auth.updateUser({ password: pwd }).then(function (res) {
      if (res.error) {
        if (err) { err.textContent = authErrorText(res.error); err.hidden = false; }
        return;
      }
      state.recoveryMode = false;
      toast('Пароль обновлён');
      if (session && !me) {
        startSession(session);
      } else if (!session) {
        sb.auth.getSession().then(function (r) {
          if (r.data && r.data.session) startSession(r.data.session);
          else { state.view = 'auth'; render(); }
        });
      } else {
        render();
      }
    }).catch(function () {
      if (err) { err.textContent = 'Нет связи с сервером'; err.hidden = false; }
    });
  }

  // MARK: - Session

  function loadMe() {
    var uid = session.user.id;
    return sb.from('social_profiles').select('*').eq('id', uid).maybeSingle().then(function (res) {
      if (res.data) { me = res.data; saveAccountSession(session, me); return true; }
      var md = session.user.user_metadata || {};
      var nick = String(md.nick || '').trim() || ('user_' + uid.replace(/-/g, '').slice(0, 8));
      var gender = md.gender === 'f' ? 'f' : 'm';
      return sb.from('social_profiles').insert({
        id: uid,
        nick: nick,
        name: String(md.name || '').slice(0, 60),
        gender: gender
      }).select().single().then(function (ins) {
        if (ins.data) { me = ins.data; saveAccountSession(session, me); return true; }
        toast(ins.error ? ('Не удалось загрузить профиль: ' + ins.error.message) : 'Не удалось загрузить профиль');
        return false;
      });
    }).catch(function () {
      toast('Нет связи с сервером');
      return false;
    });
  }

  function loadFollows() {
    if (!me) return Promise.resolve();
    var uid = me.id;
    var qFollowing = sb.from('social_follows').select('following_id, status').eq('follower_id', uid);
    var qFollowers = sb.from('social_follows').select('follower_id').eq('following_id', uid).eq('status', 'accepted');
    return Promise.all([qFollowing, qFollowers]).then(function (out) {
      var next = {};
      ((out[0] && out[0].data) || []).forEach(function (row) { next[row.following_id] = row.status || 'accepted'; });
      state.follows = next;
      var followers = {};
      ((out[1] && out[1].data) || []).forEach(function (row) {
        if (row && row.follower_id) followers[row.follower_id] = true;
      });
      state.followers = followers;
    }).catch(function () {});
  }

  function profileLinkService(id) {
    for (var i = 0; i < PROFILE_LINK_SERVICES.length; i++) {
      if (PROFILE_LINK_SERVICES[i].id === id) return PROFILE_LINK_SERVICES[i];
    }
    return null;
  }

  function normalizeProfileLinkUrl(raw) {
    var s = String(raw == null ? '' : raw).trim().slice(0, 300);
    if (!s) return '';
    if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = 'https://' + s;
    if (!/^https?:\/\//i.test(s)) return '';
    try {
      var u = new URL(s);
      if (!u.hostname) return '';
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
      return u.href;
    } catch (e) {
      return '';
    }
  }

  function parseProfileLinks(raw) {
    var s = String(raw == null ? '' : raw);
    var idx = s.indexOf(PROFILE_LINKS_MARK);
    if (idx === -1) return [];
    var arr = null;
    try { arr = JSON.parse(s.slice(idx + PROFILE_LINKS_MARK.length)); } catch (e) { return []; }
    if (!Array.isArray(arr)) return [];
    var out = [];
    for (var i = 0; i < arr.length && out.length < MAX_PROFILE_LINKS; i++) {
      var item = arr[i];
      if (!Array.isArray(item) || item.length < 2) continue;
      var k = typeof item[0] === 'string' ? item[0] : '';
      var label = '';
      var rawUrl = '';
      if (item.length >= 3) {
        label = typeof item[1] === 'string' ? item[1] : '';
        rawUrl = item[2];
      } else {
        rawUrl = item[1];
      }
      var svc = profileLinkService(k);
      var url = normalizeProfileLinkUrl(rawUrl);
      if (!url) continue;
      if (!label && svc) label = svc.name;
      label = String(label || '').trim().slice(0, 30);
      if (!label) continue;
      out.push({ k: svc ? svc.id : '', l: label, u: url });
    }
    return out;
  }

  function serializeProfileLinks(links) {
    var out = [];
    if (!Array.isArray(links)) return out;
    for (var i = 0; i < links.length && out.length < MAX_PROFILE_LINKS; i++) {
      var link = links[i];
      if (!link) continue;
      var svc = profileLinkService(link.k);
      var label = String(link.l || '').trim().slice(0, 30);
      if (!label && svc) label = svc.name;
      var url = normalizeProfileLinkUrl(link.u);
      if (!label || !url) continue;
      if (svc && label === svc.name) out.push([svc.id, url]);
      else out.push([svc ? svc.id : '', label, url]);
    }
    return out;
  }

  function profileLinksSuffix(links) {
    var arr = serializeProfileLinks(links);
    if (!arr.length) return '';
    return PROFILE_LINKS_MARK + JSON.stringify(arr);
  }

  function parseProfileBio(raw) {
    var s = String(raw == null ? '' : raw);
    var li = s.indexOf(PROFILE_LINKS_MARK);
    if (li !== -1) s = s.slice(0, li);
    var idx = s.indexOf(DM_FOLLOWING_MARK);
    return idx === -1 ? s : s.slice(0, idx);
  }

  function composeProfileBio(bioText, followingDm, links) {
    var base = String(bioText == null ? '' : bioText).replace(/\s+$/, '');
    var suffix = (followingDm ? DM_FOLLOWING_MARK : '') + profileLinksSuffix(links);
    var room = Math.max(0, 400 - suffix.length);
    if (base.length > room) base = base.slice(0, room).replace(/\s+$/, '');
    return base + suffix;
  }

  function profileBioExtraLen(followingDm, links) {
    return (followingDm ? DM_FOLLOWING_MARK.length : 0) + profileLinksSuffix(links).length;
  }

  function dmPolicyOf(profile) {
    if (!profile) return 'all';
    if (String(profile.bio || '').indexOf(DM_FOLLOWING_MARK) !== -1) return 'following';
    return profile.dm_policy || 'all';
  }

  function setDmPolicy(next) {
    if (!me || !next) return;
    var current = dmPolicyOf(me);
    if (next === current) return;
    var cleanBio = parseProfileBio(me.bio);
    var links = parseProfileLinks(me.bio);
    var patch = { dm_policy: next === 'following' ? 'all' : next };
    var nextBio = composeProfileBio(cleanBio, next === 'following', links);
    if (nextBio !== me.bio) patch.bio = nextBio;
    updateMe(patch, 'Настройка сохранена');
  }

  function canSeePostAuthor(author) {
    if (!author || !author.id || !me) return true;
    if (author.id === me.id || isStaff()) return true;
    if (!author.is_private) return true;
    return state.follows[author.id] === 'accepted';
  }

  function filterVisiblePosts(posts) {
    return (posts || []).filter(function (p) {
      if (!p) return false;
      if (!canSeePostAuthor(p.author)) return false;
      if (p.repostOf && !canSeePostAuthor(p.repostAuthor)) return false;
      return true;
    });
  }

  function loadMutualProfiles() {
    if (!me) return Promise.resolve([]);
    var uid = me.id;
    var qFollowing = sb.from('social_follows')
      .select('following_id')
      .eq('follower_id', uid)
      .eq('status', 'accepted')
      .limit(500);
    var qFollowers = sb.from('social_follows')
      .select('follower_id')
      .eq('following_id', uid)
      .eq('status', 'accepted')
      .limit(500);
    return Promise.all([qFollowing, qFollowers]).then(function (out) {
      var following = {};
      ((out[0] && out[0].data) || []).forEach(function (row) {
        if (row && row.following_id) following[row.following_id] = true;
      });
      var ids = [];
      var seen = {};
      ((out[1] && out[1].data) || []).forEach(function (row) {
        var id = row && row.follower_id;
        if (!id || id === uid || !following[id] || seen[id]) return;
        if (state.blocked && state.blocked[id]) return;
        seen[id] = true;
        ids.push(id);
      });
      if (!ids.length) return [];
      return sb.from('social_profiles')
        .select('id, nick, name, gender, avatar_url')
        .in('id', ids.slice(0, 200))
        .order('nick', { ascending: true })
        .limit(200)
        .then(function (res) {
          if (!res || res.error) return [];
          return (res.data || []).filter(function (p) {
            return p && p.id && p.id !== uid && !(state.blocked && state.blocked[p.id]);
          });
        });
    }).catch(function () { return []; });
  }

  function loadFollowRequests() {
    if (!me) return Promise.resolve();
    return sb.from('social_follows')
      .select('follower_id, created_at')
      .eq('following_id', me.id)
      .eq('status', 'pending')
      .then(function (res) {
        state.followRequests = res.error ? [] : (res.data || []);
      }).catch(function () {});
  }

  function loadMyCounts() {
    if (!me) return Promise.resolve();
    return sb.rpc('social_follow_counts', { user_id: me.id }).then(function (res) {
      if (!res.error && res.data && res.data[0]) state.myCounts = res.data[0];
    }).catch(function () {});
  }

  function loadUserCounts(userId) {
    sb.rpc('social_follow_counts', { user_id: userId }).then(function (res) {
      if (!res.error && res.data && res.data[0] && state.view === 'user' && state.userId === userId) {
        state.userCounts = res.data[0];
        render();
      }
    }).catch(function () {});
  }

  function loadBlocks() {
    return sb.from('social_blocks').select('blocked_id').eq('blocker_id', me.id).then(function (res) {
      var next = {};
      (res.data || []).forEach(function (row) { next[row.blocked_id] = true; });
      state.blocked = next;
    }).catch(function () {});
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function localDayStartTs(daysAgo) {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (daysAgo || 0));
    return d.getTime();
  }

  function logVisit() {
    if (!me) return;
    var key = VISIT_KEY + ':' + me.id;
    var day = todayKey();
    try {
      if (localStorage.getItem(key) === day) return;
      localStorage.setItem(key, day);
    } catch (err) {}
    sb.from('social_reports').insert({
      reporter_id: me.id,
      target_kind: 'profile',
      target_id: me.id,
      reason: VISIT_REASON
    }).then(function (res) {
      if (res && res.error) {
        try { localStorage.removeItem(key); } catch (err) {}
      }
    }).catch(function () {
      try { localStorage.removeItem(key); } catch (err) {}
    });
  }

  function startSession(sess) {
    if (!sess || !sess.user) return;
    if (session && session.user && session.user.id === sess.user.id && me) {
      session = sess;
      return;
    }
    session = sess;
    state.ready = false;
    state.view = 'feed';
    state.authForm = { email: '', password: '', nick: '', name: '', consent: false };
    render();
    loadMe().then(function (ok) {
      state.ready = true;
      if (!ok) { render(); return; }
      state.addingAccount = false;
      state.prevAccountId = null;
      state.bookmarkIds = readBookmarkIds(me.id);
      logVisit();
      Promise.all([loadFollows(), loadBlocks(), loadFollowRequests(), loadMyCounts()]).then(function () {
        var applied = applyPendingCommunity();
        render();
        loadFeed(true);
        loadNotifications(false);
        if (applied) {
          toast('Карточка из Яхья добавлена — нажмите «Опубликовать»');
          setTimeout(function () {
            var ta = $('composeText');
            if (ta && ta.scrollIntoView) ta.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }, 60);
        }
      });
    });
  }

  function resetUserState() {
    stopChatPolling();
    communityHistoryGuard = false;
    state.justSignedUp = false;
    state.feed = [];
    state.feedBusy = false;
    state.feedLoaded = false;
    state.feedDone = false;
    state.stories = [];
    state.storiesLoaded = false;
    state.storiesBusy = false;
    state.storiesSeq = 0;
    resetStoryCreate();
    hideStoryViewer();
    closePhotoViewer();
    stopHighlightTimer();
    resetHighlightSheets();
    state.highlightsByUser = {};
    state.highlightOwnerId = null;
    state.highlightSelected = null;
    state.highlightIndex = 0;
    state.closePeople = [];
    state.closePeopleLoaded = false;
    state.chatsPromise = null;
    state.groupsPromise = null;
    storyLikeBusy = {};
    storyReplyBusy = false;
    state.commentsOpen = {};
    state.commentReply = {};
    state.comments = {};
    commentLikeBusy = {};
    state.people = [];
    state.peopleQuery = '';
    state.peopleBusy = false;
    state.peopleLoaded = false;
    state.peopleSeq = 0;
    state.recs = [];
    state.recsLoaded = false;
    state.recsBusy = false;
    state.recsSeq = 0;
    state.recPosts = [];
    state.recPostsLoaded = false;
    if (onInput.peopleTimer) {
      clearTimeout(onInput.peopleTimer);
      onInput.peopleTimer = null;
    }
    state.chats = [];
    state.chatsBusy = false;
    state.chatsLoaded = false;
    state.chatsQuery = '';
    state.chatsSearchBusy = false;
    state.chatsSearchLoaded = true;
    state.chatsSearchSeq = 0;
    state.chatsSearchChats = [];
    state.chatsSearchMessages = [];
    if (chatsSearchTimer) {
      clearTimeout(chatsSearchTimer);
      chatsSearchTimer = null;
    }
    pendingChatFocus = null;
    pendingGroupFocus = null;
    chatFocusAnchor = null;
    groupFocusAnchor = null;
    state.chatReply = null;
    profileLinkDraft = null;
    state.groups = [];
    state.groupsLoaded = false;
    state.groupsBusy = false;
    state.groupCreate = null;
    state.activeGroupId = null;
    state.activeGroup = null;
    state.groupMessages = [];
    state.groupReactions = {};
    state.groupMessagesSig = '';
    state.groupSending = false;
    groupLeaveBusy = false;
    groupMembersSeq = 0;
    groupMembersSheet = null;
    groupAddSheet = null;
    groupMemberBusy = false;
    deleteMessageBusy = false;
    state.activeChatId = null;
    state.chatOther = null;
    state.messages = [];
    state.messagesSig = '';
    state.reactions = {};
    state.chatSending = false;
    state.profilePosts = [];
    state.profilePostsBusy = false;
    state.profilePostsLoaded = false;
    state.profileEdit = false;
    state.follows = {};
    state.followers = {};
    state.followRequests = [];
    state.myCounts = null;
    state.userCounts = null;
    state.blocked = {};
    state.user = null;
    state.userId = null;
    state.userPosts = [];
    state.userPostsBusy = false;
    state.userPostsLoaded = false;
    state.composeText = '';
    if (state.composeImages && state.composeImages.length) {
      state.composeImages.forEach(function (img) {
        if (img && img.url) {
          try { URL.revokeObjectURL(img.url); } catch (e) {}
        }
      });
    }
    state.composeImages = [];
    state.composeVideo = null;
    state.composePoll = null;
    state.composeBusy = false;
    pollBusy = false;
    state.voiceRecording = false;
    state.voiceSending = false;
    state.notifications = [];
    state.notificationsLoaded = false;
    state.notificationsBusy = false;
    state.notifSeq = 0;
    state.notifFilter = 'all';
    state.notifUnread = {};
    state.bookmarkIds = [];
    mentionCache = {};
    closeMentionSuggest();
    state.bookmarks = [];
    state.bookmarksLoaded = false;
    state.bookmarksBusy = false;
    state.bookmarksQuery = '';
    state.searchQuery = '';
    state.searchTab = 'posts';
    state.searchPosts = [];
    state.searchPeople = [];
    state.searchBusy = false;
    state.searchLoaded = true;
    state.searchSeq = 0;
    if (searchTimer) {
      clearTimeout(searchTimer);
      searchTimer = null;
    }
    pendingPostFocus = null;
    state.prevView = 'feed';
    state.admin = { section: 'stats', loaded: {}, busy: false, stats: null, reports: [], posts: [], people: [], messages: [] };
  }

  function endSession() {
    resetUserState();
    session = null;
    me = null;
    state.ready = true;
    state.view = 'auth';
    state.authMode = 'signin';
    state.authBusy = false;
    render();
  }

  // MARK: - Несколько аккаунтов на устройстве

  function readAccounts() {
    try {
      var list = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (err) {
      return [];
    }
  }

  function writeAccounts(list) {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
    } catch (err) {}
  }

  function saveAccountSession(sess, profile) {
    if (!sess || !sess.user) return;
    var list = readAccounts();
    var item = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === sess.user.id) item = list[i];
    }
    if (!item) {
      item = { id: sess.user.id, email: sess.user.email || '', nick: '', name: '', avatar_url: '', gender: 'm' };
      list.push(item);
    }
    item.email = sess.user.email || item.email || '';
    if (sess.access_token && sess.refresh_token) {
      item.session = { access_token: sess.access_token, refresh_token: sess.refresh_token };
    }
    if (profile) {
      item.nick = profile.nick || item.nick;
      item.name = profile.name || item.name;
      item.avatar_url = profile.avatar_url || item.avatar_url;
      item.gender = profile.gender || item.gender;
    }
    writeAccounts(list);
  }

  function findAccount(userId) {
    var list = readAccounts();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === userId) return list[i];
    }
    return null;
  }

  function removeAccount(userId) {
    var list = readAccounts().filter(function (a) { return a.id !== userId; });
    writeAccounts(list);
  }

  function syncAccountProfile() {
    if (session && me) saveAccountSession(session, me);
  }

  function openAccountsSheet() {
    var list = readAccounts();
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      var current = !!(me && a.id === me.id);
      html += '<button type="button" class="account-row' + (current ? ' current' : '') + '" data-act="' + (current ? 'accounts-noop' : 'switch-account') + '" data-id="' + esc(a.id) + '">' +
        avatarHtml({ nick: a.nick, name: a.name, gender: a.gender, avatar_url: a.avatar_url }, 'sm') +
        '<span class="account-text">' +
          '<span class="account-name">' + esc(a.name || a.nick || a.email || 'Аккаунт') + (current ? ' <span class="pill">Этот</span>' : '') + '</span>' +
          '<span class="account-sub">' + esc(a.nick ? '@' + a.nick : (a.email || '')) + '</span>' +
        '</span>' +
        (current ? '<span class="value">✓</span>' : '<span class="value">Войти ›</span>') +
      '</button>';
    }
    html += '<button type="button" class="settings-row" data-act="add-account"><span>Добавить аккаунт</span><span class="value">+</span></button>';
    openSheet('Аккаунты', html);
  }

  function switchAccount(userId, skipSaveCurrent) {
    var acc = findAccount(userId);
    if (!acc || !acc.session) {
      toast('Не удалось переключиться');
      return;
    }
    closeSheet();
    if (me && me.id === userId) return;
    var saveCurrent = function () {
      if (skipSaveCurrent) return Promise.resolve();
      return sb.auth.getSession().then(function (res) {
        var cur = res && res.data ? res.data.session : null;
        if (cur && cur.user && me && cur.user.id === me.id) saveAccountSession(cur, me);
      }).catch(function () {});
    };
    saveCurrent().then(function () {
      state.ready = false;
      state.view = 'feed';
      render();
      return sb.auth.setSession({ access_token: acc.session.access_token, refresh_token: acc.session.refresh_token });
    }).then(function (res) {
      if (!res || res.error || !res.data || !res.data.session) {
        state.ready = true;
        removeAccount(userId);
        resetUserState();
        session = null;
        me = null;
        state.view = 'auth';
        state.authMode = 'signin';
        toast('Сессия аккаунта устарела — войдите в него заново');
        render();
        return;
      }
      saveAccountSession(res.data.session, null);
      resetUserState();
      session = null;
      me = null;
      startSession(res.data.session);
    }).catch(function () {
      state.ready = true;
      toast('Не удалось переключиться');
      render();
    });
  }

  function startAddAccount() {
    closeSheet();
    if (!me) return;
    var prevId = me.id;
    sb.auth.getSession().then(function (res) {
      var cur = res && res.data ? res.data.session : null;
      if (cur && me) saveAccountSession(cur, me);
      state.prevAccountId = prevId;
      state.addingAccount = true;
      // Убираем текущий аккаунт из интерфейса, не завершая его сессию на сервере,
      // чтобы потом можно было вернуться к нему без входа по паролю.
      resetUserState();
      session = null;
      me = null;
      state.ready = true;
      state.view = 'auth';
      state.authMode = 'signin';
      state.authForm = { email: '', password: '', nick: '', name: '', consent: false };
      render();
    }).catch(function () {
      state.addingAccount = false;
      toast('Не удалось добавить аккаунт');
    });
  }

  function cancelAddAccount() {
    var backId = state.prevAccountId;
    state.addingAccount = false;
    state.prevAccountId = null;
    if (backId && findAccount(backId)) {
      switchAccount(backId, true);
    } else {
      state.view = 'auth';
      render();
    }
  }

  function logout() {
    stopChatPolling();
    closeSheet();
    state.addingAccount = false;
    state.prevAccountId = null;
    var uid = me ? me.id : null;
    if (uid) removeAccount(uid);
    var list = readAccounts();
    if (list.length) {
      switchAccount(list[0].id, true);
      return;
    }
    sb.auth.signOut({ scope: 'local' }).then(function () {
      endSession();
    }).catch(function () {
      endSession();
    });
  }

  // MARK: - Render

  function closeMentionSuggest() {
    if (mentionTimer) {
      clearTimeout(mentionTimer);
      mentionTimer = null;
    }
    mentionInputId = null;
    var box = $('mentionSuggest');
    if (box) box.hidden = true;
  }

  function render() {
    var root = $('socialView');
    if (!root) return;
    closeMentionSuggest();
    var tabbar = $('socialTabbar');
    var signedIn = !!(session && me && state.ready);
    updateBell(signedIn);
    if (tabbar) tabbar.hidden = !signedIn || state.view === 'chat' || state.view === 'group';
    var activeTab = '';
    if (state.view === 'feed') activeTab = 'feed';
    else if (state.view === 'people') activeTab = 'people';
    else if (state.view === 'chats' || state.view === 'chat' || state.view === 'group') activeTab = 'chats';
    else if (state.view === 'profile' || state.view === 'admin' || state.view === 'settings' || state.view === 'bookmarks' || state.view === 'highlights') activeTab = 'profile';
    else if (state.view === 'notifications' || state.view === 'search') {
      var pv = state.prevView;
      activeTab = pv === 'people' ? 'people' : (pv === 'chats' || pv === 'chat' || pv === 'group' ? 'chats' : (pv === 'profile' || pv === 'settings' || pv === 'admin' || pv === 'user' || pv === 'highlights' ? 'profile' : 'feed'));
    }
    var tabs = document.querySelectorAll('#socialTabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-soc-tab') === activeTab);
    }
    root.className = 'view social-view' + (state.view === 'chat' || state.view === 'group' ? ' chat-view' : '') + ((state.view === 'chat' || state.view === 'group') && activeChatReply() ? ' chat-reply-open' : '');
    if (state.view !== 'chat' && state.view !== 'group') stopChatPolling();
    if (state.view !== 'highlights') stopHighlightTimer();
    if (!state.ready) {
      root.innerHTML = '<div class="social-center"><div class="progress-spinner"></div><p class="hint">Загрузка…</p></div>';
      return;
    }
    if (!config) { renderSetup(root); return; }
    if (state.recoveryMode) { renderRecover(root); return; }
    if (!session || !me) { renderAuth(root); return; }
    if (state.view !== 'feed') ensureCommunityHistoryGuard();
    if (state.view === 'feed') { renderFeed(root); return; }
    if (state.view === 'people') { renderPeople(root); return; }
    if (state.view === 'chats') { renderChats(root); return; }
    if (state.view === 'chat') { renderChat(root); return; }
    if (state.view === 'group') { renderGroup(root); return; }
    if (state.view === 'profile') { renderProfile(root); return; }
    if (state.view === 'settings') { renderSettingsScreen(root); return; }
    if (state.view === 'bookmarks') { renderBookmarks(root); return; }
    if (state.view === 'user') { renderUser(root); return; }
    if (state.view === 'highlights') { renderHighlights(root); return; }
    if (state.view === 'admin') { renderAdmin(root); return; }
    if (state.view === 'notifications') { renderNotifications(root); return; }
    if (state.view === 'search') { renderSearch(root); return; }
    renderFeed(root);
  }

  function renderSetup(root) {
    var saved = currentLocalConfig() || {};
    root.innerHTML =
      '<div class="social-hero">' +
        '<img class="social-hero-logo" src="assets/badr-logo.svg" alt="Бадр">' +
        '<h1>Сообщество Бадр</h1>' +
        '<p class="hint">Лента, фотографии и личные сообщения. Соцсеть работает на бесплатной базе Supabase — её нужно подключить один раз.</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Как подключить</p>' +
        '<ol class="social-steps">' +
          '<li>Создайте бесплатный проект на <a href="https://supabase.com/dashboard" target="_blank" rel="noopener">supabase.com</a>.</li>' +
          '<li>В проекте откройте <b>SQL Editor → New query</b>, вставьте файл <a href="supabase/schema.sql" target="_blank" rel="noopener">schema.sql</a>, нажмите <b>Run</b>. <button type="button" class="btn small" data-act="copy-schema">Скопировать SQL</button></li>' +
          '<li>В <b>Authentication → Sign In / Providers → Email</b> выключите <b>Confirm email</b>, чтобы регистрация была без письма.</li>' +
          '<li>Нажмите <b>Connect</b> (или <b>Settings → API</b>) и скопируйте <b>Project URL</b> и <b>Publishable key</b> (anon public key).</li>' +
        '</ol>' +
        '<p class="hint">Впишите их в файл <code>data/social-config.js</code> — или в поля ниже, тогда соцсеть откроется на этом устройстве.</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Подключение</p>' +
        '<div class="form-stack">' +
          '<input class="social-input" id="setupUrl" type="url" placeholder="Project URL: https://xxxx.supabase.co" autocomplete="off" autocapitalize="off" value="' + esc(saved.url || '') + '">' +
          '<input class="social-input" id="setupKey" type="text" placeholder="Publishable key (anon)" autocomplete="off" autocapitalize="off" value="' + esc(saved.key || '') + '">' +
          '<button type="button" class="btn gold" data-act="setup-save" style="width:100%">Подключить</button>' +
        '</div>' +
      '</div>';
  }

  function renderAuth(root) {
    var signup = state.authMode === 'signup';
    var f = state.authForm;
    var adding = !!state.addingAccount;
    var html = (adding
        ? '<button type="button" class="back-btn" data-act="cancel-add-account">' + ICON.back + '<span>Назад к аккаунту</span></button>'
        : '') +
      (pendingCommunity && !adding
        ? '<div class="card"><p class="eyebrow">Из Яхья</p><p class="hint" style="padding:0">После входа откроется новая запись с готовой карточкой — останется нажать «Опубликовать».</p></div>'
        : '') +
      '<div class="social-hero">' +
        '<img class="social-hero-logo" src="assets/badr-logo.svg" alt="Бадр">' +
        '<h1>' + (adding ? 'Другой аккаунт' : 'Бадр') + '</h1>' +
        '<p class="hint">Один аккаунт: лента, фотографии, личные сообщения. При регистрации выберите пол — он нужен для настроек видимости и после регистрации не меняется.</p>' +
      '</div>' +
      '<div class="card">' +
        '<div class="segmented social-auth-tabs">' +
          '<button type="button" data-act="auth-mode" data-mode="signin" class="' + (!signup ? 'active' : '') + '">Вход</button>' +
          '<button type="button" data-act="auth-mode" data-mode="signup" class="' + (signup ? 'active' : '') + '">Регистрация</button>' +
        '</div>' +
        '<div class="form-stack social-auth-form">' +
          '<input class="social-input" id="authEmail" type="email" placeholder="Почта" autocomplete="email" autocapitalize="off" inputmode="email" value="' + esc(f.email) + '">' +
          '<input class="social-input" id="authPassword" type="password" placeholder="Пароль" autocomplete="' + (signup ? 'new-password' : 'current-password') + '" value="' + esc(f.password) + '">';
    if (signup) {
      html += '<input class="social-input" id="authNick" type="text" placeholder="Ник (от 3 символов: латиница, цифры, _ и .)" autocomplete="username" autocapitalize="off" minlength="3" maxlength="24" value="' + esc(f.nick) + '">' +
        '<p class="eyebrow" style="margin:6px 0 0">Пол</p>' +
        '<div class="segmented social-auth-tabs">' +
          '<button type="button" data-act="pick-gender" data-gender="m" class="' + (state.signupGender === 'm' ? 'active' : '') + '">Мужчина</button>' +
          '<button type="button" data-act="pick-gender" data-gender="f" class="' + (state.signupGender === 'f' ? 'active' : '') + '">Женщина</button>' +
        '</div>' +
        '<p class="hint" style="padding:0">Пол сохраняется в аккаунте и не меняется — так работают настройки видимости. Имя можно добавить позже в настройках профиля.</p>' +
        '<label class="consent-check" for="authConsent">' +
          '<input type="checkbox" id="authConsent"' + (f.consent ? ' checked' : '') + '>' +
          '<span>Я даю согласие на обработку персональных данных и принимаю Политику конфиденциальности</span>' +
        '</label>';
    }
    html += '<p class="consent-links">' +
          '<a href="privacy.html" target="_blank" rel="noopener">Политика конфиденциальности</a>' +
          '<a href="consent.html" target="_blank" rel="noopener">Согласие на обработку персональных данных</a>' +
        '</p>' +
        '<p class="social-error" id="authError" hidden></p>' +
        '<p class="social-info" id="authInfo" hidden></p>' +
        '<button type="button" class="btn gold" data-act="submit-auth" style="width:100%">' + (signup ? 'Зарегистрироваться' : 'Войти') + '</button>';
    if (!signup) {
      html += '<button type="button" class="link-btn" data-act="forgot">Забыли пароль?</button>';
    }
    html += '</div></div>';
    root.innerHTML = html;
  }

  function renderRecover(root) {
    root.innerHTML =
      '<div class="social-hero">' +
        '<img class="social-hero-logo" src="assets/badr-logo.svg" alt="Бадр">' +
        '<h1>Новый пароль</h1>' +
        '<p class="hint">Придумайте новый пароль для входа в сообщество.</p>' +
      '</div>' +
      '<div class="card"><div class="form-stack">' +
        '<input class="social-input" id="recoverPassword" type="password" placeholder="Новый пароль (минимум 6 символов)" autocomplete="new-password">' +
        '<p class="social-error" id="recoverError" hidden></p>' +
        '<button type="button" class="btn gold" data-act="save-password" style="width:100%">Сохранить пароль</button>' +
      '</div></div>';
  }

  // MARK: - Истории

  function parseStoryText(raw) {
    var s = String(raw == null ? '' : raw);
    if (s.indexOf(STORY_PREFIX) === 0) s = s.slice(STORY_PREFIX.length);
    var idx = s.indexOf(STORY_CLOSE_MARK);
    if (idx === -1) return { caption: s, closeIds: [], close: false };
    var caption = s.slice(0, idx);
    var closeIds = [];
    var end = s.indexOf(']]', idx + STORY_CLOSE_MARK.length);
    if (end !== -1) {
      closeIds = s.slice(idx + STORY_CLOSE_MARK.length, end).split(',').map(function (x) {
        return String(x || '').trim();
      }).filter(function (x) { return !!x; });
    }
    return { caption: caption, closeIds: closeIds, close: closeIds.length > 0 };
  }

  function readCloseFriends(userId) {
    if (!userId) return [];
    try {
      var arr = JSON.parse(localStorage.getItem(CLOSE_FRIENDS_KEY + ':' + userId) || '[]');
      return Array.isArray(arr) ? arr.filter(function (x) { return typeof x === 'string' && !!x; }) : [];
    } catch (e) {
      return [];
    }
  }

  function toggleCloseFriend(userId, friendId) {
    if (!userId || !friendId) return [];
    var list = readCloseFriends(userId);
    var idx = list.indexOf(friendId);
    if (idx === -1) list.push(friendId);
    else list.splice(idx, 1);
    try { localStorage.setItem(CLOSE_FRIENDS_KEY + ':' + userId, JSON.stringify(list)); } catch (e) {}
    return list;
  }

  function loadClosePeople() {
    if (!me) return Promise.resolve([]);
    return loadFollows().then(function () {
      var ids = Object.keys(state.followers || {});
      if (!ids.length) {
        state.closePeople = [];
        state.closePeopleLoaded = true;
        return [];
      }
      return sb.from('social_profiles')
        .select('id, nick, name, gender, avatar_url')
        .in('id', ids)
        .then(function (res) {
          var list = res && !res.error && res.data ? res.data.slice() : [];
          list.sort(function (a, b) {
            return String(a.name || a.nick || '').localeCompare(String(b.name || b.nick || ''), 'ru');
          });
          state.closePeople = list;
          state.closePeopleLoaded = true;
          return list;
        });
    }).catch(function () {
      state.closePeople = [];
      state.closePeopleLoaded = true;
      return [];
    });
  }

  function viewsWord(n) {
    var m10 = n % 10;
    var m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'просмотр';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'просмотра';
    return 'просмотров';
  }

  function storyAuthor(profile, fallbackId) {
    var p = profile || {};
    return {
      id: fallbackId || p.id || '',
      nick: p.nick || '',
      name: p.name || '',
      gender: p.gender === 'f' ? 'f' : 'm',
      avatar_url: p.avatar_url || ''
    };
  }

  function storyGroupFor(authorId) {
    for (var i = 0; i < state.stories.length; i++) {
      if (state.stories[i].author && state.stories[i].author.id === authorId) return state.stories[i];
    }
    return null;
  }

  function loadStories() {
    if (!me || state.storiesBusy) return;
    var uid = me.id;
    var seq = ++state.storiesSeq;
    state.storiesBusy = true;
    sb.from('social_follows')
      .select('following_id')
      .eq('follower_id', uid)
      .eq('status', 'accepted')
      .limit(300)
      .then(function (fres) {
        var ids = [uid];
        ((fres && fres.data) || []).forEach(function (f) {
          if (f && f.following_id && ids.indexOf(f.following_id) === -1) ids.push(f.following_id);
        });
        return sb.from('social_posts')
          .select('id, author_id, text, image_url, created_at, social_profiles!social_posts_author_id_fkey(nick, name, gender, avatar_url), social_likes(user_id), social_comments(id, author_id, text, created_at)')
          .like('text', STORY_PREFIX + '%')
          .in('author_id', ids)
          .gt('created_at', new Date(Date.now() - STORY_TTL_MS).toISOString())
          .order('created_at', { ascending: true });
      }).then(function (res) {
        if (seq !== state.storiesSeq || !me || me.id !== uid) return;
        state.storiesBusy = false;
        state.storiesLoaded = true;
        if (!res || res.error) {
          state.stories = [];
          if (state.view === 'feed') render();
          return;
        }
        var now = Date.now();
        var groupsById = {};
        var order = [];
        (res.data || []).forEach(function (row) {
          if (!row || !row.id || !row.author_id) return;
          var created = new Date(row.created_at).getTime() || 0;
          if (!created || now - created >= STORY_TTL_MS) return;
          var parsed = parseStoryText(row.text);
          if (parsed.close && row.author_id !== uid && parsed.closeIds.indexOf(uid) === -1) return;
          var g = groupsById[row.author_id];
          if (!g) {
            var author;
            if (row.author_id === uid) {
              author = storyAuthor(me, uid);
            } else {
              author = storyAuthor(row.social_profiles, row.author_id);
              if (!author.nick && !author.name) {
                var known = findProfile(row.author_id);
                if (known) author = storyAuthor(known, row.author_id);
              }
            }
            g = { author: author, items: [] };
            groupsById[row.author_id] = g;
            order.push(g);
          }
          var viewIds = (row.social_likes || []).map(function (l) { return l && l.user_id; }).filter(function (x) { return !!x; });
          var likeIds = [];
          (row.social_comments || []).forEach(function (cm) {
            if (!cm || !cm.author_id) return;
            if (String(cm.text || '') !== STORY_LIKE_PREFIX) return;
            if (likeIds.indexOf(cm.author_id) === -1) likeIds.push(cm.author_id);
          });
          g.items.push({
            id: row.id,
            imageUrl: row.image_url || '',
            caption: parsed.caption,
            close: parsed.close,
            createdAt: row.created_at,
            viewIds: viewIds,
            likeIds: likeIds,
            viewedByMe: viewIds.indexOf(uid) !== -1
          });
        });
        var groups = order;
        for (var i = 0; i < groups.length; i++) {
          groups[i].items.sort(function (a, b) {
            return (new Date(a.createdAt).getTime() || 0) - (new Date(b.createdAt).getTime() || 0);
          });
          var latest = 0;
          var unviewed = false;
          for (var j = 0; j < groups[i].items.length; j++) {
            var t = new Date(groups[i].items[j].createdAt).getTime() || 0;
            if (t > latest) latest = t;
            if (!groups[i].items[j].viewedByMe) unviewed = true;
          }
          groups[i].latest = latest;
          groups[i].unviewed = unviewed;
        }
        var mineGroup = groupsById[uid] || null;
        var others = groups.filter(function (g) { return g.author.id !== uid; });
        others.sort(function (a, b) {
          if (a.unviewed !== b.unviewed) return a.unviewed ? -1 : 1;
          return (b.latest || 0) - (a.latest || 0);
        });
        state.stories = mineGroup ? [mineGroup].concat(others) : others;
        if (state.storyViewer && !storyGroupFor(state.storyViewer.groupId)) {
          closeStoryViewer();
          return;
        }
        if (state.view === 'feed') render();
      }).catch(function () {
        if (seq !== state.storiesSeq) return;
        state.storiesBusy = false;
        state.storiesLoaded = true;
        state.stories = [];
        if (state.view === 'feed') render();
      });
  }

  function storyGroupUnviewed(g) {
    if (!g || !g.items) return false;
    for (var i = 0; i < g.items.length; i++) {
      if (!g.items[i].viewedByMe) return true;
    }
    return false;
  }

  function storiesRailHtml() {
    if (!me) return '';
    var mine = storyGroupFor(me.id);
    var html = '<div class="stories-rail" aria-label="Истории">' +
      '<div class="story-item story-mine">' +
        '<div class="story-ring-wrap">' +
          '<button type="button" class="story-ring-btn" data-act="open-story" data-id="' + esc(me.id) + '" aria-label="Моя история">' +
            '<span class="story-ring' + (mine ? ' unseen' : ' empty') + '">' + avatarHtml(me, 'md') + '</span>' +
          '</button>' +
          '<button type="button" class="story-plus" data-act="new-story" aria-label="Добавить историю">+</button>' +
        '</div>' +
        '<span class="story-name">Моя история</span>' +
      '</div>';
    for (var i = 0; i < state.stories.length; i++) {
      var g = state.stories[i];
      if (!g || !g.author || g.author.id === me.id) continue;
      html += '<button type="button" class="story-item" data-act="open-story" data-id="' + esc(g.author.id) + '">' +
        '<span class="story-ring' + (storyGroupUnviewed(g) ? ' unseen' : '') + '">' + avatarHtml(g.author, 'md') + '</span>' +
        '<span class="story-name">' + esc(g.author.name || g.author.nick || 'Пользователь') + '</span>' +
      '</button>';
    }
    return html + '</div>';
  }

  function clearStoryTimer() {
    if (storyTimer) {
      clearTimeout(storyTimer);
      storyTimer = null;
    }
  }

  function scheduleStoryTimer(ms) {
    clearStoryTimer();
    var dur = typeof ms === 'number' && ms > 0 ? ms : STORY_DURATION_MS;
    storyRemaining = dur;
    storyDeadline = Date.now() + dur;
    storyTimer = setTimeout(function () {
      storyTimer = null;
      storyRemaining = STORY_DURATION_MS;
      advanceStory();
    }, dur);
  }

  function pauseStoryTimer() {
    if (!state.storyViewer) return;
    if (storyTimer) {
      clearStoryTimer();
      storyRemaining = Math.max(0, storyDeadline - Date.now());
    }
    var fill = document.querySelector('#storyViewer .story-bar.current .story-bar-fill');
    if (fill) fill.style.animationPlayState = 'paused';
  }

  function resumeStoryTimer() {
    if (!state.storyViewer) return;
    var fill = document.querySelector('#storyViewer .story-bar.current .story-bar-fill');
    if (fill) fill.style.animationPlayState = 'running';
    if (!storyTimer) scheduleStoryTimer(storyRemaining > 0 ? storyRemaining : 200);
  }

  function storyViewerPanel() {
    var sv = $('storyViewer');
    return sv ? sv.querySelector('.story-viewer-panel') : null;
  }

  function clearStorySwipeUi(panel) {
    if (!panel) return;
    panel.style.transition = '';
    panel.style.transform = '';
    panel.style.opacity = '';
    panel.style.willChange = '';
  }

  function applyStorySwipeFrame(sw) {
    if (!sw) return;
    var panel = storyViewerPanel();
    if (!panel) return;
    var dy = Math.max(0, sw.dy);
    var maxDy = Math.max(160, window.innerHeight || 700);
    var clamped = Math.min(dy, maxDy);
    panel.style.transform = 'translate3d(0,' + Math.round(clamped) + 'px,0)';
    panel.style.opacity = String(Math.max(0.35, 1 - clamped / (maxDy * 0.85)));
  }

  function scheduleStorySwipeFrame(sw) {
    if (!sw) return;
    if (!window.requestAnimationFrame) {
      applyStorySwipeFrame(sw);
      return;
    }
    if (sw.raf) return;
    sw.raf = window.requestAnimationFrame(function () {
      sw.raf = null;
      if (storySwipe !== sw) return;
      applyStorySwipeFrame(sw);
    });
  }

  function storyViewerMine() {
    var v = state.storyViewer;
    if (!v || !me) return false;
    var g = storyGroupFor(v.groupId);
    return !!(g && g.author && g.author.id === me.id);
  }

  function currentStoryItem() {
    var v = state.storyViewer;
    if (!v) return null;
    var g = storyGroupFor(v.groupId);
    if (!g || !g.items || !g.items.length) return null;
    var idx = Math.max(0, Math.min(v.index || 0, g.items.length - 1));
    return g.items[idx] || null;
  }

  function onStorySwipeDown(ev) {
    if (!state.storyViewer) return;
    if (storySwipeCloseTimer) return;
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    if (ev.isPrimary === false) return;
    var t = ev.target;
    if (!t || !t.closest) return;
    if (!t.closest('#storyViewer')) return;
    if (t.closest('input, textarea, select')) return;
    storySwipe = {
      id: ev.pointerId,
      startX: ev.clientX || 0,
      startY: ev.clientY || 0,
      startAt: Date.now(),
      dragging: false,
      up: false,
      upDy: 0,
      dy: 0,
      raf: 0
    };
    var p0 = storyViewerPanel();
    if (p0) p0.style.willChange = 'transform, opacity';
  }

  function onStorySwipeMove(ev) {
    var sw = storySwipe;
    if (!sw || ev.pointerId !== sw.id) return;
    if (!state.storyViewer) {
      storySwipe = null;
      return;
    }
    var x = ev.clientX || 0;
    var y = ev.clientY || 0;
    var dx = x - sw.startX;
    var dy = y - sw.startY;
    if (!sw.dragging) {
      var panel0 = storyViewerPanel();
      if (dy > 12 && dy > Math.abs(dx) * 1.15) {
        sw.dragging = true;
        sw.up = false;
        if (panel0) {
          panel0.style.transition = 'none';
          panel0.style.willChange = 'transform, opacity';
        }
        pauseStoryTimer();
      } else if (dy < -12 && Math.abs(dy) > Math.abs(dx) * 1.15 && storyViewerMine()) {
        sw.dragging = true;
        sw.up = true;
        if (panel0) {
          panel0.style.transition = 'none';
          panel0.style.willChange = 'transform, opacity';
        }
        pauseStoryTimer();
      } else {
        return;
      }
    }
    if (sw.up) {
      sw.upDy = Math.max(0, -dy);
      var upPanel = storyViewerPanel();
      if (upPanel) {
        upPanel.style.transform = 'translate3d(0,' + (-Math.round(Math.min(sw.upDy, 180))) + 'px,0)';
      }
      return;
    }
    sw.dy = Math.max(0, dy);
    scheduleStorySwipeFrame(sw);
  }

  function finishStorySwipe(ev, cancelled) {
    var sw = storySwipe;
    if (!sw || ev.pointerId !== sw.id) return;
    storySwipe = null;
    if (sw.raf && window.cancelAnimationFrame) {
      window.cancelAnimationFrame(sw.raf);
      sw.raf = 0;
    }
    if (!state.storyViewer) return;
    var panel = storyViewerPanel();
    if (!sw.dragging) return;
    if (sw.up) {
      if (panel) {
        panel.style.transition = 'transform 240ms cubic-bezier(0.2, 0.9, 0.25, 1)';
        panel.style.transform = 'translate3d(0,0,0)';
        if (storySwipeResetTimer) clearTimeout(storySwipeResetTimer);
        storySwipeResetTimer = setTimeout(function () {
          storySwipeResetTimer = null;
          if (state.storyViewer) clearStorySwipeUi(panel);
        }, 260);
      }
      var thresholdUp = Math.min(100, Math.max(56, (window.innerHeight || 700) * 0.1));
      if (!cancelled && sw.upDy >= thresholdUp) {
        storySwipeGuardUntil = Date.now() + 400;
        var curItem = currentStoryItem();
        if (curItem) openStoryViewers(curItem.id);
      } else if (state.storyViewer) {
        resumeStoryTimer();
      }
      return;
    }
    var elapsed = Math.max(1, Date.now() - sw.startAt);
    var velocity = sw.dy / elapsed;
    var threshold = Math.min(110, Math.max(64, (window.innerHeight || 700) * 0.14));
    var shouldClose = !cancelled && (sw.dy >= threshold || (sw.dy >= 36 && velocity >= 0.55));
    if (panel) {
      applyStorySwipeFrame(sw);
      panel.getBoundingClientRect();
    }
    if (shouldClose) {
      storySwipeGuardUntil = Date.now() + 500;
      if (panel) {
        var outY = Math.max(window.innerHeight || 700, sw.dy + 180);
        panel.style.transition = 'transform 210ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 180ms ease-out';
        panel.style.transform = 'translate3d(0,' + Math.round(outY) + 'px,0)';
        panel.style.opacity = '0';
      }
      if (storySwipeCloseTimer) clearTimeout(storySwipeCloseTimer);
      storySwipeCloseTimer = setTimeout(function () {
        storySwipeCloseTimer = null;
        if (state.storyViewer) closeStoryViewer();
      }, 220);
      return;
    }
    if (panel) {
      panel.style.transition = 'transform 260ms cubic-bezier(0.2, 0.9, 0.25, 1), opacity 220ms ease-out';
      panel.style.transform = 'translate3d(0,0,0)';
      panel.style.opacity = '1';
      if (storySwipeResetTimer) clearTimeout(storySwipeResetTimer);
      storySwipeResetTimer = setTimeout(function () {
        storySwipeResetTimer = null;
        if (state.storyViewer) clearStorySwipeUi(panel);
      }, 280);
    }
    var active = document.activeElement;
    if (!active || active.id !== 'storyReplyInput') resumeStoryTimer();
  }

  function onStorySwipeUp(ev) {
    finishStorySwipe(ev, false);
  }

  function onStorySwipeCancel(ev) {
    finishStorySwipe(ev, true);
  }

  function hideStoryViewer() {
    clearStoryTimer();
    if (storySwipeResetTimer) {
      clearTimeout(storySwipeResetTimer);
      storySwipeResetTimer = null;
    }
    if (storySwipeCloseTimer) {
      clearTimeout(storySwipeCloseTimer);
      storySwipeCloseTimer = null;
    }
    storySwipe = null;
    state.storyViewer = null;
    var sv = $('storyViewer');
    if (sv) {
      sv.hidden = true;
      sv.innerHTML = '';
    }
    document.body.classList.remove('story-open');
  }

  function closeStoryViewer() {
    hideStoryViewer();
    if (state.view === 'feed' && me) render();
  }

  function markStoryViewed(group, item) {
    if (!group || !item || !me) return;
    if (group.author && group.author.id === me.id) return;
    if (item.viewedByMe) return;
    item.viewedByMe = true;
    if (!item.viewIds) item.viewIds = [];
    if (item.viewIds.indexOf(me.id) !== -1) return;
    item.viewIds.push(me.id);
    sb.from('social_likes')
      .insert({ post_id: item.id, user_id: me.id })
      .then(function () {}).catch(function () {});
  }

  function parseStoryLikeMarker(text) {
    return String(text || '') === STORY_LIKE_PREFIX;
  }

  function findStoryItemById(storyId) {
    if (!storyId) return null;
    for (var gi = 0; gi < state.stories.length; gi++) {
      var g = state.stories[gi];
      if (!g || !g.items) continue;
      for (var ii = 0; ii < g.items.length; ii++) {
        if (g.items[ii] && g.items[ii].id === storyId) return g.items[ii];
      }
    }
    return null;
  }

  function toggleStoryLike(storyId) {
    if (!me || !storyId) return;
    var item = findStoryItemById(storyId);
    if (!item) return;
    if (storyLikeBusy[storyId]) return;
    storyLikeBusy[storyId] = true;
    var prev = (item.likeIds || []).slice();
    var liked = prev.indexOf(me.id) !== -1;
    item.likeIds = liked ? prev.filter(function (x) { return x !== me.id; }) : prev.concat([me.id]);
    if (state.storyViewer) renderStoryViewer();
    var req;
    if (liked) {
      req = sb.from('social_comments').delete().eq('post_id', storyId).eq('author_id', me.id).eq('text', STORY_LIKE_PREFIX);
    } else {
      req = sb.from('social_comments').insert({ post_id: storyId, author_id: me.id, text: STORY_LIKE_PREFIX });
    }
    req.then(function (res) {
      storyLikeBusy[storyId] = false;
      if (res && res.error) {
        item.likeIds = prev;
        if (state.storyViewer) renderStoryViewer();
        toast('Не удалось поставить отметку');
      }
    }).catch(function () {
      storyLikeBusy[storyId] = false;
      item.likeIds = prev;
      if (state.storyViewer) renderStoryViewer();
      toast('Нет связи с сервером');
    });
  }

  function storyViewerPersonRow(p, liked) {
    var name = p ? (p.name || p.nick || 'Пользователь') : 'Пользователь';
    var nick = p && p.nick ? '@' + p.nick : '';
    return '<div class="story-viewer-person">' +
      (p ? avatarHtml(p, 'sm') : '<span class="avatar avatar-sm">?</span>') +
      '<span class="story-viewer-person-text">' +
        '<span class="story-viewer-person-name">' + esc(name) + (liked ? ' <span class="story-like-mark">' + ICON.heartFilled + '</span>' : '') + '</span>' +
        '<span class="story-viewer-person-nick">' + esc(nick) + '</span>' +
      '</span>' +
    '</div>';
  }

  function renderStoryViewersSheet(viewIds, likeIds, profMap) {
    var html = '<div class="story-viewers-sheet">';
    html += '<p class="eyebrow" style="margin:0">Просмотрели · ' + viewIds.length + '</p>';
    if (!viewIds.length) {
      html += '<p class="hint" style="padding:0">Пока никто не посмотрел.</p>';
    } else {
      html += '<div class="story-viewers-list">';
      for (var i = 0; i < viewIds.length; i++) html += storyViewerPersonRow(profMap[viewIds[i]], false);
      html += '</div>';
    }
    if (likeIds.length) {
      html += '<p class="eyebrow" style="margin:10px 0 0">Понравилось · ' + likeIds.length + '</p><div class="story-viewers-list">';
      for (var j = 0; j < likeIds.length; j++) html += storyViewerPersonRow(profMap[likeIds[j]], true);
      html += '</div>';
    }
    html += '</div>';
    openSheet('Просмотрели', html);
  }

  function openStoryViewers(storyId) {
    if (!me || !storyId) return;
    var g = storyGroupFor(me.id);
    var own = false;
    if (g && g.items) {
      for (var i = 0; i < g.items.length; i++) {
        if (g.items[i] && g.items[i].id === storyId) { own = true; break; }
      }
    }
    if (!own) return;
    pauseStoryTimer();
    var sheet = $('socialSheet');
    if (sheet) sheet.classList.add('over-story');
    openSheet('Просмотрели', '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>');
    Promise.all([
      sb.from('social_likes').select('user_id, created_at').eq('post_id', storyId).order('created_at', { ascending: false }).limit(200),
      sb.from('social_comments').select('author_id, text, created_at').eq('post_id', storyId).like('text', STORY_LIKE_PREFIX + '%').order('created_at', { ascending: false }).limit(200)
    ]).then(function (out) {
      var viewRows = (out[0] && !out[0].error ? out[0].data : []) || [];
      var likeRows = (out[1] && !out[1].error ? out[1].data : []) || [];
      var viewIds = [];
      var likeIds = [];
      viewRows.forEach(function (r) {
        if (!r || !r.user_id || r.user_id === me.id) return;
        if (viewIds.indexOf(r.user_id) === -1) viewIds.push(r.user_id);
      });
      likeRows.forEach(function (r) {
        if (!r || !r.author_id || r.author_id === me.id) return;
        if (!parseStoryLikeMarker(r.text)) return;
        if (likeIds.indexOf(r.author_id) === -1) likeIds.push(r.author_id);
      });
      var item = findStoryItemById(storyId);
      if (item) {
        item.viewIds = viewIds;
        item.likeIds = likeIds;
      }
      var ids = viewIds.concat(likeIds.filter(function (id) { return viewIds.indexOf(id) === -1; }));
      if (!ids.length) {
        renderStoryViewersSheet(viewIds, likeIds, {});
        return;
      }
      return sb.from('social_profiles').select('id, nick, name, gender, avatar_url').in('id', ids).then(function (pres) {
        var map = {};
        ((pres && pres.data) || []).forEach(function (p) { if (p && p.id) map[p.id] = p; });
        renderStoryViewersSheet(viewIds, likeIds, map);
      });
    }).catch(function () {
      openSheet('Просмотрели', '<p class="hint" style="padding:0">Не удалось загрузить список.</p>');
    });
  }

  function renderStoryViewer() {
    var sv = $('storyViewer');
    var v = state.storyViewer;
    if (!sv) return;
    if (!v) {
      hideStoryViewer();
      return;
    }
    var g = storyGroupFor(v.groupId);
    if (!g || !g.items.length) {
      closeStoryViewer();
      return;
    }
    if (v.index < 0) v.index = 0;
    if (v.index >= g.items.length) v.index = g.items.length - 1;
    var item = g.items[v.index];
    var a = g.author || {};
    var mine = a.id === me.id;
    var bars = '';
    for (var i = 0; i < g.items.length; i++) {
      var cls = i < v.index ? ' done' : (i === v.index ? ' current' : '');
      bars += '<span class="story-bar' + cls + '"><span class="story-bar-fill"' +
        (cls === ' current' ? ' style="animation-duration:' + STORY_DURATION_MS + 'ms"' : '') +
        '></span></span>';
    }
    var media = item.imageUrl
      ? '<img class="story-image" src="' + esc(item.imageUrl) + '" alt="">'
      : '<div class="story-text-only"><p class="story-text-card">' + esc(item.caption || '') + '</p></div>';
    var caption = item.imageUrl && item.caption
      ? '<div class="story-caption">' + esc(item.caption) + '</div>'
      : '';
    var footer;
    if (mine) {
      var views = (item.viewIds || []).length;
      footer = '<div class="story-own-foot">' +
        '<button type="button" class="story-views story-views-btn" data-act="story-viewers" data-id="' + esc(item.id) + '">' +
          '<span>' + (views ? (views + ' ' + viewsWord(views)) : 'Пока нет просмотров') + '</span>' +
          (views ? '<span class="story-views-chevron">⌃</span>' : '') +
        '</button>' +
        '<button type="button" class="btn small story-hl-btn" data-act="story-to-highlight" data-id="' + esc(item.id) + '">В актуальное</button>' +
      '</div>';
    } else {
      var storyLikes = item.likeIds || [];
      var storyLiked = storyLikes.indexOf(me.id) !== -1;
      footer = '<div class="story-reply">' +
        '<input class="social-input story-reply-input" id="storyReplyInput" type="text" maxlength="1000" placeholder="Ответить…" autocomplete="off">' +
        '<button type="button" class="btn story-like-btn' + (storyLiked ? ' liked' : '') + '" data-act="like-story" data-id="' + esc(item.id) + '" aria-label="' + (storyLiked ? 'Убрать отметку' : 'Нравится') + '">' +
          (storyLiked ? ICON.heartFilled : ICON.heart) +
          (storyLikes.length ? '<span class="story-like-count">' + storyLikes.length + '</span>' : '') +
        '</button>' +
        '<button type="button" class="btn gold story-reply-send" data-act="send-story-reply" aria-label="Отправить ответ">' + ICON.send + '</button>' +
      '</div>';
    }
    sv.innerHTML = '<div class="story-viewer-panel">' +
      '<div class="story-progress">' + bars + '</div>' +
      '<div class="story-viewer-head">' +
        '<button type="button" class="story-viewer-author" data-act="story-open-user" data-id="' + esc(a.id || '') + '">' +
          avatarHtml(a, 'sm') +
          '<span class="story-viewer-meta">' +
            '<span class="story-viewer-name">' + esc(a.name || a.nick || 'Пользователь') + '</span>' +
            '<span class="story-viewer-time">@' + esc(a.nick || '') + ' · ' + esc(timeAgo(item.createdAt)) + (item.close ? ' · Близкие друзья' : '') + '</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="icon-btn plain story-close" data-act="close-story" aria-label="Закрыть">✕</button>' +
      '</div>' +
      '<div class="story-stage">' +
        media + caption +
        '<button type="button" class="story-nav story-nav-prev" data-act="story-prev" aria-label="Предыдущая история"></button>' +
        '<button type="button" class="story-nav story-nav-next" data-act="story-next" aria-label="Следующая история"></button>' +
      '</div>' +
      '<div class="story-viewer-foot">' + footer + '</div>' +
    '</div>';
    sv.hidden = false;
    document.body.classList.add('story-open');
    if (!mine) markStoryViewed(g, item);
    scheduleStoryTimer(STORY_DURATION_MS);
  }

  function openStoryViewer(authorId) {
    if (!me) return;
    var g = storyGroupFor(authorId);
    if (!g || !g.items.length) {
      if (authorId === me.id) { openStoryCreate(); return; }
      toast('История недоступна');
      return;
    }
    var idx = 0;
    if (authorId !== me.id) {
      for (var i = 0; i < g.items.length; i++) {
        if (!g.items[i].viewedByMe) { idx = i; break; }
      }
    }
    state.storyViewer = { groupId: authorId, index: idx };
    renderStoryViewer();
  }

  function advanceStory() {
    var v = state.storyViewer;
    if (!v) return;
    var g = storyGroupFor(v.groupId);
    if (!g) { closeStoryViewer(); return; }
    if (v.index + 1 < g.items.length) {
      v.index++;
      renderStoryViewer();
      return;
    }
    var idx = state.stories.indexOf(g);
    while (idx >= 0 && idx + 1 < state.stories.length) {
      var next = state.stories[idx + 1];
      if (next && next.author && next.items.length) {
        v.groupId = next.author.id;
        v.index = 0;
        renderStoryViewer();
        return;
      }
      idx++;
    }
    closeStoryViewer();
  }

  function prevStory() {
    var v = state.storyViewer;
    if (!v) return;
    var g = storyGroupFor(v.groupId);
    if (!g) return;
    if (v.index > 0) {
      v.index--;
      renderStoryViewer();
      return;
    }
    var idx = state.stories.indexOf(g);
    for (var i = idx - 1; i >= 0; i--) {
      var prev = state.stories[i];
      if (prev && prev.author && prev.items.length) {
        v.groupId = prev.author.id;
        v.index = prev.items.length - 1;
        renderStoryViewer();
        return;
      }
    }
    renderStoryViewer();
  }

  function resetStoryCreate() {
    if (state.storyCreate && state.storyCreate.image && state.storyCreate.image.url) {
      try { URL.revokeObjectURL(state.storyCreate.image.url); } catch (e) {}
    }
    state.storyCreate = null;
    state.storyText = '';
  }

  function openStoryCreate() {
    if (!me) return;
    resetStoryCreate();
    state.storyCreate = { image: null, busy: false, closeOnly: false };
    state.closePeople = [];
    state.closePeopleLoaded = false;
    renderStoryCreateSheet();
    loadClosePeople().then(function () {
      if (state.storyCreate) renderStoryCreateSheet();
    });
  }

  function renderStoryCreateSheet() {
    if (!state.storyCreate) return;
    var sc = state.storyCreate;
    var close = !!sc.closeOnly;
    var selectedIds = readCloseFriends(me.id);
    var closeHtml = '';
    if (close) {
      if (!state.closePeopleLoaded) {
        closeHtml = '<div class="social-center" style="padding:18px 0"><div class="progress-spinner"></div></div>';
      } else if (!state.closePeople.length) {
        closeHtml = '<p class="hint" style="padding:0">Пока нет подписчиков — близких друзей можно выбрать, когда вас примут в подписчики.</p>';
      } else {
        closeHtml = '<div class="group-pick-list story-close-list">';
        for (var i = 0; i < state.closePeople.length; i++) {
          var p = state.closePeople[i];
          var on = selectedIds.indexOf(p.id) !== -1;
          closeHtml += '<button type="button" class="group-pick-row' + (on ? ' selected' : '') + '" data-act="toggle-story-close-friend" data-id="' + esc(p.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
            avatarHtml(p, 'sm') +
            '<span class="group-pick-text">' +
              '<span class="person-name">' + esc(p.name || p.nick) + '</span>' +
              '<span class="person-sub">@' + esc(p.nick) + '</span>' +
            '</span>' +
            '<span class="group-pick-check">' + (on ? '✓' : '') + '</span>' +
          '</button>';
        }
        closeHtml += '</div>';
      }
    }
    var html = '<div class="story-create">' +
      (sc.image
        ? '<div class="story-create-preview"><img src="' + esc(sc.image.url) + '" alt="Фото"><button type="button" class="icon-btn plain compose-remove" data-act="remove-story-image" aria-label="Убрать фото">✕</button></div>'
        : '<button type="button" class="story-create-photo" data-act="pick-story-image"><span class="story-create-photo-icon">' + ICON.image + '</span><span>Выбрать фото</span></button>') +
      '<textarea class="social-textarea story-create-text" id="storyText" maxlength="' + STORY_MAX_TEXT + '" placeholder="Текст истории…">' + esc(state.storyText) + '</textarea>' +
      '<div class="settings-group">' +
        '<div class="settings-row">' +
          '<span>Только близкие друзья</span>' +
          '<button type="button" class="switch' + (close ? ' on' : '') + '" data-act="toggle-story-close" aria-label="Только близкие друзья"></button>' +
        '</div>' +
      '</div>' +
      closeHtml +
      '<p class="hint" style="padding:0">' + (close
        ? 'История будет видна только выбранным подписчикам и исчезнет через 24 часа.'
        : 'История видна вашим подписчикам и исчезнет через 24 часа.') + '</p>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="publish-story"' + (sc.busy ? ' disabled' : '') + '>' + (sc.busy ? 'Публикуем…' : 'Опубликовать') + '</button>' +
        (sc.image ? '<button type="button" class="btn small" data-act="pick-story-image">Другое фото</button>' : '') +
      '</div>' +
    '</div>';
    openSheet('Новая история', html);
  }

  function publishStory() {
    if (!me || !state.storyCreate || state.storyCreate.busy) return;
    var sc = state.storyCreate;
    var text = String(state.storyText || '').trim().slice(0, STORY_MAX_TEXT);
    if (!text && !sc.image) {
      toast('Добавьте фото или текст истории');
      return;
    }
    var closeIds = [];
    if (sc.closeOnly) {
      closeIds = readCloseFriends(me.id).filter(function (id) { return !!state.followers[id]; });
      if (!closeIds.length) {
        toast('Выберите близких друзей');
        return;
      }
    }
    sc.busy = true;
    renderStoryCreateSheet();
    var chain = Promise.resolve(null);
    if (sc.image && sc.image.blob) {
      chain = chain.then(function () { return uploadImage(sc.image.blob, 'stories'); });
    }
    var storyText = STORY_PREFIX + text + (closeIds.length ? STORY_CLOSE_MARK + closeIds.join(',') + ']]' : '');
    chain.then(function (imageUrl) {
      return sb.from('social_posts').insert({
        author_id: me.id,
        text: storyText,
        image_url: imageUrl || null
      }).select('id').single();
    }).then(function (res) {
      if (!res || res.error) {
        if (state.storyCreate) {
          state.storyCreate.busy = false;
          renderStoryCreateSheet();
        }
        toast(writeErrorText(res && res.error, 'Не удалось опубликовать историю'));
        return;
      }
      toast('История опубликована');
      trackGoal('community_story');
      closeSheet();
      state.storiesLoaded = false;
      state.storiesBusy = false;
      loadStories();
      if (state.view === 'feed') render();
    }).catch(function () {
      if (state.storyCreate) {
        state.storyCreate.busy = false;
        renderStoryCreateSheet();
      }
      toast('Не удалось опубликовать историю');
    });
  }

  // MARK: - Актуальное

  function parseHighlightRow(row) {
    if (!row || !row.id) return null;
    var s = String(row.text || '');
    if (s.indexOf(HIGHLIGHT_PREFIX) !== 0) return null;
    var data = null;
    try {
      data = JSON.parse(s.slice(HIGHLIGHT_PREFIX.length));
    } catch (e) {
      return null;
    }
    if (!data || typeof data !== 'object') return null;
    var title = typeof data.t === 'string' ? data.t.trim().slice(0, HIGHLIGHT_TITLE_MAX) : '';
    if (!title) title = 'Актуальное';
    var cover = typeof data.c === 'string' && /^https?:\/\//i.test(data.c) ? data.c : '';
    var items = [];
    (Array.isArray(data.items) ? data.items : []).forEach(function (it) {
      if (!it || typeof it !== 'object') return;
      var img = typeof it.i === 'string' && /^https?:\/\//i.test(it.i) ? it.i : '';
      var txt = typeof it.t === 'string' ? it.t.slice(0, STORY_MAX_TEXT) : '';
      if (!img && !txt) return;
      items.push({
        img: img,
        txt: txt,
        sid: typeof it.s === 'string' ? it.s.slice(0, 64) : ''
      });
    });
    items = items.slice(0, MAX_HIGHLIGHT_ITEMS);
    if (!items.length) return null;
    return {
      id: row.id,
      authorId: row.author_id || '',
      title: title,
      cover: cover,
      items: items,
      createdAt: row.created_at || ''
    };
  }

  function serializeHighlight(title, coverUrl, items) {
    var data = {
      t: String(title || '').trim().slice(0, HIGHLIGHT_TITLE_MAX),
      c: String(coverUrl || ''),
      items: (items || []).slice(0, MAX_HIGHLIGHT_ITEMS).map(function (it) {
        return {
          i: it.img || '',
          t: (it.txt || '').slice(0, STORY_MAX_TEXT),
          s: it.sid || ''
        };
      })
    };
    return HIGHLIGHT_PREFIX + JSON.stringify(data);
  }

  function highlightsFor(ownerId) {
    if (!state.highlightsByUser || typeof state.highlightsByUser !== 'object') state.highlightsByUser = {};
    if (!state.highlightsByUser[ownerId]) {
      state.highlightsByUser[ownerId] = { list: [], loaded: false, busy: false, seq: 0, promise: null };
    }
    return state.highlightsByUser[ownerId];
  }

  function loadHighlights(ownerId, force) {
    if (!me || !ownerId) return Promise.resolve([]);
    var entry = highlightsFor(ownerId);
    if (!force && entry.loaded) return Promise.resolve(entry.list);
    if (entry.busy && entry.promise) return entry.promise;
    entry.busy = true;
    var seq = ++entry.seq;
    var p = sb.from('social_posts')
      .select('id, author_id, text, created_at')
      .like('text', HIGHLIGHT_PREFIX + '%')
      .eq('author_id', ownerId)
      .order('created_at', { ascending: true })
      .limit(50)
      .then(function (res) {
        if (seq !== entry.seq) return entry.list;
        entry.busy = false;
        entry.loaded = true;
        if (!res || res.error) return entry.list;
        entry.list = (res.data || []).map(parseHighlightRow).filter(Boolean);
        return entry.list;
      }).catch(function () {
        if (seq === entry.seq) {
          entry.busy = false;
          entry.loaded = true;
        }
        return entry.list;
      });
    entry.promise = p;
    return p;
  }

  function cacheHighlightAdd(ownerId, h) {
    if (!h) return;
    var entry = highlightsFor(ownerId);
    entry.list = (entry.list || []).filter(function (x) { return x.id !== h.id; }).concat([h]);
    entry.loaded = true;
    entry.busy = false;
  }

  function cacheHighlightReplace(ownerId, h) {
    if (!h) return;
    var entry = highlightsFor(ownerId);
    entry.list = (entry.list || []).map(function (x) { return x.id === h.id ? h : x; });
    entry.loaded = true;
  }

  function highlightItemsWord(n) {
    var count = Number(n) || 0;
    var m10 = count % 10;
    var m100 = count % 100;
    if (m10 === 1 && m100 !== 11) return 'история';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'истории';
    return 'историй';
  }

  function highlightCoverHtml(h) {
    if (h && h.cover) {
      return '<img class="hl-cover-img" src="' + esc(h.cover) + '" alt="">';
    }
    var fallback = h && h.title ? String(h.title).charAt(0).toUpperCase() : 'А';
    return '<span class="hl-cover-fallback">' + esc(fallback) + '</span>';
  }

  function highlightsRailHtml(ownerId, list, isOwner, selectedId) {
    var html = '<div class="hl-rail" aria-label="Актуальное">';
    for (var i = 0; i < list.length; i++) {
      var h = list[i];
      html += '<button type="button" class="hl-item' + (selectedId === h.id ? ' active' : '') + '" data-act="open-highlight" data-id="' + esc(h.id) + '" data-owner="' + esc(ownerId) + '">' +
        '<span class="hl-ring"><span class="hl-cover">' + highlightCoverHtml(h) + '</span></span>' +
        '<span class="hl-label">' + esc(h.title) + '</span>' +
      '</button>';
    }
    if (isOwner) {
      html += '<button type="button" class="hl-item hl-add-item" data-act="new-highlight" aria-label="Добавить актуальное">' +
        '<span class="hl-ring hl-ring-add"><span class="hl-cover hl-cover-add">+</span></span>' +
        '<span class="hl-label">Добавить</span>' +
      '</button>';
    }
    return html + '</div>';
  }

  function revokeHighlightPic(pic) {
    if (pic && pic.blob && pic.url) {
      try { URL.revokeObjectURL(pic.url); } catch (e) {}
    }
  }

  function resetHighlightSheets() {
    if (state.highlightEditor) {
      revokeHighlightPic(state.highlightEditor.cover);
      revokeHighlightPic(state.highlightEditor.image);
      state.highlightEditor = null;
    }
    if (state.highlightPickStory) {
      revokeHighlightPic(state.highlightPickStory.cover);
      state.highlightPickStory = null;
    }
  }

  function openHighlight(ownerId, highlightId) {
    if (!me) return;
    closeSheet();
    state.highlightOwnerId = ownerId || me.id;
    state.highlightSelected = highlightId || null;
    state.highlightIndex = 0;
    if (state.view !== 'highlights') state.prevView = state.view;
    state.view = 'highlights';
    render();
    loadHighlights(state.highlightOwnerId).then(function () {
      if (state.view === 'highlights' && state.highlightOwnerId === ownerId) render();
    });
  }

  function backFromHighlights() {
    stopHighlightTimer();
    var ownerId = state.highlightOwnerId;
    if (ownerId && ownerId !== me.id) {
      if (state.user && state.user.id === ownerId) {
        state.view = 'user';
        render();
        return;
      }
      openUser(ownerId);
      return;
    }
    state.view = 'profile';
    render();
  }

  function stopHighlightTimer() {
    if (highlightTimer) {
      clearTimeout(highlightTimer);
      highlightTimer = null;
    }
  }

  function scheduleHighlightTimer(highlight) {
    stopHighlightTimer();
    if (!highlight || state.view !== 'highlights') return;
    var items = highlight.items || [];
    var idx = state.highlightIndex || 0;
    if (!items.length || idx >= items.length - 1) return;
    highlightTimer = setTimeout(function () {
      highlightTimer = null;
      if (state.view !== 'highlights') return;
      var ownerId = state.highlightOwnerId || me.id;
      var entry = highlightsFor(ownerId);
      var cur = null;
      for (var i = 0; i < entry.list.length; i++) {
        if (entry.list[i].id === state.highlightSelected) { cur = entry.list[i]; break; }
      }
      if (!cur) return;
      var max = (cur.items || []).length - 1;
      if (state.highlightIndex < max) {
        state.highlightIndex++;
        render();
      }
    }, STORY_DURATION_MS);
  }

  function stepHighlight(delta) {
    var ownerId = state.highlightOwnerId || me.id;
    var entry = highlightsFor(ownerId);
    var selected = null;
    for (var i = 0; i < entry.list.length; i++) {
      if (entry.list[i].id === state.highlightSelected) { selected = entry.list[i]; break; }
    }
    if (!selected) return;
    var items = selected.items || [];
    if (!items.length) return;
    var idx = (state.highlightIndex || 0) + delta;
    if (idx < 0) idx = 0;
    if (idx > items.length - 1) idx = items.length - 1;
    state.highlightIndex = idx;
    render();
  }

  function highlightViewerHtml(h) {
    var items = h.items || [];
    var idx = Math.max(0, Math.min(state.highlightIndex || 0, items.length - 1));
    state.highlightIndex = idx;
    var item = items[idx];
    var bars = '';
    for (var i = 0; i < items.length; i++) {
      var cls = i < idx ? ' done' : (i === idx ? ' current' : '');
      bars += '<span class="story-bar' + cls + '"><span class="story-bar-fill"' +
        (cls === ' current' ? ' style="animation-duration:' + STORY_DURATION_MS + 'ms"' : '') +
        '></span></span>';
    }
    var media = item.img
      ? '<img class="hl-image" src="' + esc(item.img) + '" alt="">'
      : '<div class="hl-text-only"><p class="hl-text-card">' + esc(item.txt || '') + '</p></div>';
    var caption = item.img && item.txt ? '<div class="hl-caption">' + esc(item.txt) + '</div>' : '';
    var nav = '';
    if (items.length > 1) {
      nav = '<button type="button" class="story-nav story-nav-prev" data-act="highlight-prev" aria-label="Предыдущая история"></button>' +
        '<button type="button" class="story-nav story-nav-next" data-act="highlight-next" aria-label="Следующая история"></button>';
    }
    return '<div class="card hl-viewer-card">' +
      '<div class="hl-viewer-top">' +
        '<span class="hl-viewer-title">' + esc(h.title) + '</span>' +
        '<span class="hl-viewer-count">' + (idx + 1) + ' / ' + items.length + '</span>' +
      '</div>' +
      '<div class="hl-viewer">' +
        '<div class="story-progress hl-progress">' + bars + '</div>' +
        '<div class="hl-stage">' + media + caption + nav + '</div>' +
      '</div>' +
    '</div>';
  }

  function renderHighlights(root) {
    var ownerId = state.highlightOwnerId || me.id;
    var entry = highlightsFor(ownerId);
    var isOwner = ownerId === me.id;
    if (!entry.loaded && !entry.busy) {
      loadHighlights(ownerId).then(function () {
        if (state.view === 'highlights' && state.highlightOwnerId === ownerId) render();
      });
    }
    var list = entry.list || [];
    var selected = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.highlightSelected) { selected = list[i]; break; }
    }
    if (!selected && list.length) {
      selected = list[0];
      state.highlightSelected = selected.id;
      state.highlightIndex = 0;
    }
    if (!selected) state.highlightSelected = null;
    var ownerInfo = ownerId === me.id ? me : (state.user && state.user.id === ownerId ? state.user : null);
    var html = '<div class="view-head">' +
      '<button type="button" class="icon-btn plain" data-act="highlights-back" aria-label="Назад">' + ICON.back + '</button>' +
      '<h1>Актуальное</h1>' +
      (ownerInfo && ownerInfo.nick ? '<span class="hl-owner">@' + esc(ownerInfo.nick) + '</span>' : '') +
    '</div>';
    if ((entry.loaded || list.length) && (list.length || isOwner)) {
      html += '<div class="card hl-covers-card">' + highlightsRailHtml(ownerId, list, isOwner, selected ? selected.id : null) + '</div>';
    } else if (!entry.loaded) {
      html += '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>';
    }
    if (entry.loaded && !list.length) {
      html += '<div class="card hl-empty">' +
        '<p class="hint" style="padding:0">' + (isOwner
          ? 'Сохраните первую историю в актуальное: откройте свою историю и нажмите «В актуальное» или создайте новое кнопкой «+».'
          : 'Пока нет актуального.') + '</p>' +
        (isOwner ? '<div class="card-actions"><button type="button" class="btn gold small" data-act="new-highlight">Создать актуальное</button></div>' : '') +
      '</div>';
    } else if (selected) {
      html += highlightViewerHtml(selected);
    }
    root.innerHTML = html;
    if (selected) scheduleHighlightTimer(selected);
  }

  function openNewHighlightEditor() {
    if (!me) return;
    resetHighlightSheets();
    state.highlightEditor = { title: '', cover: null, image: null, text: '', busy: false };
    renderHighlightEditorSheet();
  }

  function renderHighlightEditorSheet() {
    var ed = state.highlightEditor;
    if (!ed) return;
    var coverUI = ed.cover
      ? '<div class="hl-cover-preview"><img src="' + esc(ed.cover.url) + '" alt="Обложка"><button type="button" class="icon-btn plain compose-remove" data-act="remove-highlight-cover" aria-label="Убрать обложку">✕</button></div>'
      : '';
    var imageUI = ed.image
      ? '<div class="hl-edit-image"><img src="' + esc(ed.image.url) + '" alt="Фото"><button type="button" class="icon-btn plain compose-remove" data-act="remove-highlight-image" aria-label="Убрать фото">✕</button></div>'
      : '<button type="button" class="story-create-photo" data-act="pick-highlight-image"><span class="story-create-photo-icon">' + ICON.image + '</span><span>Выбрать фото истории</span></button>';
    var html = '<div class="hl-editor">' +
      '<label class="social-label">Название<input class="social-input" id="highlightTitle" type="text" maxlength="' + HIGHLIGHT_TITLE_MAX + '" placeholder="Например, Умра" autocomplete="off" value="' + esc(ed.title) + '"></label>' +
      '<div class="hl-field">' +
        '<span class="social-label">Обложка</span>' +
        '<div class="hl-cover-pick">' + coverUI +
          '<button type="button" class="btn small" data-act="pick-highlight-cover">' + (ed.cover ? 'Другая обложка' : 'Выбрать обложку') + '</button>' +
        '</div>' +
        (ed.cover ? '' : '<p class="hint" style="padding:0">Если не выбрать, обложкой станет фото истории или первая буква названия.</p>') +
      '</div>' +
      '<div class="hl-field">' +
        '<span class="social-label">История</span>' +
        imageUI +
        '<textarea class="social-textarea story-create-text" id="highlightStoryText" maxlength="' + STORY_MAX_TEXT + '" placeholder="Текст истории…">' + esc(ed.text) + '</textarea>' +
      '</div>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="save-highlight"' + (ed.busy ? ' disabled' : '') + '>' + (ed.busy ? 'Сохраняем…' : 'Сохранить') + '</button>' +
      '</div>' +
    '</div>';
    openSheet('Новое актуальное', html);
  }

  function saveNewHighlight() {
    var ed = state.highlightEditor;
    if (!me || !ed || ed.busy) return;
    var title = String(ed.title || '').trim().slice(0, HIGHLIGHT_TITLE_MAX);
    if (!title) { toast('Введите название'); return; }
    var text = String(ed.text || '').trim().slice(0, STORY_MAX_TEXT);
    if (!text && !(ed.image && ed.image.blob)) {
      toast('Добавьте фото или текст истории');
      return;
    }
    ed.busy = true;
    renderHighlightEditorSheet();
    var imageUrl = '';
    var coverUrl = '';
    var chain = Promise.resolve();
    if (ed.image && ed.image.blob) {
      chain = chain.then(function () {
        return uploadImage(ed.image.blob, 'highlights').then(function (url) { imageUrl = url; });
      });
    }
    if (ed.cover && ed.cover.blob) {
      chain = chain.then(function () {
        return uploadImage(ed.cover.blob, 'highlights').then(function (url) { coverUrl = url; });
      });
    }
    chain.then(function () {
      var cover = coverUrl || imageUrl || '';
      var rowText = serializeHighlight(title, cover, [{ img: imageUrl, txt: text, sid: '' }]);
      return sb.from('social_posts').insert({
        author_id: me.id,
        text: rowText,
        image_url: cover || null
      }).select('id, author_id, text, created_at').single();
    }).then(function (res) {
      if (!state.highlightEditor) return;
      if (!res || res.error || !res.data) {
        ed.busy = false;
        renderHighlightEditorSheet();
        toast('Не удалось сохранить');
        return;
      }
      var h = parseHighlightRow(res.data);
      closeSheet();
      if (h) cacheHighlightAdd(me.id, h);
      toast('Сохранено в актуальное');
      state.highlightOwnerId = me.id;
      state.highlightSelected = h ? h.id : null;
      state.highlightIndex = 0;
      state.view = 'highlights';
      render();
    }).catch(function () {
      if (state.highlightEditor) {
        ed.busy = false;
        renderHighlightEditorSheet();
      }
      toast('Не удалось сохранить');
    });
  }

  function openStoryToHighlight(storyId) {
    if (!me || !storyId) return;
    var g = storyGroupFor(me.id);
    var found = null;
    if (g && g.items) {
      for (var i = 0; i < g.items.length; i++) {
        if (g.items[i].id === storyId) { found = g.items[i]; break; }
      }
    }
    if (!found) { toast('История не найдена'); return; }
    hideStoryViewer();
    resetHighlightSheets();
    state.highlightPickStory = {
      sid: found.id,
      imgUrl: found.imageUrl || '',
      txt: found.caption || '',
      cover: null,
      title: '',
      busy: false
    };
    openSheet('В актуальное', '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>');
    loadHighlights(me.id, true).then(function () {
      if (state.highlightPickStory) renderStoryToHighlightSheet();
    });
  }

  function renderStoryToHighlightSheet() {
    var ps = state.highlightPickStory;
    if (!ps) return;
    var entry = highlightsFor(me.id);
    var existing = entry.list || [];
    var html = '<div class="hl-pick">';
    if (existing.length) {
      html += '<p class="eyebrow" style="margin:0">Добавить в актуальное</p><div class="hl-pick-list">';
      for (var i = 0; i < existing.length; i++) {
        var h = existing[i];
        html += '<button type="button" class="group-pick-row hl-pick-row" data-act="add-story-to-highlight" data-id="' + esc(h.id) + '">' +
          '<span class="hl-ring hl-ring-sm"><span class="hl-cover">' + highlightCoverHtml(h) + '</span></span>' +
          '<span class="group-pick-text">' +
            '<span class="person-name">' + esc(h.title) + '</span>' +
            '<span class="person-sub">' + h.items.length + ' ' + highlightItemsWord(h.items.length) + '</span>' +
          '</span>' +
          '<span class="group-pick-check">›</span>' +
        '</button>';
      }
      html += '</div>';
    }
    html += '<p class="eyebrow" style="margin:8px 0 0">Новое актуальное</p>' +
      '<label class="social-label">Название<input class="social-input" id="highlightPickTitle" type="text" maxlength="' + HIGHLIGHT_TITLE_MAX + '" placeholder="Например, Умра" autocomplete="off" value="' + esc(ps.title) + '"></label>' +
      '<div class="hl-cover-pick">' +
        (ps.cover
          ? '<div class="hl-cover-preview"><img src="' + esc(ps.cover.url) + '" alt="Обложка"><button type="button" class="icon-btn plain compose-remove" data-act="remove-highlight-pick-cover" aria-label="Убрать обложку">✕</button></div>'
          : (ps.imgUrl ? '<div class="hl-cover-preview"><img src="' + esc(ps.imgUrl) + '" alt="Обложка"></div>' : '')) +
        '<button type="button" class="btn small" data-act="pick-highlight-pick-cover">' + (ps.cover ? 'Другая обложка' : 'Выбрать обложку') + '</button>' +
      '</div>' +
      '<p class="hint" style="padding:0">' + (ps.cover
        ? 'Обложка выбрана.'
        : (ps.imgUrl ? 'Обложкой станет фото истории — можно выбрать другое.' : 'Обложкой станет первая буква названия — можно выбрать фото.')) + '</p>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="save-story-highlight"' + (ps.busy ? ' disabled' : '') + '>' + (ps.busy ? 'Сохраняем…' : 'Создать') + '</button>' +
      '</div>' +
    '</div>';
    openSheet('В актуальное', html);
  }

  function addStoryToHighlight(highlightId) {
    var ps = state.highlightPickStory;
    if (!me || !ps || !highlightId || ps.busy) return;
    var entry = highlightsFor(me.id);
    var target = null;
    for (var i = 0; i < entry.list.length; i++) {
      if (entry.list[i].id === highlightId) { target = entry.list[i]; break; }
    }
    if (!target) return;
    if (target.items.length >= MAX_HIGHLIGHT_ITEMS) {
      toast('В актуальном может быть не больше ' + MAX_HIGHLIGHT_ITEMS + ' историй');
      return;
    }
    if (ps.sid) {
      for (var j = 0; j < target.items.length; j++) {
        if (target.items[j].sid && target.items[j].sid === ps.sid) {
          toast('Эта история уже в актуальном');
          return;
        }
      }
    }
    ps.busy = true;
    renderStoryToHighlightSheet();
    var items = target.items.concat([{ img: ps.imgUrl, txt: ps.txt, sid: ps.sid || '' }]).slice(0, MAX_HIGHLIGHT_ITEMS);
    var rowText = serializeHighlight(target.title, target.cover, items);
    sb.from('social_posts').update({ text: rowText }).eq('id', target.id).select('id, author_id, text, created_at').single().then(function (res) {
      if (!state.highlightPickStory) return;
      if (!res || res.error || !res.data) {
        ps.busy = false;
        renderStoryToHighlightSheet();
        toast('Не удалось сохранить');
        return;
      }
      var updated = parseHighlightRow(res.data) || target;
      cacheHighlightReplace(me.id, updated);
      closeSheet();
      toast('Добавлено в «' + (updated.title || target.title) + '»');
      if (state.view === 'profile' || state.view === 'user' || state.view === 'highlights') render();
    }).catch(function () {
      if (state.highlightPickStory) {
        ps.busy = false;
        renderStoryToHighlightSheet();
      }
      toast('Нет связи с сервером');
    });
  }

  function saveStoryAsNewHighlight() {
    var ps = state.highlightPickStory;
    if (!me || !ps || ps.busy) return;
    var title = String(ps.title || '').trim().slice(0, HIGHLIGHT_TITLE_MAX);
    if (!title) { toast('Введите название'); return; }
    ps.busy = true;
    renderStoryToHighlightSheet();
    var coverUrl = '';
    var chain = Promise.resolve();
    if (ps.cover && ps.cover.blob) {
      chain = chain.then(function () {
        return uploadImage(ps.cover.blob, 'highlights').then(function (url) { coverUrl = url; });
      });
    }
    chain.then(function () {
      var cover = coverUrl || ps.imgUrl || '';
      var rowText = serializeHighlight(title, cover, [{ img: ps.imgUrl, txt: ps.txt, sid: ps.sid || '' }]);
      return sb.from('social_posts').insert({
        author_id: me.id,
        text: rowText,
        image_url: cover || null
      }).select('id, author_id, text, created_at').single();
    }).then(function (res) {
      if (!state.highlightPickStory) return;
      if (!res || res.error || !res.data) {
        ps.busy = false;
        renderStoryToHighlightSheet();
        toast('Не удалось сохранить');
        return;
      }
      var h = parseHighlightRow(res.data);
      closeSheet();
      if (h) cacheHighlightAdd(me.id, h);
      toast('Сохранено в актуальное');
      if (state.view === 'profile' || state.view === 'user' || state.view === 'highlights') render();
    }).catch(function () {
      if (state.highlightPickStory) {
        ps.busy = false;
        renderStoryToHighlightSheet();
      }
      toast('Нет связи с сервером');
    });
  }

  function ensureConversation(otherId) {
    var pair = conversationPair(me.id, otherId);
    var find = function () {
      return sb.from('social_conversations')
        .select('id')
        .eq('user_a', pair.user_a)
        .eq('user_b', pair.user_b)
        .maybeSingle();
    };
    return find().then(function (res) {
      if (res && res.error) throw res.error;
      if (res && res.data && res.data.id) return res.data.id;
      return sb.from('social_conversations').insert(pair).select('id').single().then(function (ins) {
        if (ins && ins.error) {
          if (/duplicate/i.test(ins.error.message || '')) {
            return find().then(function (again) {
              if (again && again.data && again.data.id) return again.data.id;
              throw ins.error;
            });
          }
          throw ins.error;
        }
        if (!ins || !ins.data) throw new Error('conversation');
        return ins.data.id;
      });
    });
  }

  function sendStoryReply() {
    var v = state.storyViewer;
    if (!v || !me || storyReplyBusy) return;
    var authorId = v.groupId;
    if (!authorId || authorId === me.id) return;
    var input = $('storyReplyInput');
    var text = input ? String(input.value || '').trim() : '';
    if (!text) return;
    storyReplyBusy = true;
    sb.from('social_profiles')
      .select('id, nick, name, gender, avatar_url, dm_policy, is_private, bio')
      .eq('id', authorId)
      .maybeSingle()
      .then(function (pres) {
        var target = pres && !pres.error && pres.data ? pres.data : null;
        if (target && !dmAllowed(target)) {
          storyReplyBusy = false;
          toast(dmHint(target) || 'Пользователь ограничил личные сообщения');
          return null;
        }
        return ensureConversation(authorId);
      }).then(function (convId) {
        if (!convId) return null;
        return sb.from('social_messages').insert({
          conversation_id: convId,
          sender_id: me.id,
          text: ('Ответ на историю: ' + text).slice(0, 4000)
        });
      }).then(function (res) {
        if (!res) return;
        storyReplyBusy = false;
        if (res.error) {
          var em = res.error.message || '';
          toast(/row-level security/i.test(em) ? 'Пользователь ограничил личные сообщения' : 'Не удалось отправить ответ');
          return;
        }
        var inp = $('storyReplyInput');
        if (inp) {
          inp.value = '';
          try { inp.blur(); } catch (e) {}
        }
        toast('Ответ отправлен');
      }).catch(function (err) {
        storyReplyBusy = false;
        var msg = err && err.message ? err.message : '';
        if (/row-level security/i.test(msg)) toast('Пользователь ограничил личные сообщения');
        else toast('Не удалось отправить ответ');
      });
  }

  function renderFeed(root) {
    var composePhotos = '';
    if (state.composeImages && state.composeImages.length) {
      composePhotos = '<div class="compose-photos">';
      for (var ci = 0; ci < state.composeImages.length; ci++) {
        composePhotos += '<div class="compose-photo-item">' +
          '<img src="' + esc(state.composeImages[ci].url) + '" alt="Фото">' +
          '<button type="button" class="icon-btn plain compose-remove" data-act="remove-compose-image" data-v="' + ci + '" aria-label="Убрать фото">✕</button>' +
        '</div>';
      }
      composePhotos += '</div><p class="hint" style="padding:0">Фото: ' + state.composeImages.length + ' из ' + MAX_PHOTOS + '</p>';
    }
    var composer = '<div class="card social-composer">' +
        '<p class="eyebrow">Новая запись</p>' +
        '<textarea class="social-textarea" id="composeText" placeholder="Чем поделитесь?" maxlength="4000">' + esc(state.composeText) + '</textarea>' +
        composePhotos +
        (state.composeVideo
          ? '<div class="compose-photo compose-video"><video class="compose-video-el" src="' + esc(state.composeVideo.url) + '" controls playsinline preload="metadata"></video><button type="button" class="icon-btn plain compose-remove" data-act="remove-compose-video" aria-label="Убрать видео">✕</button></div>'
          : '') +
        pollComposerHtml() +
        '<div class="compose-row">' +
          '<button type="button" class="btn small" data-act="pick-compose-image">' + ICON.image + '<span>Фото</span></button>' +
          '<button type="button" class="btn small" data-act="pick-compose-video">' + ICON.video + '<span>Видео</span></button>' +
          '<button type="button" class="btn small' + (state.composePoll ? ' active' : '') + '" data-act="open-poll">Опрос</button>' +
          '<span class="hint compose-vis">Видно: ' + esc(visibilityLabel(me.visibility)) + '</span>' +
          '<button type="button" class="btn gold small" data-act="publish"' + (state.composeBusy ? ' disabled' : '') + '>' + (state.composeBusy ? 'Публикуем…' : 'Опубликовать') + '</button>' +
        '</div>' +
      '</div>';
    var list = '';
    var welcome = state.justSignedUp
      ? '<div class="card social-welcome">' +
          '<p class="eyebrow">Аккаунт создан</p>' +
          '<p class="card-text">Добро пожаловать в Бадр! Имя и фото можно добавить в настройках профиля.</p>' +
          '<div class="card-actions"><button type="button" class="btn small" data-act="dismiss-welcome">Понятно</button></div>' +
        '</div>'
      : '';
    if (!state.feed.length) {
      list = '<div class="social-empty"><p class="hint">' + (state.feedBusy ? 'Загружаем ленту…' : 'Пока нет записей. Напишите первую!') + '</p></div>';
    } else {
      for (var i = 0; i < state.feed.length; i++) list += postCard(state.feed[i]);
      if (!state.feedDone) {
        list += '<button type="button" class="btn more-btn" data-act="load-more"' + (state.feedBusy ? ' disabled' : '') + '>' + (state.feedBusy ? 'Загрузка…' : 'Показать ещё') + '</button>';
      }
    }
    root.innerHTML = welcome + storiesRailHtml() + composer + '<div class="social-list">' + list + '</div>';
    bindCarousels(root);
    if (!state.storiesLoaded && !state.storiesBusy) loadStories();
    if (pendingPostFocus) {
      var focusId = pendingPostFocus;
      var focusCard = root.querySelector('[data-post="' + focusId + '"]');
      if (focusCard) {
        pendingPostFocus = null;
        setTimeout(function () {
          if (focusCard.scrollIntoView) focusCard.scrollIntoView({ block: 'center', behavior: 'smooth' });
          focusCard.classList.add('post-focus');
          setTimeout(function () { focusCard.classList.remove('post-focus'); }, 2400);
        }, 80);
      }
    }
    if (!state.feedLoaded && !state.feedBusy) loadFeed(true);
  }

  function pollComposerHtml() {
    var poll = state.composePoll;
    if (!poll) return '';
    var html = '<div class="poll-editor">' +
      '<div class="poll-editor-head">' +
        '<span class="eyebrow" style="margin:0">Опрос</span>' +
        '<button type="button" class="link-btn small" data-act="remove-poll">Убрать</button>' +
      '</div>' +
      '<input class="social-input" id="pollQuestion" type="text" maxlength="200" placeholder="Вопрос опроса" autocomplete="off" value="' + esc(poll.q) + '">';
    for (var i = 0; i < poll.options.length; i++) {
      html += '<div class="poll-option-row">' +
        '<input class="social-input" id="pollOption-' + i + '" type="text" maxlength="100" placeholder="Вариант ' + (i + 1) + '" autocomplete="off" value="' + esc(poll.options[i]) + '">' +
        (poll.options.length > 2
          ? '<button type="button" class="icon-btn plain" data-act="remove-poll-option" data-v="' + i + '" aria-label="Убрать вариант">✕</button>'
          : '') +
      '</div>';
    }
    if (poll.options.length < 4) {
      html += '<button type="button" class="btn small" data-act="add-poll-option">+ Добавить вариант</button>';
    }
    html += '</div>';
    return html;
  }

  function isVideoUrl(url) {
    return /\.(mp4|mov|m4v|webm|3gp)(\?|#|$)/i.test(String(url || ''));
  }

  function mediaHtml(post) {
    if (post.videoUrl) {
      return '<div class="post-video-wrap">' +
        '<video class="post-video" src="' + esc(post.videoUrl) + '" playsinline preload="metadata" controls></video>' +
        '<button type="button" class="post-video-play" data-act="play-video" aria-label="Воспроизвести">▶</button>' +
      '</div>';
    }
    var images = post.images && post.images.length ? post.images : (post.imageUrl ? [post.imageUrl] : []);
    if (!images.length) return '';
    if (images.length === 1) {
      return '<button type="button" class="post-image-btn" data-act="open-photo" data-url="' + esc(images[0]) + '" aria-label="Открыть фото">' +
        '<img class="post-image" src="' + esc(images[0]) + '" alt="Фото" loading="lazy">' +
      '</button>';
    }
    var slides = '';
    var dots = '';
    for (var i = 0; i < images.length; i++) {
      slides += '<button type="button" class="post-carousel-slide" data-act="open-photo" data-url="' + esc(images[i]) + '" aria-label="Открыть фото ' + (i + 1) + '">' +
        '<img class="post-image" src="' + esc(images[i]) + '" alt="Фото ' + (i + 1) + '" loading="lazy">' +
      '</button>';
      dots += '<span class="post-carousel-dot' + (i === 0 ? ' active' : '') + '"></span>';
    }
    return '<div class="post-carousel">' +
      '<div class="post-carousel-track">' + slides + '</div>' +
      '<div class="post-carousel-dots" aria-hidden="true">' + dots + '</div>' +
    '</div>';
  }

  function bindCarousels(root) {
    if (!root || !root.querySelectorAll) return;
    var tracks = root.querySelectorAll('.post-carousel-track');
    for (var i = 0; i < tracks.length; i++) {
      (function (track) {
        if (track.getAttribute('data-bound')) return;
        track.setAttribute('data-bound', '1');
        var update = function () {
          var w = track.clientWidth || 1;
          var idx = Math.round(track.scrollLeft / w);
          var wrap = track.parentNode;
          if (!wrap) return;
          var dots = wrap.querySelectorAll('.post-carousel-dot');
          for (var d = 0; d < dots.length; d++) {
            dots[d].classList.toggle('active', d === idx);
          }
        };
        track.addEventListener('scroll', update, { passive: true });
      })(tracks[i]);
    }
  }

  function renderPhotoViewer() {
    var pv = $('photoViewer');
    if (!pv || !photoViewerUrls.length) return;
    var url = photoViewerUrls[photoViewerIndex];
    var total = photoViewerUrls.length;
    var html = '<div class="photo-viewer-panel">' +
      '<button type="button" class="icon-btn plain photo-viewer-close" data-act="close-photo" aria-label="Закрыть">✕</button>';
    if (total > 1) {
      html += '<button type="button" class="icon-btn plain photo-viewer-nav photo-viewer-prev" data-act="photo-prev" aria-label="Предыдущее фото"' + (photoViewerIndex <= 0 ? ' disabled' : '') + '>‹</button>' +
        '<button type="button" class="icon-btn plain photo-viewer-nav photo-viewer-next" data-act="photo-next" aria-label="Следующее фото"' + (photoViewerIndex >= total - 1 ? ' disabled' : '') + '>›</button>' +
        '<span class="photo-viewer-count">' + (photoViewerIndex + 1) + ' / ' + total + '</span>';
    }
    html += '<img class="photo-viewer-img" src="' + esc(url) + '" alt="Фото"></div>';
    pv.innerHTML = html;
    pv.hidden = false;
    document.body.classList.add('photo-open');
  }

  function openPhotoViewer(url, gallery, index) {
    var list = [];
    if (Array.isArray(gallery)) {
      for (var i = 0; i < gallery.length; i++) {
        if (gallery[i] && /^https?:\/\//i.test(gallery[i])) list.push(gallery[i]);
      }
    }
    if (!list.length && url) list = [url];
    if (!list.length) return;
    var idx = Number(index);
    if (!isFinite(idx) || idx < 0 || idx >= list.length) idx = 0;
    photoViewerUrls = list;
    photoViewerIndex = idx;
    renderPhotoViewer();
  }

  function stepPhotoViewer(delta) {
    if (photoViewerUrls.length < 2) return;
    var next = photoViewerIndex + delta;
    if (next < 0 || next >= photoViewerUrls.length) return;
    photoViewerIndex = next;
    renderPhotoViewer();
  }

  function closePhotoViewer() {
    var pv = $('photoViewer');
    photoViewerUrls = [];
    photoViewerIndex = 0;
    if (!pv || pv.hidden) return;
    pv.hidden = true;
    pv.innerHTML = '';
    document.body.classList.remove('photo-open');
  }

  function votesWord(n) {
    var m10 = n % 10;
    var m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'голос';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'голоса';
    return 'голосов';
  }

  function pollHtml(post) {
    var poll = post && post.poll;
    if (!poll) return '';
    var options = poll.options || [];
    var votes = post.pollVotes || [];
    var total = 0;
    for (var v = 0; v < options.length; v++) total += votes[v] || 0;
    var myVote = typeof post.pollMyVote === 'number' ? post.pollMyVote : -1;
    var voted = myVote >= 0;
    var html = '<div class="poll-box" data-poll="' + esc(post.id) + '">' +
      '<div class="poll-question">' + esc(poll.question) + '</div>';
    for (var i = 0; i < options.length; i++) {
      var count = votes[i] || 0;
      var pct = total > 0 ? Math.round(count * 100 / total) : 0;
      if (voted) {
        html += '<button type="button" class="poll-option poll-result' + (i === myVote ? ' mine' : '') + '" data-act="poll-vote" data-post="' + esc(post.id) + '" data-v="' + i + '">' +
          '<span class="poll-fill" style="width:' + pct + '%"></span>' +
          '<span class="poll-label">' + esc(options[i]) + '</span>' +
          '<span class="poll-pct">' + pct + '%</span>' +
        '</button>';
      } else {
        html += '<button type="button" class="poll-option" data-act="poll-vote" data-post="' + esc(post.id) + '" data-v="' + i + '">' +
          '<span class="poll-radio"></span>' +
          '<span class="poll-label">' + esc(options[i]) + '</span>' +
        '</button>';
      }
    }
    html += '<div class="poll-foot">' + (voted ? (total + ' ' + votesWord(total)) : 'Нажмите на вариант ответа') + '</div>';
    html += '</div>';
    return html;
  }

  function postCard(post) {
    var isRepost = !!post.repostOf;
    var liked = post.likeIds.indexOf(me.id) !== -1;
    var mine = post.authorId === me.id;
    var commentsOpen = !!state.commentsOpen[post.id];
    var comments = state.comments[post.id] || [];
    var commentsHtml = '';
    if (commentsOpen) {
      var replyTarget = null;
      if (state.commentReply && state.commentReply[post.id]) {
        var replyId = state.commentReply[post.id].commentId;
        for (var ri = 0; ri < comments.length; ri++) {
          if (comments[ri].id === replyId) { replyTarget = comments[ri]; break; }
        }
        if (!replyTarget) delete state.commentReply[post.id];
      }
      commentsHtml = '<div class="post-comments">' +
        commentsThreadHtml(post, comments, mine) +
        (!comments.length ? '<p class="hint">Комментариев пока нет.</p>' : '') +
        (replyTarget
          ? '<div class="comment-reply-quote">' +
              '<div class="comment-reply-quote-text">' +
                '<span class="comment-reply-label">Ответ для ' + esc(replyTarget.author.name || replyTarget.author.nick || 'пользователя') + '</span>' +
                '<span class="comment-reply-snippet">' + esc(previewText(replyTarget.text, 120)) + '</span>' +
              '</div>' +
              '<button type="button" class="icon-btn plain comment-reply-cancel" data-act="cancel-comment-reply" data-post="' + esc(post.id) + '" aria-label="Отменить ответ">✕</button>' +
            '</div>'
          : '') +
        '<div class="comment-input-row">' +
          '<input class="social-input comment-input" id="commentInput-' + esc(post.id) + '" data-post="' + esc(post.id) + '" type="text" placeholder="' + (replyTarget ? esc('Ответить ' + (replyTarget.author.name || replyTarget.author.nick || 'пользователю') + '…') : 'Комментарий…') + '" maxlength="1000">' +
          '<button type="button" class="btn gold small" data-act="send-comment" data-id="' + esc(post.id) + '">' + (replyTarget ? 'Ответить' : 'Отправить') + '</button>' +
        '</div>' +
      '</div>';
    }
    var contentHtml = '';
    var pollContent = pollHtml(post);
    if (isRepost) {
      var ra = post.repostAuthor;
      contentHtml = '<p class="repost-label">Репост</p>' +
        '<div class="repost-quote">' +
          (ra
            ? '<div class="post-head">' +
                '<button type="button" class="post-author" data-act="open-user" data-id="' + esc(ra.id) + '">' +
                  avatarHtml(ra, 'sm') +
                  '<span class="post-author-text">' +
                    '<span class="post-name">' + esc(ra.name || ra.nick) + '</span>' +
                    '<span class="post-nick">@' + esc(ra.nick) + '</span>' +
                  '</span>' +
                '</button>' +
              '</div>'
            : '') +
          (post.text ? '<p class="post-text">' + linkifyMentions(post.text) + '</p>' : '') +
          pollContent +
          mediaHtml(post) +
        '</div>';
    } else {
      contentHtml = (post.text ? '<p class="post-text">' + linkifyMentions(post.text) + '</p>' : '') +
        pollContent +
        mediaHtml(post);
    }
    var repostTarget = isRepost ? post.repostOf : post.id;
    var bookmarked = isBookmarked(post.id);
    return '<article class="card post-card" data-post="' + esc(post.id) + '">' +
      (post.pinned ? '<p class="pinned-label">' + ICON.pin + '<span>Закреплено</span></p>' : '') +
      '<div class="post-head">' +
        '<button type="button" class="post-author" data-act="open-user" data-id="' + esc(post.author.id) + '">' +
          avatarHtml(post.author, 'sm') +
          '<span class="post-author-text">' +
            '<span class="post-name">' + esc(post.author.name || post.author.nick) + '</span>' +
            '<span class="post-nick">@' + esc(post.author.nick) + ' · ' + esc(timeAgo(post.createdAt)) + (post.edited ? ' · изменено' : '') + '</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="icon-btn plain post-menu" data-act="post-menu" data-id="' + esc(post.id) + '" aria-label="Действия">⋯</button>' +
      '</div>' +
      contentHtml +
      '<div class="post-actions">' +
        '<button type="button" class="post-action' + (liked ? ' liked' : '') + '" data-act="like" data-id="' + esc(post.id) + '" aria-label="Нравится">' + (liked ? ICON.heartFilled : ICON.heart) + '<span>' + (post.likeIds.length ? post.likeIds.length : '') + '</span></button>' +
        '<button type="button" class="post-action" data-act="comments" data-id="' + esc(post.id) + '" aria-label="Комментарии">' + ICON.comment + '<span>' + (post.commentsCount ? post.commentsCount : '') + '</span></button>' +
        '<button type="button" class="post-action" data-act="forward-post" data-id="' + esc(post.id) + '" aria-label="Переслать">' + ICON.share + '</button>' +
        (!mine && repostTarget
          ? '<button type="button" class="post-action" data-act="repost" data-id="' + esc(repostTarget) + '" aria-label="Репост">' + ICON.repost + '</button>'
          : '') +
        '<button type="button" class="post-action bookmark-btn' + (bookmarked ? ' saved' : '') + '" data-act="bookmark" data-id="' + esc(post.id) + '" aria-label="' + (bookmarked ? 'Убрать из закладок' : 'В закладки') + '">' + (bookmarked ? ICON.bookmarkFilled : ICON.bookmark) + '</button>' +
      '</div>' +
      commentsHtml +
    '</article>';
  }

  function commentRowHtml(post, c, depth, postMine) {
    var level = Math.min(depth || 0, 2);
    var likeIds = c.likeIds || [];
    var liked = likeIds.indexOf(me.id) !== -1;
    var name = c.author.name || c.author.nick || 'Пользователь';
    var canDelete = c.authorId === me.id || postMine || isStaff();
    return '<div class="comment-row' + (level ? ' comment-reply comment-depth-' + level : '') + '" data-comment="' + esc(c.id) + '">' +
      '<div class="comment-head">' +
        '<span class="comment-name">' + esc(name) + '</span>' +
        '<span class="comment-time">' + esc(timeAgo(c.createdAt)) + '</span>' +
        (canDelete ? '<button type="button" class="link-btn small" data-act="delete-comment" data-id="' + esc(c.id) + '" data-post="' + esc(post.id) + '">Убрать</button>' : '') +
      '</div>' +
      '<div class="comment-text">' + linkifyMentions(c.text) + '</div>' +
      '<div class="comment-actions">' +
        '<button type="button" class="comment-action comment-like-btn' + (liked ? ' liked' : '') + '" data-act="like-comment" data-id="' + esc(c.id) + '" data-post="' + esc(post.id) + '" aria-label="' + (liked ? 'Убрать отметку' : 'Нравится') + '">' + (liked ? ICON.heartFilled : ICON.heart) + '<span>' + likeIds.length + '</span></button>' +
        '<button type="button" class="comment-action comment-reply-btn" data-act="reply-comment" data-id="' + esc(c.id) + '" data-post="' + esc(post.id) + '">Ответить</button>' +
      '</div>' +
    '</div>';
  }

  function commentsThreadHtml(post, comments, postMine) {
    if (!comments.length) return '';
    var byId = {};
    var children = {};
    var roots = [];
    comments.forEach(function (c) {
      if (c && c.id) byId[c.id] = c;
    });
    comments.forEach(function (c) {
      if (!c || !c.id) return;
      var parent = c.replyTo && byId[c.replyTo];
      if (parent && parent.id !== c.id) {
        if (!children[parent.id]) children[parent.id] = [];
        children[parent.id].push(c);
      } else {
        roots.push(c);
      }
    });
    var cmp = function (a, b) {
      return (new Date(a.createdAt).getTime() || 0) - (new Date(b.createdAt).getTime() || 0);
    };
    var visited = {};
    var html = '';
    var walk = function (c, depth) {
      if (!c || visited[c.id]) return;
      visited[c.id] = true;
      html += commentRowHtml(post, c, depth, postMine);
      var kids = (children[c.id] || []).slice().sort(cmp);
      for (var i = 0; i < kids.length; i++) walk(kids[i], Math.min(depth + 1, 2));
    };
    roots.slice().sort(cmp).forEach(function (c) { walk(c, 0); });
    comments.forEach(function (c) { if (c && !visited[c.id]) walk(c, 0); });
    return html;
  }

  function renderPeople(root) {
    var q = String(state.peopleQuery || '').trim();
    if (!q && !state.recsLoaded && !state.recsBusy) loadRecommendations();
    else if (q && !state.peopleLoaded && !state.peopleBusy) loadPeople();
    root.innerHTML =
      '<div class="view-head"><h1>Рекомендации</h1></div>' +
      '<div class="rec-search-bar">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m15.8 15.8 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
        '<input class="rec-search-input" id="peopleSearch" type="search" placeholder="Поиск по имени или нику" autocomplete="off" autocapitalize="off" value="' + esc(state.peopleQuery) + '">' +
      '</div>' +
      '<div id="peopleList">' + peopleContentHtml() + '</div>';
    bindCarousels(root);
  }

  function peopleContentHtml() {
    var q = String(state.peopleQuery || '').trim();
    if (q) return peopleRowsHtml();
    return recommendationsHtml();
  }

  function renderPeopleList() {
    var el = $('peopleList');
    if (el) {
      el.innerHTML = peopleContentHtml();
      bindCarousels(el);
    } else if (state.view === 'people') render();
  }

  function peopleRowsHtml() {
    var q = String(state.peopleQuery || '').trim();
    if (state.peopleBusy && !state.people.length) {
      return '<div class="social-center"><div class="progress-spinner"></div></div>';
    }
    if (!state.people.length) {
      return '<div class="social-empty"><p class="hint">' + (q ? 'Ничего не найдено' : 'Пока никого нет') + '</p></div>';
    }
    var html = '<div class="rec-list">';
    for (var i = 0; i < state.people.length; i++) html += personRow(state.people[i]);
    return html + '</div>';
  }

  function followButtonHtml(p) {
    var followState = state.follows[p.id] || '';
    var label = followState === 'accepted' ? 'Вы подписаны' : (followState === 'pending' ? 'Заявка отправлена' : 'Подписаться');
    var cls = 'rec-follow-btn' + (followState === 'accepted' ? ' followed' : (followState === 'pending' ? ' pending' : ''));
    return '<button type="button" class="' + cls + '" data-act="follow" data-id="' + esc(p.id) + '">' + label + '</button>';
  }

  function personRow(p) {
    var self = p.id === me.id;
    var primary = p.name || p.nick || 'Пользователь';
    var secondary = p.nick ? '@' + p.nick : '';
    if (p.city) secondary += (secondary ? ' · ' : '') + p.city;
    return '<div class="rec-result-row">' +
      '<button type="button" class="rec-result-open" data-act="open-user" data-id="' + esc(p.id) + '">' +
        avatarHtml(p, 'md') +
        '<span class="rec-result-text">' +
          '<span class="rec-result-nick">' + esc(primary) + '</span>' +
          '<span class="rec-result-name">' + esc(secondary) + '</span>' +
        '</span>' +
      '</button>' +
      (!self ? followButtonHtml(p) : '') +
    '</div>';
  }

  function recCardHtml(p) {
    var sub = p.followsYou
      ? (p.gender === 'f' ? 'Подписана на вас' : 'Подписан на вас')
      : 'Возможно, вы знакомы';
    return '<div class="rec-card">' +
      '<button type="button" class="rec-dismiss" data-act="dismiss-rec" data-id="' + esc(p.id) + '" aria-label="Скрыть рекомендацию">✕</button>' +
      '<button type="button" class="rec-card-open" data-act="open-user" data-id="' + esc(p.id) + '">' +
        '<span class="rec-card-avatar">' + avatarHtml(p, 'lg') + '</span>' +
        '<span class="rec-card-nick">' + esc(p.nick || p.name) + '</span>' +
        '<span class="rec-card-sub">' + esc(sub) + '</span>' +
      '</button>' +
      followButtonHtml(p) +
    '</div>';
  }

  function recommendationsHtml() {
    if (state.recsBusy && !state.recsLoaded) {
      return '<div class="social-center"><div class="progress-spinner"></div></div>';
    }
    var peopleHtml = '';
    if (state.recs.length) {
      var cards = '';
      for (var i = 0; i < state.recs.length; i++) cards += recCardHtml(state.recs[i]);
      peopleHtml = '<div class="recs-section">' +
        '<h2 class="recs-title">Рекомендации для вас</h2>' +
        '<div class="rec-cards">' + cards + '</div>' +
      '</div>';
    }
    var postsHtml = '';
    if (state.recPosts.length) {
      var list = '';
      for (var j = 0; j < state.recPosts.length; j++) list += postCard(state.recPosts[j]);
      postsHtml = '<div class="recs-section rec-posts-section">' +
        '<h2 class="recs-title">Публикации для вас</h2>' +
        '<p class="hint rec-posts-hint">Свежие и популярные записи пользователей</p>' +
        '<div class="social-list">' + list + '</div>' +
      '</div>';
    }
    if (!peopleHtml && !postsHtml) {
      return '<div class="social-empty"><p class="hint">' + (state.recsBusy ? 'Загружаем…' : 'Пока нет рекомендаций. Загляните позже.') + '</p></div>';
    }
    return '<div class="recs-wrap">' + peopleHtml + postsHtml + '</div>';
  }

  function dismissRec(userId) {
    if (!userId) return;
    state.recs = (state.recs || []).filter(function (p) { return p && p.id !== userId; });
    renderPeopleList();
  }

  function isStaff() {
    return !!(me && (me.is_admin || me.is_moderator));
  }

  function profileLinksBlockHtml(profile, own) {
    var links = parseProfileLinks(profile && profile.bio);
    if (!own && !links.length) return '';
    var listHtml = '';
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var svc = profileLinkService(link.k);
      var icon = svc ? svc.icon : ICON.link;
      var anchor = '<a class="profile-link" href="' + esc(link.u) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="profile-link-icon">' + icon + '</span>' +
        '<span class="profile-link-label">' + esc(link.l) + '</span>' +
      '</a>';
      if (own) {
        listHtml += '<div class="profile-link-row">' + anchor +
          '<button type="button" class="icon-btn plain profile-link-remove" data-act="remove-profile-link" data-index="' + i + '" aria-label="Убрать ссылку">×</button>' +
        '</div>';
      } else {
        listHtml += anchor;
      }
    }
    return '<div class="profile-links">' +
      '<p class="eyebrow" style="margin:0">Ссылки</p>' +
      (listHtml ? '<div class="profile-links-list">' + listHtml + '</div>' : '<p class="hint" style="padding:0">Добавьте ссылки на свои аккаунты — они появятся в профиле.</p>') +
      (own ? '<button type="button" class="btn small profile-link-add" data-act="add-profile-link">+ Добавить ссылку</button>' : '') +
    '</div>';
  }

  function renderProfileLinkSheet() {
    var draft = profileLinkDraft;
    if (!draft) return;
    var grid = '';
    for (var i = 0; i < PROFILE_LINK_SERVICES.length; i++) {
      var svc = PROFILE_LINK_SERVICES[i];
      var active = draft.service === svc.id;
      grid += '<button type="button" class="profile-link-service' + (active ? ' selected' : '') + '" data-act="pick-profile-link-service" data-service="' + esc(svc.id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<span class="profile-link-service-icon">' + svc.icon + '</span>' +
        '<span>' + esc(svc.name) + '</span>' +
      '</button>';
    }
    var customActive = !draft.service;
    grid += '<button type="button" class="profile-link-service' + (customActive ? ' selected' : '') + '" data-act="pick-profile-link-service" data-service="" aria-pressed="' + (customActive ? 'true' : 'false') + '">' +
      '<span class="profile-link-service-icon">' + ICON.link + '</span>' +
      '<span>Другое</span>' +
    '</button>';
    var selected = profileLinkService(draft.service);
    var placeholder = selected && selected.hint ? selected.hint : 'https://…';
    var html = '<div class="form-stack">' +
      '<p class="hint" style="padding:0">Выберите мессенджер или соцсеть — или впишите своё слово и ссылку.</p>' +
      '<div class="profile-link-services">' + grid + '</div>' +
      '<label class="social-label">Слово на кнопке<input class="social-input" id="profileLinkLabel" type="text" maxlength="30" placeholder="Например, мой канал" autocomplete="off" value="' + esc(draft.label) + '"></label>' +
      '<label class="social-label">Ссылка<input class="social-input" id="profileLinkUrl" type="url" maxlength="300" placeholder="' + esc(placeholder) + '" autocomplete="off" autocapitalize="off" value="' + esc(draft.url) + '"></label>' +
      '<button type="button" class="btn gold" data-act="save-profile-link">Добавить ссылку</button>' +
    '</div>';
    openSheet('Новая ссылка', html);
  }

  function openProfileLinkSheet() {
    if (!me) return;
    profileLinkDraft = { service: '', label: '', url: '' };
    renderProfileLinkSheet();
  }

  function pickProfileLinkService(id) {
    var draft = profileLinkDraft;
    if (!draft) return;
    var prev = profileLinkService(draft.service);
    var next = profileLinkService(id);
    if (prev && draft.label === prev.name) draft.label = '';
    draft.service = next ? next.id : '';
    if (next && !draft.label) draft.label = next.name;
    renderProfileLinkSheet();
    var input = $(next ? 'profileLinkUrl' : 'profileLinkLabel');
    if (input) {
      try { input.focus(); } catch (e) {}
    }
  }

  function saveProfileLink() {
    if (!me || !profileLinkDraft || state.meBusy) return;
    var draft = profileLinkDraft;
    var labelInput = $('profileLinkLabel');
    var urlInput = $('profileLinkUrl');
    var label = String(labelInput ? labelInput.value : draft.label || '').trim().slice(0, 30);
    var rawUrl = String(urlInput ? urlInput.value : draft.url || '').trim();
    var svc = profileLinkService(draft.service);
    if (!label && svc) label = svc.name;
    if (!label) { toast('Впишите слово для ссылки'); return; }
    if (!rawUrl) { toast('Вставьте ссылку'); return; }
    var url = normalizeProfileLinkUrl(rawUrl);
    if (!url) { toast('Проверьте ссылку — нужен адрес вида https://…'); return; }
    var links = parseProfileLinks(me.bio).slice();
    if (links.length >= MAX_PROFILE_LINKS) {
      toast('Можно добавить не больше ' + MAX_PROFILE_LINKS + ' ссылок');
      return;
    }
    links.push({ k: svc ? svc.id : '', l: label, u: url });
    var followingDm = String(me.bio || '').indexOf(DM_FOLLOWING_MARK) !== -1;
    var cleanBio = parseProfileBio(me.bio);
    if (cleanBio.length + profileBioExtraLen(followingDm, links) > 400) {
      toast('Не хватает места в профиле — сократите описание');
      return;
    }
    var nextBio = composeProfileBio(cleanBio, followingDm, links);
    profileLinkDraft = null;
    closeSheet();
    updateMe({ bio: nextBio }, 'Ссылка добавлена');
  }

  function removeProfileLink(index) {
    if (!me || state.meBusy) return;
    var links = parseProfileLinks(me.bio);
    if (!(index >= 0 && index < links.length)) return;
    links.splice(index, 1);
    var followingDm = String(me.bio || '').indexOf(DM_FOLLOWING_MARK) !== -1;
    var nextBio = composeProfileBio(parseProfileBio(me.bio), followingDm, links);
    updateMe({ bio: nextBio }, 'Ссылка убрана');
  }

  function renderProfile(root) {
    var postsHtml = '';
    if (state.profilePosts.length) {
      for (var i = 0; i < state.profilePosts.length; i++) postsHtml += postCard(state.profilePosts[i]);
    } else {
      postsHtml = '<div class="social-empty"><p class="hint">' + (state.profilePostsBusy ? 'Загружаем записи…' : 'У вас пока нет записей') + '</p></div>';
    }
    var hlEntry = highlightsFor(me.id);
    var hlCard = '<div class="card highlights-card">' +
      '<button type="button" class="hl-card-head" data-act="open-highlights" data-owner="' + esc(me.id) + '">' +
        '<span class="eyebrow" style="margin:0">Актуальное</span>' +
        '<span class="hl-card-arrow">›</span>' +
      '</button>' +
      highlightsRailHtml(me.id, hlEntry.list, true, null) +
      (!hlEntry.loaded ? '<div class="social-center" style="padding:10px 0"><div class="progress-spinner"></div></div>' : '') +
      (hlEntry.loaded && !hlEntry.list.length ? '<p class="hint" style="padding:0">Сохраните свою историю в актуальное или нажмите «+», чтобы создать первое актуальное.</p>' : '') +
    '</div>';
    root.innerHTML =
      '<div class="profile-topline">' +
        '<span class="profile-username">@' + esc(me.nick) + '</span>' +
        '<button type="button" class="icon-btn plain settings-menu-btn" data-act="open-settings" aria-label="Настройки">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M4 15h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="card profile-card">' +
        '<div class="profile-top">' +
          '<button type="button" class="avatar-btn" data-act="pick-avatar" aria-label="Сменить фото">' + avatarHtml(me, 'lg') + '</button>' +
          '<div class="profile-names">' +
            '<h1 class="profile-name">' + esc(me.name || me.nick) + '</h1>' +
            '<p class="profile-nick">@' + esc(me.nick) + '</p>' +
            '<div class="profile-pills">' +
              '<span class="pill">' + esc(genderLabel(me.gender)) + '</span>' +
              (me.city ? '<span class="pill">' + esc(me.city) + '</span>' : '') +
              (me.is_private ? '<span class="pill">Закрытый профиль</span>' : '') +
              (me.is_admin ? '<span class="pill pill-admin">Администратор</span>' : '') +
              (me.is_moderator && !me.is_admin ? '<span class="pill pill-mod">Модератор</span>' : '') +
            '</div>' +
            '<p class="profile-counts">Подписчики: ' + (state.myCounts ? state.myCounts.followers_count : 0) + ' · Подписки: ' + (state.myCounts ? state.myCounts.following_count : 0) + '</p>' +
          '</div>' +
        '</div>' +
        (parseProfileBio(me.bio) ? '<p class="post-text profile-bio">' + esc(parseProfileBio(me.bio)) + '</p>' : '') +
        profileLinksBlockHtml(me, true) +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="edit-profile">Редактировать профиль</button>' +
        '</div>' +
      '</div>' +
      hlCard +
      '<div class="card">' +
        '<p class="eyebrow">Мои записи</p>' +
        '<div class="social-list">' + postsHtml + '</div>' +
      '</div>';
    bindCarousels(root);
    if (!state.profilePostsLoaded && !state.profilePostsBusy) loadProfilePosts();
    if (!hlEntry.loaded && !hlEntry.busy) {
      loadHighlights(me.id).then(function () {
        if (state.view === 'profile') render();
      });
    }
  }

  function renderSettingsScreen(root) {
    var edit = state.profileEdit;
    var visItems = [
      { v: 'all', t: 'Все', d: 'Записи видят все пользователи' },
      { v: 'men', t: 'Только мужчины', d: 'Записи видят только мужчины' },
      { v: 'women', t: 'Только женщины', d: 'Записи видят только женщины' },
      { v: 'followers', t: 'Только подписчики', d: 'Записи видят только те, кто на вас подписан' }
    ];
    var dmItems = [
      { v: 'all', t: 'Все', d: 'Писать может любой пользователь' },
      { v: 'followers', t: 'Только подписчики', d: 'Писать могут только те, кто на вас подписан' },
      { v: 'following', t: 'Только те, на кого я подписан', d: 'Писать могут только пользователи, на которых вы подписаны' },
      { v: 'same', t: 'Только своего пола', d: 'Писать могут только пользователи того же пола' },
      { v: 'none', t: 'Никто', d: 'Личные сообщения отключены' }
    ];
    var themeItems = [
      { v: 'yahya', t: 'В стиле Яхья', d: 'Тёмно-зелёная тема с золотом' },
      { v: 'dark', t: 'Тёмная', d: 'Нейтральная тёмная тема' },
      { v: 'light', t: 'Белая', d: 'Светлая тема' }
    ];
    var editHtml = '';
    if (edit) {
      var keepDmMark = String(me.bio || '').indexOf(DM_FOLLOWING_MARK) !== -1;
      var bioMax = Math.max(0, 400 - profileBioExtraLen(keepDmMark, parseProfileLinks(me.bio)));
      editHtml = '<div class="form-stack profile-edit">' +
        '<label class="social-label">Имя<input class="social-input" id="profileName" type="text" maxlength="60" value="' + esc(me.name) + '"></label>' +
        '<label class="social-label">Город<input class="social-input" id="profileCity" type="text" maxlength="60" value="' + esc(me.city) + '"></label>' +
        '<label class="social-label">О себе<textarea class="social-textarea" id="profileBio" maxlength="' + bioMax + '">' + esc(parseProfileBio(me.bio)) + '</textarea></label>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn gold small" data-act="save-profile">Сохранить</button>' +
          '<button type="button" class="btn small" data-act="cancel-edit-profile">Отмена</button>' +
        '</div>' +
      '</div>';
    }
    var blockedCount = Object.keys(state.blocked).length;
    var closeCount = me ? readCloseFriends(me.id).length : 0;
    var mutedCount = countMutedChats();
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="settings-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>Настройки</h1>' +
      '</div>' +
      '<div class="card profile-card">' +
        '<div class="profile-top">' +
          '<button type="button" class="avatar-btn" data-act="pick-avatar" aria-label="Сменить фото">' + avatarHtml(me, 'lg') + '</button>' +
          '<div class="profile-names">' +
            '<h1 class="profile-name">' + esc(me.name || me.nick) + '</h1>' +
            '<p class="profile-nick">@' + esc(me.nick) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="' + (edit ? 'cancel-edit-profile' : 'edit-profile') + '">' + (edit ? 'Закрыть' : 'Редактировать') + '</button>' +
        '</div>' +
        editHtml +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Кто видит мои записи</p>' +
        '<div class="settings-group">' +
          radioRows('visibility', me.visibility, visItems) +
          '<div class="settings-row">' +
            '<span>Закрытый профиль</span>' +
            '<button type="button" class="switch' + (me.is_private ? ' on' : '') + '" data-act="toggle-private" aria-label="Закрытый профиль"></button>' +
          '</div>' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">' + (me.is_private
          ? 'Записи видят только подтверждённые подписчики, и писать вам могут только они. Новые подписчики появляются после вашего подтверждения.'
          : 'Профиль открыт: записи видят все (с учётом видимости выше). Включите закрытый профиль, чтобы подтверждать новых подписчиков и разрешить сообщения только им.') + '</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Кто может писать мне</p>' +
        '<div class="settings-group">' + radioRows('dm', dmPolicyOf(me), dmItems) + '</div>' +
        '<p class="hint" style="margin-top:8px">' + (me.is_private
          ? 'Профиль закрыт: независимо от выбора писать смогут только подтверждённые подписчики.'
          : 'Можно оставить профиль открытым и отдельно разрешить писать только тем, на кого вы подписаны.') + '</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Тема</p>' +
        '<div class="settings-group">' + radioRows('theme', state.theme, themeItems) + '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Ещё</p>' +
        '<div class="settings-group">' +
          '<button type="button" class="settings-row" data-act="open-bookmarks"><span>Закладки</span><span class="value">' + state.bookmarkIds.length + ' ›</span></button>' +
          '<button type="button" class="settings-row" data-act="notif-settings"><span>Уведомления</span><span class="value">' + (mutedCount ? mutedCount + ' выкл. ›' : '›') + '</span></button>' +
          '<button type="button" class="settings-row" data-act="close-friends"><span>Близкие друзья</span><span class="value">' + closeCount + ' ›</span></button>' +
          (isStaff() ? '<button type="button" class="settings-row" data-act="admin"><span>' + (me.is_admin ? 'Админ-панель' : 'Модерация') + '</span><span class="value">›</span></button>' : '') +
          (state.followRequests.length ? '<button type="button" class="settings-row" data-act="follow-requests"><span>Заявки на подписку</span><span class="value">' + state.followRequests.length + ' ›</span></button>' : '') +
          '<button type="button" class="settings-row" data-act="accounts"><span>Аккаунты</span><span class="value">' + readAccounts().length + ' ›</span></button>' +
          '<button type="button" class="settings-row" data-act="rules"><span>Правила сообщества</span><span class="value">›</span></button>' +
          '<a class="settings-row" href="privacy.html" target="_blank" rel="noopener"><span>Политика конфиденциальности</span><span class="value">›</span></a>' +
          '<a class="settings-row" href="consent.html" target="_blank" rel="noopener"><span>Согласие на обработку данных</span><span class="value">›</span></a>' +
          '<button type="button" class="settings-row" data-cookie-settings><span>Настройки cookie</span><span class="value">›</span></button>' +
          (blockedCount ? '<button type="button" class="settings-row" data-act="blocked-list"><span>Заблокированные</span><span class="value">' + blockedCount + ' ›</span></button>' : '') +
          '<button type="button" class="settings-row" data-act="logout"><span>Выйти</span><span class="value">›</span></button>' +
        '</div>' +
      '</div>';
  }

  function radioRows(act, current, items) {
    var html = '';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var sel = it.v === current;
      html += '<button type="button" class="radio-row' + (sel ? ' selected' : '') + '" data-act="' + act + '" data-v="' + esc(it.v) + '">' +
        '<span class="radio-text"><span>' + esc(it.t) + '</span><span class="radio-desc">' + esc(it.d) + '</span></span>' +
        (sel ? '<span>✓</span>' : '') +
      '</button>';
    }
    return html;
  }

  function canViewUser(user) {
    if (!user) return false;
    if (user.is_private && state.follows[user.id] !== 'accepted') return false;
    if (user.visibility === 'all') return true;
    if (user.visibility === 'men') return me.gender === 'm';
    if (user.visibility === 'women') return me.gender === 'f';
    if (user.visibility === 'followers') return !!state.follows[user.id];
    return true;
  }

  function visibilityHintFor(user) {
    if (user.is_private) {
      return state.follows[user.id] === 'pending'
        ? 'Заявка на подписку отправлена — публикации откроются после подтверждения'
        : 'Закрытый профиль — публикации видны только подтверждённым подписчикам';
    }
    if (user.visibility === 'men') return 'Записи видны только мужчинам';
    if (user.visibility === 'women') return 'Записи видны только женщинам';
    if (user.visibility === 'followers') return 'Записи видны только подписчикам';
    return 'Записей пока нет';
  }

  function dmAllowed(u) {
    if (!u || !me || u.id === me.id) return false;
    if (state.blocked[u.id]) return false;
    if (u.is_private && state.follows[u.id] !== 'accepted') return false;
    var policy = dmPolicyOf(u);
    if (policy === 'none') return false;
    if (policy === 'same') return u.gender === me.gender;
    if (policy === 'followers') return state.follows[u.id] === 'accepted';
    if (policy === 'following') return !!state.followers[u.id];
    return true;
  }

  function dmHint(u) {
    if (!u) return '';
    if (u.is_private && state.follows[u.id] !== 'accepted') {
      return state.follows[u.id] === 'pending'
        ? 'Заявка на подписку отправлена — писать и видеть записи можно после подтверждения'
        : 'Закрытый профиль — писать можно только подтверждённым подписчикам';
    }
    var policy = dmPolicyOf(u);
    if (policy === 'none') return 'Пользователь отключил личные сообщения';
    if (policy === 'same' && u.gender !== me.gender) return 'Пишут только пользователи того же пола';
    if (policy === 'followers' && state.follows[u.id] !== 'accepted') return 'Написать можно после подписки на пользователя';
    if (policy === 'following' && !state.followers[u.id]) return 'Писать можно только тем, на кого пользователь подписан';
    return '';
  }

  function renderUser(root) {
    var u = state.user;
    if (!u) {
      root.innerHTML = '<div class="social-center"><div class="progress-spinner"></div></div>';
      return;
    }
    var followState = state.follows[u.id] || '';
    var followLabel = followState === 'accepted' ? 'Вы подписаны' : (followState === 'pending' ? 'Заявка отправлена' : 'Подписаться');
    var blocked = !!state.blocked[u.id];
    var allowed = dmAllowed(u);
    var canView = canViewUser(u);
    var postsHtml = '';
    if (canView && state.userPosts.length) {
      for (var i = 0; i < state.userPosts.length; i++) postsHtml += postCard(state.userPosts[i]);
    } else if (state.userPostsBusy) {
      postsHtml = '<div class="social-empty"><p class="hint">Загружаем записи…</p></div>';
    } else {
      postsHtml = '<div class="social-empty"><p class="hint">' + esc(canView ? 'Записей пока нет' : visibilityHintFor(u)) + '</p></div>';
    }
    var userHl = canView ? highlightsFor(u.id) : null;
    var hlCard = '';
    if (userHl && userHl.loaded && userHl.list.length) {
      hlCard = '<div class="card highlights-card">' +
        '<button type="button" class="hl-card-head" data-act="open-highlights" data-owner="' + esc(u.id) + '">' +
          '<span class="eyebrow" style="margin:0">Актуальное</span>' +
          '<span class="hl-card-arrow">›</span>' +
        '</button>' +
        highlightsRailHtml(u.id, userHl.list, false, null) +
      '</div>';
    }
    root.innerHTML =
      '<button type="button" class="back-btn" data-act="back-user">' + ICON.back + '<span>Назад</span></button>' +
      '<div class="card profile-card">' +
        '<div class="profile-top">' +
          avatarHtml(u, 'lg') +
          '<div class="profile-names">' +
            '<h1 class="profile-name">' + esc(u.name || u.nick) + '</h1>' +
            '<p class="profile-nick">@' + esc(u.nick) + '</p>' +
            '<div class="profile-pills">' +
              '<span class="pill">' + esc(genderLabel(u.gender)) + '</span>' +
              (u.city ? '<span class="pill">' + esc(u.city) + '</span>' : '') +
              (u.is_private ? '<span class="pill">Закрытый профиль</span>' : '') +
              (u.is_admin ? '<span class="pill pill-admin">Администратор</span>' : '') +
              (u.is_moderator && !u.is_admin ? '<span class="pill pill-mod">Модератор</span>' : '') +
            '</div>' +
            '<p class="profile-counts">Подписчики: ' + (state.userCounts ? state.userCounts.followers_count : 0) + ' · Подписки: ' + (state.userCounts ? state.userCounts.following_count : 0) + '</p>' +
          '</div>' +
        '</div>' +
        (parseProfileBio(u.bio) ? '<p class="post-text profile-bio">' + esc(parseProfileBio(u.bio)) + '</p>' : '') +
        profileLinksBlockHtml(u, false) +
        '<div class="card-actions">' +
          '<button type="button" class="btn small' + (followState ? '' : ' gold') + '" data-act="follow" data-id="' + esc(u.id) + '">' + followLabel + '</button>' +
          (u.incomingRequest ? '<button type="button" class="btn small gold" data-act="follow-accept" data-id="' + esc(u.id) + '">Принять заявку</button>' : '') +
          (!blocked ? '<button type="button" class="btn small" data-act="open-chat-user" data-id="' + esc(u.id) + '"' + (allowed ? '' : ' disabled') + '>' + ICON.chat + '<span>Написать</span></button>' : '') +
          '<button type="button" class="btn small" data-act="user-menu" data-id="' + esc(u.id) + '">⋯</button>' +
        '</div>' +
        (blocked
          ? '<p class="hint">Пользователь заблокирован — его записи и сообщения скрыты.</p>'
          : (!allowed ? '<p class="hint">' + esc(dmHint(u)) + '</p>' : '')) +
      '</div>' +
      hlCard +
      '<div class="social-list">' + postsHtml + '</div>';
    bindCarousels(root);
    if (state.user && !state.userPostsLoaded && !state.userPostsBusy) {
      if (!canView) state.userPostsLoaded = true;
      else loadUserPosts();
    }
    if (canView && userHl && !userHl.loaded && !userHl.busy) {
      loadHighlights(u.id).then(function () {
        if (state.view === 'user' && state.userId === u.id) render();
      });
    }
  }

  function chatsListHtml() {
    var items = [];
    for (var i = 0; i < state.chats.length; i++) {
      var c = state.chats[i];
      items.push({
        ts: new Date(c.last_message_at || (c.last && c.last.created_at) || 0).getTime() || 0,
        html: chatRow(c)
      });
    }
    for (var j = 0; j < state.groups.length; j++) {
      var g = state.groups[j];
      items.push({
        ts: new Date((g.last && g.last.created_at) || g.createdAt || 0).getTime() || 0,
        html: groupRow(g)
      });
    }
    items.sort(function (a, b) { return b.ts - a.ts; });
    var rows = '';
    for (var k = 0; k < items.length; k++) rows += items[k].html;
    if (!rows) {
      var busy = state.chatsBusy || state.groupsBusy;
      rows = '<div class="social-empty"><p class="hint">' + (busy ? 'Загружаем…' : 'Пока нет сообщений. Напишите кому-нибудь из раздела «Люди» или создайте группу.') + '</p></div>';
    }
    return rows;
  }

  function chatsSearchActive() {
    return !!String(state.chatsQuery || '').trim();
  }

  function chatsSearchChatRow(item) {
    if (item.kind === 'group') {
      var g = item.group || {};
      return '<button type="button" class="card chat-row group-row" data-act="search-open-group" data-group="' + esc(g.id) + '">' +
        '<span class="avatar avatar-md group-avatar">' + esc(groupInitial(g.name)) + '</span>' +
        '<span class="chat-row-text">' +
          '<span class="chat-row-name">' + esc(g.name || 'Группа') + '</span>' +
          '<span class="chat-row-preview">Группа' + (g.memberCount ? ' · ' + esc(membersWord(g.memberCount)) : '') + '</span>' +
        '</span>' +
      '</button>';
    }
    var o = item.other || {};
    return '<button type="button" class="card chat-row" data-act="search-open-chat" data-conv="' + esc(item.convId) + '" data-other="' + esc(o.id || '') + '">' +
      avatarHtml(o, 'md') +
      '<span class="chat-row-text">' +
        '<span class="chat-row-name">' + esc(o.name || o.nick || 'Пользователь') + '</span>' +
        '<span class="chat-row-preview">' + (o.nick ? '@' + esc(o.nick) : 'Личные сообщения') + '</span>' +
      '</span>' +
    '</button>';
  }

  function chatsSearchMessageRow(item) {
    if (item.kind === 'group') {
      return '<button type="button" class="card search-post-row chats-msg-row" data-act="search-open-message" data-kind="group" data-group="' + esc(item.groupId) + '" data-id="' + esc(item.messageId) + '" data-created="' + esc(item.createdAt) + '">' +
        '<span class="avatar avatar-sm group-avatar">' + esc(groupInitial(item.groupName)) + '</span>' +
        '<span class="search-post-text">' +
          '<span class="search-post-author">' + esc(item.groupName || 'Группа') + (item.senderName ? ' · ' + esc(item.senderName) : '') + ' · ' + esc(timeAgo(item.createdAt)) + '</span>' +
          '<span class="search-post-line">' + esc(item.preview) + '</span>' +
        '</span>' +
      '</button>';
    }
    var o = item.other || {};
    return '<button type="button" class="card search-post-row chats-msg-row" data-act="search-open-message" data-kind="dm" data-conv="' + esc(item.convId) + '" data-other="' + esc(o.id || '') + '" data-id="' + esc(item.messageId) + '" data-created="' + esc(item.createdAt) + '">' +
      avatarHtml(o, 'sm') +
      '<span class="search-post-text">' +
        '<span class="search-post-author">' + esc(o.name || o.nick || 'Пользователь') + ' · ' + esc(timeAgo(item.createdAt)) + '</span>' +
        '<span class="search-post-line">' + esc(item.preview) + '</span>' +
      '</span>' +
    '</button>';
  }

  function chatsSearchHtml() {
    if (!chatsSearchActive()) return chatsListHtml();
    if (state.chatsSearchBusy && !state.chatsSearchLoaded) {
      return '<div class="social-center"><div class="progress-spinner"></div></div>';
    }
    var chats = state.chatsSearchChats || [];
    var msgs = state.chatsSearchMessages || [];
    if (!chats.length && !msgs.length) {
      return '<div class="social-empty"><p class="hint">Ничего не найдено</p></div>';
    }
    var html = '';
    if (chats.length) {
      html += '<p class="chats-search-title">Чаты и группы</p>';
      for (var i = 0; i < chats.length; i++) html += chatsSearchChatRow(chats[i]);
    }
    if (msgs.length) {
      html += '<p class="chats-search-title">Сообщения</p>';
      for (var j = 0; j < msgs.length; j++) html += chatsSearchMessageRow(msgs[j]);
    }
    return html;
  }

  function renderChatsList() {
    if (state.view !== 'chats') return;
    var el = $('chatsList');
    if (!el) return;
    el.innerHTML = chatsSearchHtml();
  }

  function renderChats(root) {
    var active = document.activeElement;
    var keepFocus = !!(active && active.id === 'chatsSearch');
    var caret = null;
    if (keepFocus) {
      try { caret = active.selectionStart; } catch (e) {}
    }
    root.innerHTML =
      '<div class="view-head chats-head">' +
        '<h1>Сообщения</h1>' +
        '<button type="button" class="btn gold small chats-new-group" data-act="open-group-create">Создать группу</button>' +
      '</div>' +
      '<div class="rec-search-bar chats-search-bar">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m15.8 15.8 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
        '<input class="rec-search-input chats-search-input" id="chatsSearch" type="search" placeholder="Поиск по чатам и сообщениям" autocomplete="off" autocapitalize="off" value="' + esc(state.chatsQuery || '') + '">' +
      '</div>' +
      '<div class="social-list" id="chatsList">' + chatsSearchHtml() + '</div>';
    if (keepFocus) {
      var inp = $('chatsSearch');
      if (inp) {
        try { inp.focus(); } catch (e) {}
        if (caret !== null) {
          try { inp.setSelectionRange(caret, caret); } catch (e2) {}
        }
      }
    }
    if (!state.chatsLoaded && !state.chatsBusy) loadChats();
    if (!state.groupsLoaded && !state.groupsBusy) loadGroups();
  }

  function runChatsSearch() {
    if (!me) return;
    var q = String(state.chatsQuery || '').trim();
    var seq = ++state.chatsSearchSeq;
    if (!q) {
      state.chatsSearchChats = [];
      state.chatsSearchMessages = [];
      state.chatsSearchBusy = false;
      state.chatsSearchLoaded = true;
      renderChatsList();
      return;
    }
    state.chatsSearchBusy = true;
    state.chatsSearchLoaded = false;
    renderChatsList();
    var needle = q.toLowerCase();
    var pat = '%' + q + '%';
    var convP = sb.from('social_conversations')
      .select('id, user_a, user_b, last_message_at')
      .or('user_a.eq.' + me.id + ',user_b.eq.' + me.id)
      .order('last_message_at', { ascending: false })
      .limit(100);
    var dmMsgP = sb.from('social_messages')
      .select('id, conversation_id, sender_id, text, created_at')
      .ilike('text', pat)
      .order('created_at', { ascending: false })
      .limit(100);
    var groupsP = state.groupsLoaded
      ? Promise.resolve(state.groups)
      : loadGroups().then(function () { return state.groups; });
    Promise.all([convP, dmMsgP, groupsP]).then(function (out) {
      if (seq !== state.chatsSearchSeq) return;
      var convRes = out[0] || {};
      var dmRes = out[1] || {};
      var groups = out[2] || [];
      var convs = (!convRes.error && convRes.data) ? convRes.data : [];
      var convById = {};
      var otherIds = [];
      var seenOther = {};
      for (var i = 0; i < convs.length; i++) {
        var c = convs[i];
        if (!c || !c.id) continue;
        var oid = c.user_a === me.id ? c.user_b : c.user_a;
        convById[c.id] = { conv: c, otherId: oid, other: null };
        if (oid && !seenOther[oid]) {
          seenOther[oid] = true;
          otherIds.push(oid);
        }
      }
      var profP = otherIds.length
        ? sb.from('social_profiles').select('id, nick, name, gender, avatar_url').in('id', otherIds)
        : Promise.resolve({ data: [] });
      var groupIds = [];
      for (var gi = 0; gi < groups.length; gi++) {
        if (groups[gi] && groups[gi].id) groupIds.push(groups[gi].id);
      }
      var groupMsgP = groupIds.length
        ? sb.from('social_comments')
            .select('id, post_id, author_id, text, created_at, social_profiles!social_comments_author_id_fkey(nick, name, gender, avatar_url)')
            .in('post_id', groupIds)
            .like('text', GROUP_MSG_PREFIX + '%')
            .ilike('text', pat)
            .order('created_at', { ascending: false })
            .limit(100)
        : Promise.resolve({ data: [] });
      return Promise.all([profP, groupMsgP]).then(function (out2) {
        if (seq !== state.chatsSearchSeq) return;
        var profs = {};
        ((out2[0] && out2[0].data) || []).forEach(function (p) {
          if (p && p.id) profs[p.id] = p;
        });
        Object.keys(convById).forEach(function (cid) {
          var entry = convById[cid];
          entry.other = profs[entry.otherId] || { id: entry.otherId, nick: '', name: 'Пользователь', gender: 'm', avatar_url: '' };
        });
        var chatResults = [];
        Object.keys(convById).forEach(function (cid) {
          var entry = convById[cid];
          var o = entry.other;
          var hay = ((o.name || '') + ' ' + (o.nick || '')).toLowerCase();
          if (hay.indexOf(needle) !== -1) {
            chatResults.push({
              kind: 'dm',
              convId: cid,
              other: o,
              ts: new Date(entry.conv.last_message_at || 0).getTime() || 0
            });
          }
        });
        var groupById = {};
        for (var g = 0; g < groups.length; g++) {
          var grp = groups[g];
          if (!grp || !grp.id) continue;
          groupById[grp.id] = grp;
          if (String(grp.name || '').toLowerCase().indexOf(needle) !== -1) {
            chatResults.push({
              kind: 'group',
              group: grp,
              ts: new Date((grp.last && grp.last.created_at) || grp.createdAt || 0).getTime() || 0
            });
          }
        }
        chatResults.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
        var msgResults = [];
        var dmRows = (!dmRes.error && dmRes.data) ? dmRes.data : [];
        for (var d = 0; d < dmRows.length; d++) {
          var m = dmRows[d];
          if (!m || !m.id) continue;
          var text = String(m.text || '');
          var parsedDm = parseMessageReply(text);
          var dmBody = parsedDm.text;
          if (parseReactionMessage(dmBody)) continue;
          if (parseVoiceMessage(dmBody)) continue;
          if (parseForwardMessage(dmBody)) continue;
          if (dmBody.indexOf('[[') === 0) continue;
          var info = convById[m.conversation_id];
          if (!info) continue;
          msgResults.push({
            kind: 'dm',
            convId: m.conversation_id,
            other: info.other,
            messageId: m.id,
            createdAt: m.created_at,
            preview: dmBody
          });
        }
        var gRows = (out2[1] && !out2[1].error && out2[1].data) ? out2[1].data : [];
        for (var gm = 0; gm < gRows.length; gm++) {
          var row = gRows[gm];
          if (!row || !row.id) continue;
          var payload = groupMsgPayload(row.text);
          if (payload === null) continue;
          var parsedGroupPayload = parseMessageReply(payload);
          var groupBody = parsedGroupPayload.text;
          if (parseReactionMessage(groupBody)) continue;
          if (groupBody.indexOf('[[') === 0) continue;
          var group = groupById[row.post_id];
          if (!group) continue;
          var senderProf = row.social_profiles || {};
          msgResults.push({
            kind: 'group',
            groupId: row.post_id,
            groupName: group.name || 'Группа',
            senderName: row.author_id === me.id ? (me.name || me.nick || '') : (senderProf.name || senderProf.nick || ''),
            messageId: row.id,
            createdAt: row.created_at,
            preview: groupBody
          });
        }
        msgResults.sort(function (a, b) {
          return (new Date(b.createdAt).getTime() || 0) - (new Date(a.createdAt).getTime() || 0);
        });
        state.chatsSearchBusy = false;
        state.chatsSearchLoaded = true;
        state.chatsSearchChats = chatResults;
        state.chatsSearchMessages = msgResults;
        renderChatsList();
      });
    }).catch(function () {
      if (seq !== state.chatsSearchSeq) return;
      state.chatsSearchBusy = false;
      state.chatsSearchLoaded = true;
      state.chatsSearchChats = [];
      state.chatsSearchMessages = [];
      renderChatsList();
    });
  }

  function groupInitial(name) {
    var s = String(name || 'Группа').trim();
    return (s.charAt(0) || 'Г').toUpperCase();
  }

  function membersWord(n) {
    var count = Number(n) || 0;
    var m10 = count % 10;
    var m100 = count % 100;
    var word = 'участников';
    if (m10 === 1 && m100 !== 11) word = 'участник';
    else if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) word = 'участника';
    return count + ' ' + word;
  }

  function groupRow(g) {
    var preview = 'Нет сообщений';
    if (g.last) {
      var prefix = g.last.sender_id === me.id ? 'Вы: ' : (g.last.senderName ? g.last.senderName + ': ' : '');
      preview = prefix + messagePreview(g.last.text);
    }
    var muted = isGroupMuted(g.id);
    return '<button type="button" class="card chat-row group-row" data-act="open-group" data-id="' + esc(g.id) + '">' +
      '<span class="avatar avatar-md group-avatar">' + esc(groupInitial(g.name)) + '</span>' +
      '<span class="chat-row-text">' +
        '<span class="chat-row-name">' + esc(g.name) + '</span>' +
        '<span class="chat-row-preview">' + esc(preview) + '</span>' +
      '</span>' +
      '<span class="chat-row-meta">' +
        '<span class="chat-row-time">' + esc(timeShort((g.last && g.last.created_at) || g.createdAt)) + '</span>' +
        (g.unread && !muted ? '<span class="unread-badge">' + g.unread + '</span>' : '') +
        (muted ? '<span class="chat-row-muted" aria-label="Уведомления отключены" title="Уведомления отключены">' + ICON.bellOff + '</span>' : '') +
      '</span>' +
    '</button>';
  }

  function chatRow(c) {
    var o = c.other || {};
    var preview = c.last ? ((c.last.sender_id === me.id ? 'Вы: ' : '') + messagePreview(c.last.text)) : 'Нет сообщений';
    var muted = isChatMuted(c.id);
    return '<button type="button" class="card chat-row" data-act="open-chat" data-id="' + esc(c.id) + '">' +
      avatarHtml(o, 'md') +
      '<span class="chat-row-text">' +
        '<span class="chat-row-name">' + esc(o.name || o.nick || 'Пользователь') + '</span>' +
        '<span class="chat-row-preview">' + esc(preview) + '</span>' +
      '</span>' +
      '<span class="chat-row-meta">' +
        '<span class="chat-row-time">' + esc(c.last ? timeShort(c.last.created_at) : '') + '</span>' +
        (c.unread && !muted ? '<span class="unread-badge">' + c.unread + '</span>' : '') +
        (muted ? '<span class="chat-row-muted" aria-label="Уведомления отключены" title="Уведомления отключены">' + ICON.bellOff + '</span>' : '') +
      '</span>' +
    '</button>';
  }

  function renderChat(root) {
    var o = state.chatOther;
    if (!o) {
      state.view = 'chats';
      renderChats(root);
      return;
    }
    var allowed = dmAllowed(o);
    var muted = isChatMuted(state.activeChatId);
    var draft = state.activeChatId ? getChatDraft(false, state.activeChatId) : '';
    var hasPinned = !!currentPinned();
    root.innerHTML =
      '<div class="chat-top">' +
        '<div class="chat-head">' +
          '<button type="button" class="icon-btn plain" data-act="back-chats" aria-label="Назад">' + ICON.back + '</button>' +
          '<button type="button" class="chat-peer" data-act="open-user" data-id="' + esc(o.id) + '">' +
            avatarHtml(o, 'sm') +
            '<span class="chat-peer-text">' +
              '<span class="chat-peer-name">' + esc(o.name || o.nick || 'Пользователь') + '</span>' +
              '<span class="chat-peer-nick">@' + esc(o.nick || '') + '</span>' +
            '</span>' +
          '</button>' +
          '<button type="button" class="icon-btn plain chat-search-btn' + (chatSearchOpen ? ' active' : '') + '" data-act="chat-search-toggle" aria-label="Поиск по сообщениям">' + ICON.search + '</button>' +
          '<button type="button" class="icon-btn plain chat-mute-btn" data-act="toggle-mute-chat" data-id="' + esc(state.activeChatId) + '" aria-label="' + (muted ? 'Включить уведомления' : 'Отключить уведомления') + '">' + (muted ? ICON.bellOff : ICON.bell) + '</button>' +
          '<button type="button" class="icon-btn plain" data-act="user-menu" data-id="' + esc(o.id) + '" aria-label="Действия">⋯</button>' +
        '</div>' +
        chatSearchBarHtml() +
        '<div class="chat-pinned-bar" id="chatPinnedBar"' + (hasPinned ? '' : ' hidden') + '>' + pinnedBarHtml() + '</div>' +
      '</div>' +
      '<div class="chat-messages" id="chatMessages">' + chatMessagesHtml() + '</div>' +
      '<div class="chat-composer">' +
        chatReplyBarHtml() +
        '<div class="chat-draft-note" id="chatDraftNote"' + (draft ? '' : ' hidden') + '>Черновик</div>' +
        '<div class="chat-composer-row">' +
          (allowed
            ? '<input class="social-input chat-input" id="chatInput" type="text" placeholder="Сообщение…" maxlength="4000" autocomplete="off" value="' + esc(draft) + '"' + (state.voiceRecording ? ' hidden' : '') + '>' +
              '<div class="chat-recording" id="chatRecording"' + (state.voiceRecording ? '' : ' hidden') + '>' +
                '<span class="chat-rec-dot"></span>' +
                '<span class="chat-rec-label">Голосовое сообщение…</span>' +
                '<span class="chat-rec-time" id="chatRecTime">0:00 / 1:00</span>' +
              '</div>' +
              '<button type="button" class="btn chat-photo" data-act="chat-photo" aria-label="Отправить фото"' + (state.voiceRecording ? ' hidden' : '') + '>' + ICON.image + '</button>' +
              '<button type="button" class="btn chat-mic' + (state.voiceRecording ? ' recording' : '') + '" id="chatMicBtn" data-act="voice-toggle" aria-label="' + (state.voiceRecording ? 'Остановить и отправить' : 'Записать голосовое') + '"' + (state.voiceSending ? ' disabled' : '') + '>' + (state.voiceRecording ? ICON.micStop : ICON.mic) + '</button>' +
              '<button type="button" class="btn gold chat-send" data-act="send-message" aria-label="Отправить"' + (state.voiceRecording ? ' hidden' : '') + '>' + ICON.send + '</button>'
            : '<p class="hint chat-blocked">' + esc(dmHint(o) || 'Сообщения ограничены') + '</p>') +
        '</div>' +
      '</div>';
    scrollChatToBottom();
  }

  function chatMessagesHtml() {
    if (state.view === 'group') return groupMessagesHtml();
    if (!state.messages.length) {
      return '<div class="social-empty"><p class="hint">Сообщений пока нет. Напишите первым!</p></div>';
    }
    var html = '';
    for (var i = 0; i < state.messages.length; i++) {
      var m = state.messages[i];
      if (chatUnreadDivider && chatUnreadDivider.chatId === state.activeChatId && chatUnreadDivider.messageId === m.id) {
        html += '<div class="chat-new-divider" data-divider-msg="' + esc(m.id) + '"><span>Новые сообщения</span></div>';
      }
      var mine = m.sender_id === me.id;
      var parsed = parseChatText(m.text);
      var bodyText = parsed.text;
      var quoteHtml = messageReplyQuoteHtml(parsed.reply);
      var voice = parseVoiceMessage(bodyText);
      var photo = voice ? null : parsePhotoMessage(bodyText);
      var forward = (voice || photo) ? null : parseForwardMessage(bodyText);
      var content;
      var bubbleExtra = '';
      if (voice) {
        content = quoteHtml + '<div class="voice-msg">' +
            voicePlayButton(m.id, voice) +
            '<span class="voice-duration">' + esc(formatVoiceDuration(voice.duration)) + '</span>' +
          '</div>';
        bubbleExtra = ' voice-bubble';
      } else if (photo) {
        content = quoteHtml + chatPhotoHtml(photo.urls);
        bubbleExtra = ' photo-bubble';
      } else if (forward) {
        content = quoteHtml + forwardMessageHtml(forward);
        bubbleExtra = ' forward-bubble';
      } else {
        content = quoteHtml + '<div class="bubble-text">' + esc(bodyText) + '</div>';
      }
      html += '<div class="bubble-row' + (mine ? ' mine' : '') + '">' +
        '<div class="bubble-col' + (mine ? ' mine' : '') + '">' +
          '<div class="bubble' + (mine ? ' mine' : '') + bubbleExtra + '" data-msg="' + esc(m.id) + '">' +
            content +
            bubbleTimeHtml(m.created_at, parsed.edited) +
          '</div>' +
          reactionsHtml(m.id) +
        '</div>' +
      '</div>';
    }
    return html;
  }

  function currentReactions() {
    return state.view === 'group' ? state.groupReactions : state.reactions;
  }

  function reactionsHtml(messageId) {
    var list = currentReactions()[messageId] || [];
    if (!list.length) return '';
    var groups = {};
    var order = [];
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (!groups[r.emoji]) {
        groups[r.emoji] = { count: 0, mine: false };
        order.push(r.emoji);
      }
      groups[r.emoji].count++;
      if (r.userId === me.id) groups[r.emoji].mine = true;
    }
    var html = '';
    for (var j = 0; j < order.length; j++) {
      var emoji = order[j];
      var g = groups[emoji];
      html += '<button type="button" class="reaction-chip' + (g.mine ? ' mine' : '') + '" data-act="reaction-chip" data-id="' + esc(messageId) + '" data-emoji="' + esc(emoji) + '" aria-label="' + (g.mine ? 'Убрать реакцию' : 'Поставить реакцию') + '">' +
        '<span>' + esc(emoji) + '</span>' + (g.count > 1 ? '<span class="reaction-count">' + g.count + '</span>' : '') +
      '</button>';
    }
    return '<div class="reaction-row">' + html + '</div>';
  }

  function renderChatMessages() {
    var el = $('chatMessages');
    if (el) el.innerHTML = chatMessagesHtml();
    if (chatSearchOpen) refreshChatSearch();
  }

  function focusChatMessage(messageId) {
    if (!messageId) return false;
    var box = $('chatMessages');
    if (!box) return false;
    var nodes = box.querySelectorAll('[data-msg]');
    var target = null;
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].getAttribute('data-msg') === messageId) { target = nodes[i]; break; }
    }
    if (!target) return false;
    var bubble = target.classList.contains('bubble') ? target : (target.closest ? target.closest('.bubble') : null);
    if (!bubble) return false;
    try { bubble.scrollIntoView({ block: 'center' }); } catch (e) { try { bubble.scrollIntoView(); } catch (e2) {} }
    bubble.classList.add('msg-focus');
    setTimeout(function () { bubble.classList.remove('msg-focus'); }, 2200);
    return true;
  }

  function isNearBottom() {
    return (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 320);
  }

  function scrollChatToBottom() {
    window.scrollTo(0, document.documentElement.scrollHeight);
  }

  // MARK: - Data

  function mapPost(row) {
    var prof = row.social_profiles || {};
    var likes = row.social_likes || [];
    var comments = row.social_comments || [];
    var parsedPost = parsePostText(row.text);
    var repostAuthor = null;
    if (row.repost_author_id) {
      var rp = row.repost_author || {};
      repostAuthor = {
        id: row.repost_author_id,
        nick: rp.nick || '',
        name: rp.name || '',
        gender: rp.gender || 'm',
        avatar_url: rp.avatar_url || '',
        is_private: !!rp.is_private
      };
    }
    var media = row.image_url || '';
    var isVideo = isVideoUrl(media);
    var images = [];
    if (!isVideo) {
      if (parsedPost.photos && parsedPost.photos.length) images = parsedPost.photos.slice(0, MAX_PHOTOS);
      else if (media) images = [media];
    }
    var pollVotes = [];
    var pollMyVote = -1;
    var commentCount = 0;
    var pinned = false;
    if (parsedPost.poll) {
      pollVotes = parsedPost.poll.options.map(function () { return 0; });
    }
    var voteByUser = {};
    (comments || []).forEach(function (c) {
      if (!c) return;
      if (String(c.text || '') === PIN_COMMENT_PREFIX) { pinned = true; return; }
      if (parseCommentLikeMarker(c.text)) return;
      var voteIdx = parsePollVote(c.text);
      if (voteIdx === null) { commentCount++; return; }
      if (!parsedPost.poll || voteIdx >= pollVotes.length) return;
      var voterId = c.author_id || '';
      if (!voterId) return;
      var prev = voteByUser[voterId];
      if (!prev || (new Date(c.created_at).getTime() || 0) >= (new Date(prev.created_at).getTime() || 0)) {
        voteByUser[voterId] = { index: voteIdx, created_at: c.created_at };
      }
    });
    if (parsedPost.poll) {
      Object.keys(voteByUser).forEach(function (voterId) {
        var v = voteByUser[voterId];
        if (v.index >= 0 && v.index < pollVotes.length) pollVotes[v.index]++;
        if (me && voterId === me.id) pollMyVote = v.index;
      });
    }
    return {
      id: row.id,
      authorId: row.author_id,
      text: parsedPost.text,
      edited: parsedPost.edited,
      pinned: pinned,
      poll: parsedPost.poll,
      pollSuffix: parsedPost.pollSuffix,
      pollVotes: pollVotes,
      pollMyVote: pollMyVote,
      imageUrl: images[0] || '',
      images: images,
      photos: parsedPost.photos || [],
      photosSuffix: parsedPost.photosSuffix || '',
      videoUrl: isVideo ? media : '',
      repostOf: row.repost_of || null,
      repostAuthor: repostAuthor,
      createdAt: row.created_at,
      author: {
        id: row.author_id,
        nick: prof.nick || '',
        name: prof.name || '',
        gender: prof.gender || 'm',
        avatar_url: prof.avatar_url || '',
        is_private: !!prof.is_private
      },
      likeIds: likes.map(function (x) { return x.user_id; }),
      commentsCount: commentCount
    };
  }

  function parseEditedText(raw) {
    var s = String(raw == null ? '' : raw);
    if (s.indexOf(EDITED_MARK) === 0) {
      return { text: s.slice(EDITED_MARK.length), edited: true };
    }
    return { text: s, edited: false };
  }

  function parsePollVote(text) {
    var s = String(text || '');
    if (s.indexOf(POLL_VOTE_PREFIX) !== 0) return null;
    var rest = s.slice(POLL_VOTE_PREFIX.length);
    if (!/^\d+$/.test(rest)) return null;
    var idx = Number(rest);
    return idx >= 0 && idx <= 3 ? idx : null;
  }

  function isCommentUuid(value) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(value || ''));
  }

  function parseCommentLikeMarker(text) {
    var s = String(text || '');
    if (s.indexOf(COMMENT_LIKE_PREFIX) !== 0) return null;
    var id = s.slice(COMMENT_LIKE_PREFIX.length).trim();
    return isCommentUuid(id) ? id : null;
  }

  function parseCommentText(raw) {
    var s = String(raw == null ? '' : raw);
    if (s.indexOf(COMMENT_REPLY_PREFIX) === 0) {
      var rest = s.slice(COMMENT_REPLY_PREFIX.length);
      var sep = rest.indexOf('|');
      if (sep > 0) {
        var parentId = rest.slice(0, sep).trim();
        if (isCommentUuid(parentId)) return { text: rest.slice(sep + 1), replyTo: parentId };
      }
    }
    return { text: s, replyTo: null };
  }

  function parsePollContent(text) {
    var s = String(text || '');
    var idx = s.indexOf(POLL_MARK);
    if (idx === -1) return { text: s, poll: null, pollSuffix: '' };
    var clean = s.slice(0, idx);
    var suffix = s.slice(idx);
    var poll = null;
    try {
      var data = JSON.parse(s.slice(idx + POLL_MARK.length));
      var question = data && typeof data.q === 'string' ? data.q.trim() : '';
      var opts = data && Array.isArray(data.o) ? data.o.filter(function (x) { return typeof x === 'string' && x.trim(); }).slice(0, 4) : [];
      if (question && opts.length >= 2) poll = { question: question.slice(0, 200), options: opts.map(function (x) { return x.trim().slice(0, 100); }) };
    } catch (e) { poll = null; }
    return { text: clean, poll: poll, pollSuffix: suffix };
  }

  function parsePhotosContent(text) {
    var s = String(text || '');
    var idx = s.indexOf(PHOTO_MARK);
    if (idx === -1) return { text: s, photos: [], photosSuffix: '' };
    var clean = s.slice(0, idx);
    var suffix = s.slice(idx);
    var photos = [];
    try {
      var data = JSON.parse(s.slice(idx + PHOTO_MARK.length));
      if (Array.isArray(data)) {
        photos = data.filter(function (x) { return typeof x === 'string' && /^https?:\/\//i.test(x); }).slice(0, MAX_PHOTOS);
      }
    } catch (e) { photos = []; }
    return { text: clean, photos: photos, photosSuffix: suffix };
  }

  function parsePostText(raw) {
    var ed = parseEditedText(raw);
    var po = parsePollContent(ed.text);
    var ph = parsePhotosContent(po.text);
    return {
      text: ph.text,
      edited: ed.edited,
      poll: po.poll,
      pollSuffix: po.pollSuffix,
      photos: ph.photos,
      photosSuffix: ph.photosSuffix
    };
  }

  var POST_FIELDS = 'id, author_id, text, image_url, repost_of, repost_author_id, created_at, social_profiles!social_posts_author_id_fkey(nick, name, gender, avatar_url, is_private), repost_author:social_profiles!social_posts_repost_author_id_fkey(nick, name, gender, avatar_url, is_private), social_likes(user_id), social_comments(id, author_id, text, created_at)';

  function sortPinnedPosts(list) {
    if (!Array.isArray(list) || list.length < 2) return list;
    var pinned = [];
    var normal = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].pinned) pinned.push(list[i]);
      else normal.push(list[i]);
    }
    if (!pinned.length) return list;
    list.length = 0;
    for (var a = 0; a < pinned.length; a++) list.push(pinned[a]);
    for (var b = 0; b < normal.length; b++) list.push(normal[b]);
    return list;
  }

  function mergePinnedFirst(baseList, pinnedList) {
    var out = [];
    var seen = {};
    var push = function (p) {
      if (!p || !p.id || seen[p.id]) return;
      seen[p.id] = true;
      out.push(p);
    };
    (pinnedList || []).forEach(push);
    (baseList || []).forEach(push);
    return sortPinnedPosts(out);
  }

  function fetchPinnedPostsForAuthor(authorId) {
    return sb.from('social_posts').select('id').eq('author_id', authorId).limit(1000).then(function (pres) {
      if (!pres || pres.error) return { data: [] };
      var ids = (pres.data || []).map(function (p) { return p && p.id; }).filter(Boolean);
      if (!ids.length) return { data: [] };
      return sb.from('social_comments').select('post_id').eq('text', PIN_COMMENT_PREFIX).in('post_id', ids).limit(300).then(function (mres) {
        if (!mres || mres.error) return { data: [] };
        var pinnedIds = [];
        (mres.data || []).forEach(function (r) {
          if (r && r.post_id && pinnedIds.indexOf(r.post_id) === -1) pinnedIds.push(r.post_id);
        });
        if (!pinnedIds.length) return { data: [] };
        return sb.from('social_posts').select(POST_FIELDS).in('id', pinnedIds)
          .not('text', 'like', STORY_PREFIX + '%')
          .not('text', 'like', HIGHLIGHT_PREFIX + '%')
          .not('text', 'like', GROUP_PREFIX + '%')
          .order('created_at', { ascending: false })
          .limit(10);
      });
    });
  }

  function fetchPinnedPostsForFeed() {
    return sb.from('social_comments').select('post_id').eq('text', PIN_COMMENT_PREFIX).limit(300).then(function (mres) {
      if (!mres || mres.error) return { data: [] };
      var ids = [];
      (mres.data || []).forEach(function (r) {
        if (r && r.post_id && ids.indexOf(r.post_id) === -1) ids.push(r.post_id);
      });
      if (!ids.length) return { data: [] };
      return sb.from('social_posts').select(POST_FIELDS).in('id', ids)
        .not('text', 'like', STORY_PREFIX + '%')
        .not('text', 'like', HIGHLIGHT_PREFIX + '%')
        .not('text', 'like', GROUP_PREFIX + '%')
        .order('created_at', { ascending: false })
        .limit(30);
    });
  }

  function setLocalPinned(postId, pinned) {
    eachPost(postId, function (p) { p.pinned = pinned; });
    for (var i = 0; i < state.bookmarks.length; i++) {
      if (state.bookmarks[i].id === postId) state.bookmarks[i].pinned = pinned;
    }
    sortPinnedPosts(state.feed);
    sortPinnedPosts(state.profilePosts);
    sortPinnedPosts(state.userPosts);
  }

  function togglePinPost(postId) {
    if (!me || !postId || pinBusy) return;
    var post = getPost(postId);
    if (!post) return;
    if (!(post.authorId === me.id || isStaff())) return;
    pinBusy = true;
    closeSheet();
    var wantPin = !post.pinned;
    var authorId = post.authorId;
    if (!wantPin) {
      sb.from('social_comments').delete().eq('post_id', postId).eq('text', PIN_COMMENT_PREFIX).then(function (res) {
        pinBusy = false;
        if (res && res.error) {
          toast('Не удалось изменить закрепление');
          return;
        }
        setLocalPinned(postId, false);
        toast('Закрепление снято');
        render();
      }).catch(function () {
        pinBusy = false;
        toast('Нет связи с сервером');
      });
      return;
    }
    sb.from('social_posts').select('id').eq('author_id', authorId).limit(1000).then(function (pres) {
      if (!pres || pres.error) throw new Error('posts');
      var ids = (pres.data || []).map(function (p) { return p && p.id; }).filter(Boolean);
      if (!ids.length) return { data: [] };
      return sb.from('social_comments').select('post_id').eq('text', PIN_COMMENT_PREFIX).in('post_id', ids).limit(300);
    }).then(function (mres) {
      if (!mres || mres.error) throw new Error('markers');
      var seen = {};
      var count = 0;
      (mres.data || []).forEach(function (r) {
        if (!r || !r.post_id || r.post_id === postId || seen[r.post_id]) return;
        seen[r.post_id] = true;
        count++;
      });
      if (count >= 3) {
        pinBusy = false;
        toast('Можно закрепить не больше трёх записей');
        return null;
      }
      return sb.from('social_comments').insert({ post_id: postId, author_id: me.id, text: PIN_COMMENT_PREFIX }).then(function (ires) {
        pinBusy = false;
        if (ires && ires.error) {
          toast('Не удалось изменить закрепление');
          return;
        }
        setLocalPinned(postId, true);
        toast('Запись закреплена');
        render();
      });
    }).catch(function () {
      pinBusy = false;
      toast('Не удалось изменить закрепление');
    });
  }

  function loadFeed(reset) {
    if (state.feedBusy || !me) return;
    state.feedBusy = true;
    if (reset) state.feedDone = false;
    var q = sb.from('social_posts')
      .select(POST_FIELDS)
      .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
      .not('text', 'like', GROUP_PREFIX + '%')
      .order('created_at', { ascending: false })
      .limit(PAGE_LIMIT);
    if (!reset && state.feed.length) {
      q = q.lt('created_at', state.feed[state.feed.length - 1].createdAt);
    }
    var qPinned = reset ? fetchPinnedPostsForFeed() : Promise.resolve({ data: [] });
    Promise.all([q, qPinned]).then(function (out) {
      var res = out[0] || {};
      var pinRes = out[1] || {};
      state.feedBusy = false;
      state.feedLoaded = true;
      if (res.error) {
        toast('Не удалось загрузить ленту');
        if (state.view === 'feed') render();
        return;
      }
      var rows = filterVisiblePosts((res.data || []).map(mapPost));
      var pinned = !pinRes.error
        ? filterVisiblePosts((pinRes.data || []).map(mapPost)).filter(function (p) { return p.pinned; })
        : [];
      if (reset) {
        state.feed = mergePinnedFirst(rows, pinned);
      } else {
        var seen = {};
        for (var i = 0; i < state.feed.length; i++) seen[state.feed[i].id] = true;
        for (var j = 0; j < rows.length; j++) {
          if (!seen[rows[j].id]) state.feed.push(rows[j]);
        }
        for (var k = 0; k < pinned.length; k++) {
          if (!seen[pinned[k].id]) state.feed.push(pinned[k]);
        }
        sortPinnedPosts(state.feed);
      }
      if (rows.length < PAGE_LIMIT) state.feedDone = true;
      if (state.view === 'feed') render();
    }).catch(function () {
      state.feedBusy = false;
      state.feedLoaded = true;
      toast('Нет связи с сервером');
      if (state.view === 'feed') render();
    });
  }

  function allPostLists() {
    return [state.feed, state.profilePosts, state.userPosts, state.recPosts];
  }

  function getPost(postId) {
    var lists = allPostLists();
    for (var l = 0; l < lists.length; l++) {
      for (var i = 0; i < lists[l].length; i++) {
        if (lists[l][i].id === postId) return lists[l][i];
      }
    }
    return null;
  }

  function eachPost(postId, fn) {
    var lists = allPostLists();
    for (var l = 0; l < lists.length; l++) {
      for (var i = 0; i < lists[l].length; i++) {
        if (lists[l][i].id === postId) fn(lists[l][i]);
      }
    }
  }

  function removePost(postId) {
    var lists = allPostLists();
    for (var l = 0; l < lists.length; l++) {
      lists[l] = lists[l].filter(function (p) { return p.id !== postId && p.repostOf !== postId; });
    }
    state.feed = lists[0];
    state.profilePosts = lists[1];
    state.userPosts = lists[2];
    state.recPosts = lists[3];
  }

  function toggleLike(postId) {
    var post = getPost(postId);
    if (!post) return;
    var liked = post.likeIds.indexOf(me.id) !== -1;
    var oldLikes = post.likeIds.slice();
    if (liked) {
      eachPost(postId, function (p) {
        p.likeIds = p.likeIds.filter(function (x) { return x !== me.id; });
      });
      render();
      sb.from('social_likes').delete().eq('post_id', postId).eq('user_id', me.id).then(function (res) {
        if (res.error) { eachPost(postId, function (p) { p.likeIds = oldLikes.slice(); }); render(); toast('Не удалось убрать отметку'); }
      }).catch(function () {});
    } else {
      eachPost(postId, function (p) {
        if (p.likeIds.indexOf(me.id) === -1) p.likeIds = p.likeIds.concat([me.id]);
      });
      render();
      sb.from('social_likes').insert({ post_id: postId, user_id: me.id }).then(function (res) {
        if (res.error) {
          eachPost(postId, function (p) { p.likeIds = oldLikes.slice(); });
          render();
          toast(writeErrorText(res.error, 'Не удалось поставить отметку'));
        } else {
          trackGoal('community_like');
        }
      }).catch(function () {});
    }
  }

  function onPostDoubleTap(ev) {
    if (Date.now() < storySwipeGuardUntil) return;
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('button, a, input, textarea, select, video, audio')) {
      lastPostTapId = null;
      return;
    }
    var card = t.closest('.post-card');
    if (!card) {
      lastPostTapId = null;
      return;
    }
    var postId = card.getAttribute('data-post');
    if (!postId) return;
    var now = Date.now();
    if (lastPostTapId === postId && now - lastPostTapAt < 350) {
      lastPostTapId = null;
      lastPostTapAt = 0;
      doubleTapLike(postId);
    } else {
      lastPostTapId = postId;
      lastPostTapAt = now;
    }
  }

  function doubleTapLike(postId) {
    var post = getPost(postId);
    if (!post || !me) return;
    if (post.likeIds.indexOf(me.id) === -1) toggleLike(postId);
    var card = document.querySelector('.post-card[data-post="' + postId + '"]');
    if (!card || card.querySelector('.post-like-pop')) return;
    var pop = document.createElement('div');
    pop.className = 'post-like-pop';
    pop.innerHTML = ICON.heartFilled;
    card.appendChild(pop);
    setTimeout(function () {
      if (pop.parentNode) pop.parentNode.removeChild(pop);
    }, 650);
  }

  function toggleComments(postId) {
    if (state.commentsOpen[postId]) {
      state.commentsOpen[postId] = false;
      if (state.commentReply) delete state.commentReply[postId];
      render();
      return;
    }
    state.commentsOpen[postId] = true;
    state.comments[postId] = state.comments[postId] || [];
    render();
    loadComments(postId);
  }

  function loadComments(postId) {
    Promise.all([
      sb.from('social_comments')
        .select('id, post_id, author_id, text, created_at, social_profiles!social_comments_author_id_fkey(nick, name, avatar_url)')
        .not('text', 'like', POLL_VOTE_PREFIX + '%')
        .not('text', 'like', COMMENT_LIKE_PREFIX + '%')
        .not('text', 'like', PIN_COMMENT_PREFIX + '%')
        .eq('post_id', postId)
        .order('created_at', { ascending: true })
        .limit(100),
      sb.from('social_comments')
        .select('id, author_id, text')
        .like('text', COMMENT_LIKE_PREFIX + '%')
        .eq('post_id', postId)
        .limit(500)
    ]).then(function (out) {
      var res = out[0] || {};
      var likesRes = out[1] || {};
      if (res.error) { toast('Не удалось загрузить комментарии'); return; }
      var rows = (res.data || []).filter(function (row) {
        return parsePollVote(row.text) === null && !parseCommentLikeMarker(row.text) && String(row.text || '') !== PIN_COMMENT_PREFIX;
      }).map(function (row) {
        var p = row.social_profiles || {};
        var parsed = parseCommentText(row.text);
        return {
          id: row.id,
          postId: row.post_id,
          authorId: row.author_id,
          text: parsed.text,
          replyTo: parsed.replyTo,
          createdAt: row.created_at,
          likeIds: [],
          author: { nick: p.nick || '', name: p.name || '', avatar_url: p.avatar_url || '' }
        };
      });
      var byId = {};
      rows.forEach(function (c) { byId[c.id] = c; });
      var likeSeen = {};
      ((!likesRes.error && likesRes.data) || []).forEach(function (row) {
        if (!row) return;
        var targetId = parseCommentLikeMarker(row.text);
        var target = targetId ? byId[targetId] : null;
        if (!target) return;
        var key = targetId + ':' + row.author_id;
        if (likeSeen[key]) return;
        likeSeen[key] = true;
        target.likeIds.push(row.author_id);
      });
      state.comments[postId] = rows;
      eachPost(postId, function (p) { p.commentsCount = rows.length; });
      render();
    }).catch(function () {});
  }

  function sendComment(postId) {
    var input = $('commentInput-' + postId);
    var text = input ? input.value.trim() : '';
    if (!text) return;
    var list = state.comments[postId] || [];
    var reply = state.commentReply && state.commentReply[postId];
    var parent = null;
    if (reply) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === reply.commentId) { parent = list[i]; break; }
      }
      if (!parent) {
        delete state.commentReply[postId];
        reply = null;
      }
    }
    var rowText = text.slice(0, 1000);
    if (parent) {
      var prefix = COMMENT_REPLY_PREFIX + parent.id + '|';
      rowText = prefix + text.slice(0, Math.max(1, 1000 - prefix.length));
    }
    sb.from('social_comments')
      .insert({ post_id: postId, author_id: me.id, text: rowText })
      .select('id, post_id, author_id, text, created_at')
      .single()
      .then(function (res) {
        if (res.error) { toast(writeErrorText(res.error, 'Не удалось отправить комментарий')); return; }
        trackGoal('community_comment');
        var row = res.data;
        var parsed = parseCommentText(row.text);
        state.comments[postId] = (state.comments[postId] || []).concat([{
          id: row.id,
          postId: postId,
          authorId: row.author_id,
          text: parsed.text,
          replyTo: parsed.replyTo,
          createdAt: row.created_at,
          likeIds: [],
          author: { nick: me.nick, name: me.name, avatar_url: me.avatar_url || '' }
        }]);
        if (state.commentReply) delete state.commentReply[postId];
        var count = state.comments[postId].length;
        eachPost(postId, function (p) { p.commentsCount = count; });
        render();
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  function deleteComment(commentId, postId) {
    sb.from('social_comments').delete().eq('id', commentId).then(function (res) {
      if (res.error) { toast('Не удалось убрать комментарий'); return; }
      state.comments[postId] = (state.comments[postId] || []).filter(function (c) { return c.id !== commentId; });
      if (state.commentReply && state.commentReply[postId] && state.commentReply[postId].commentId === commentId) {
        delete state.commentReply[postId];
      }
      var count = state.comments[postId].length;
      eachPost(postId, function (p) { p.commentsCount = count; });
      render();
    }).catch(function () {});
  }

  function toggleCommentLike(postId, commentId) {
    if (!me || !postId || !commentId) return;
    var list = state.comments[postId] || [];
    var target = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === commentId) { target = list[i]; break; }
    }
    if (!target) return;
    var busyKey = postId + ':' + commentId;
    if (commentLikeBusy[busyKey]) return;
    commentLikeBusy[busyKey] = true;
    var prev = (target.likeIds || []).slice();
    var liked = prev.indexOf(me.id) !== -1;
    target.likeIds = liked ? prev.filter(function (x) { return x !== me.id; }) : prev.concat([me.id]);
    render();
    var marker = COMMENT_LIKE_PREFIX + commentId;
    var req;
    if (liked) {
      req = sb.from('social_comments').delete().eq('post_id', postId).eq('author_id', me.id).eq('text', marker);
    } else {
      req = sb.from('social_comments').insert({ post_id: postId, author_id: me.id, text: marker });
    }
    req.then(function (res) {
      commentLikeBusy[busyKey] = false;
      if (res && res.error) {
        target.likeIds = prev;
        render();
        toast('Не удалось поставить отметку');
      }
    }).catch(function () {
      commentLikeBusy[busyKey] = false;
      target.likeIds = prev;
      render();
      toast('Нет связи с сервером');
    });
  }

  function startCommentReply(postId, commentId) {
    if (!me || !postId || !commentId) return;
    var list = state.comments[postId] || [];
    var target = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === commentId) { target = list[i]; break; }
    }
    if (!target) return;
    if (!state.commentReply) state.commentReply = {};
    state.commentReply[postId] = { commentId: target.id };
    render();
    var input = $('commentInput-' + postId);
    if (input) {
      try { input.focus(); } catch (e) {}
    }
  }

  function cancelCommentReply(postId) {
    if (state.commentReply) delete state.commentReply[postId];
    render();
  }

  function loadProfilePosts() {
    if (!me) return;
    state.profilePostsBusy = true;
    if (state.view === 'profile') render();
    var q = sb.from('social_posts')
      .select(POST_FIELDS)
      .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
      .not('text', 'like', GROUP_PREFIX + '%')
      .eq('author_id', me.id)
      .order('created_at', { ascending: false })
      .limit(30);
    var qPinned = fetchPinnedPostsForAuthor(me.id);
    Promise.all([q, qPinned]).then(function (out) {
      var res = out[0] || {};
      var pinRes = out[1] || {};
      state.profilePostsBusy = false;
      state.profilePostsLoaded = true;
      if (res.error) { if (state.view === 'profile') render(); return; }
      var rows = filterVisiblePosts((res.data || []).map(mapPost));
      var pinned = !pinRes.error
        ? filterVisiblePosts((pinRes.data || []).map(mapPost)).filter(function (p) { return p.pinned; })
        : [];
      state.profilePosts = mergePinnedFirst(rows, pinned);
      if (state.view === 'profile') render();
    }).catch(function () {
      state.profilePostsBusy = false;
      state.profilePostsLoaded = true;
      if (state.view === 'profile') render();
    });
  }

  function loadUserPosts() {
    var uid = state.userId;
    if (!uid) return;
    state.userPostsBusy = true;
    if (state.view === 'user') render();
    var q = sb.from('social_posts')
      .select(POST_FIELDS)
      .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
      .not('text', 'like', GROUP_PREFIX + '%')
      .eq('author_id', uid)
      .order('created_at', { ascending: false })
      .limit(30);
    var qPinned = fetchPinnedPostsForAuthor(uid);
    Promise.all([q, qPinned]).then(function (out) {
      var res = out[0] || {};
      var pinRes = out[1] || {};
      if (state.view !== 'user' || state.userId !== uid) return;
      state.userPostsBusy = false;
      state.userPostsLoaded = true;
      if (res.error) { render(); return; }
      var rows = filterVisiblePosts((res.data || []).map(mapPost));
      var pinned = !pinRes.error
        ? filterVisiblePosts((pinRes.data || []).map(mapPost)).filter(function (p) { return p.pinned; })
        : [];
      state.userPosts = mergePinnedFirst(rows, pinned);
      render();
    }).catch(function () {
      if (state.view !== 'user' || state.userId !== uid) return;
      state.userPostsBusy = false;
      state.userPostsLoaded = true;
      render();
    });
  }

  function loadPeople() {
    var raw = String(state.peopleQuery || '').trim().replace(/[,()*%\\]/g, ' ').replace(/\s+/g, ' ').trim();
    var tokens = raw.toLowerCase().split(' ').filter(function (t) { return t; }).slice(0, 4);
    var seq = ++state.peopleSeq;
    state.people = [];
    state.peopleBusy = true;
    state.peopleLoaded = false;
    if (state.view === 'people') renderPeopleList();
    if (!tokens.length) {
      state.peopleBusy = false;
      state.peopleLoaded = true;
      if (state.view === 'people') renderPeopleList();
      return;
    }
    var fields = 'id, nick, name, gender, city, avatar_url, is_private, is_admin, is_moderator';
    var queries = [];
    tokens.forEach(function (token) {
      var pat = '%' + token + '%';
      queries.push(sb.from('social_profiles').select(fields).ilike('name', pat).order('created_at', { ascending: false }).limit(40));
      queries.push(sb.from('social_profiles').select(fields).ilike('nick', pat).order('created_at', { ascending: false }).limit(40));
    });
    Promise.all(queries).then(function (out) {
      if (seq !== state.peopleSeq) return;
      state.peopleBusy = false;
      state.peopleLoaded = true;
      var seen = {};
      var list = [];
      (out || []).forEach(function (res) {
        if (!res || res.error) return;
        (res.data || []).forEach(function (p) {
          if (!p || !p.id || seen[p.id]) return;
          seen[p.id] = true;
          if (state.blocked && state.blocked[p.id]) return;
          var hay = ((p.name || '') + ' ' + (p.nick || '')).toLowerCase();
          for (var t = 0; t < tokens.length; t++) {
            if (hay.indexOf(tokens[t]) === -1) return;
          }
          list.push(p);
        });
      });
      var full = tokens.join(' ');
      function matchRank(p) {
        var name = String(p.name || '').toLowerCase();
        var nick = String(p.nick || '').toLowerCase();
        if (name === full) return 0;
        if (nick === full) return 1;
        if (name.indexOf(tokens[0]) === 0) return 2;
        if (nick.indexOf(tokens[0]) === 0) return 3;
        if (name.indexOf(full) !== -1) return 4;
        if (nick.indexOf(full) !== -1) return 5;
        return 6;
      }
      list.sort(function (a, b) {
        var ra = matchRank(a);
        var rb = matchRank(b);
        if (ra !== rb) return ra - rb;
        return String(a.name || a.nick || '').localeCompare(String(b.name || b.nick || ''), 'ru');
      });
      state.people = list.slice(0, 30);
      if (state.view === 'people') renderPeopleList();
    }).catch(function () {
      if (seq !== state.peopleSeq) return;
      state.peopleBusy = false;
      state.peopleLoaded = true;
      state.people = [];
      if (state.view === 'people') renderPeopleList();
    });
  }

  function recPostScore(post, ctx) {
    var created = new Date(post && post.createdAt).getTime();
    if (!isFinite(created)) created = ctx.now;
    var ageHours = Math.max(0, (ctx.now - created) / 3600000);
    var likes = (post.likeIds || []).length;
    var comments = post.commentsCount || 0;
    var pollVotes = 0;
    if (post.poll && post.pollVotes && post.pollVotes.length) {
      for (var i = 0; i < post.pollVotes.length; i++) pollVotes += Number(post.pollVotes[i]) || 0;
    }
    var engagement = likes + comments * 2 + pollVotes * 1.5;
    var velocity = (engagement + 1) / Math.pow(ageHours + 2, 0.9);
    var freshness = Math.max(0, 1 - ageHours / (24 * 7));
    var boost = 1;
    if (!ctx.following[post.authorId]) boost += 0.25;
    if (ctx.recIds[post.authorId]) boost += 0.2;
    if (ctx.followers[post.authorId]) boost += 0.1;
    if (post.videoUrl) boost += 0.15;
    else if (post.images && post.images.length > 1) boost += 0.12;
    else if (post.images && post.images.length) boost += 0.08;
    if (post.poll) boost += 0.08;
    if (post.repostOf) boost *= 0.9;
    return (velocity + freshness * 0.8) * boost * 10;
  }

  function rankRecommendedPosts(posts, ctx) {
    var fullCtx = {
      now: Date.now(),
      following: (ctx && ctx.following) || {},
      recIds: (ctx && ctx.recIds) || {},
      followers: (ctx && ctx.followers) || {}
    };
    var scored = [];
    for (var i = 0; i < posts.length; i++) {
      var p = posts[i];
      if (!p || !p.id || (me && p.authorId === me.id)) continue;
      if (state.blocked && state.blocked[p.authorId]) continue;
      scored.push({
        post: p,
        score: recPostScore(p, fullCtx),
        created: new Date(p.createdAt).getTime() || 0
      });
    }
    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      if (b.created !== a.created) return b.created - a.created;
      return String(b.post.id).localeCompare(String(a.post.id));
    });
    var perAuthor = {};
    var picked = [];
    for (var j = 0; j < scored.length; j++) {
      var item = scored[j];
      var count = perAuthor[item.post.authorId] || 0;
      if (count >= 2) continue;
      perAuthor[item.post.authorId] = count + 1;
      picked.push(item);
      if (picked.length >= REC_POSTS_POOL) break;
    }
    var result = [];
    var remaining = picked.slice();
    while (remaining.length && result.length < REC_POSTS_LIMIT) {
      var lastAuthor = result.length ? result[result.length - 1].post.authorId : '';
      var idx = -1;
      for (var k = 0; k < remaining.length; k++) {
        if (remaining[k].post.authorId !== lastAuthor) { idx = k; break; }
      }
      if (idx === -1) idx = 0;
      result.push(remaining.splice(idx, 1)[0]);
    }
    return result.map(function (item) { return item.post; });
  }

  function loadRecommendations() {
    if (!me || state.recsBusy) return;
    var uid = me.id;
    var seq = ++state.recsSeq;
    state.recsBusy = true;
    state.recsLoaded = false;
    state.recPostsLoaded = false;
    var qFollowing = sb.from('social_follows')
      .select('following_id, status')
      .eq('follower_id', uid)
      .limit(500);
    var qFollowers = sb.from('social_follows')
      .select('follower_id')
      .eq('following_id', uid)
      .eq('status', 'accepted')
      .limit(500);
    Promise.all([qFollowing, qFollowers]).then(function (out) {
      if (seq !== state.recsSeq || !me || me.id !== uid) return null;
      var following = {};
      var pending = {};
      var nextFollows = {};
      ((out[0] && out[0].data) || []).forEach(function (row) {
        if (!row || !row.following_id) return;
        var st = row.status || 'accepted';
        nextFollows[row.following_id] = st;
        if (st === 'accepted') following[row.following_id] = true;
        else pending[row.following_id] = true;
      });
      if (out[0] && !out[0].error) state.follows = nextFollows;
      var followers = {};
      ((out[1] && out[1].data) || []).forEach(function (row) {
        if (row && row.follower_id) followers[row.follower_id] = true;
      });
      if (out[1] && !out[1].error) state.followers = followers;
      var qProfiles = sb.from('social_profiles')
        .select('id, nick, name, gender, city, avatar_url, is_private, created_at')
        .neq('id', uid)
        .order('created_at', { ascending: false })
        .limit(100);
      var qPosts = sb.from('social_posts')
        .select(POST_FIELDS)
        .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
        .not('text', 'like', GROUP_PREFIX + '%')
        .neq('author_id', uid)
        .order('created_at', { ascending: false })
        .limit(REC_POSTS_POOL);
      return Promise.all([qProfiles, qPosts]).then(function (out2) {
        if (seq !== state.recsSeq || !me || me.id !== uid) return;
        var res = out2[0];
        var rows = res && !res.error ? (res.data || []) : [];
        var list = [];
        var recIds = {};
        rows.forEach(function (p) {
          if (!p || !p.id) return;
          if (following[p.id] || pending[p.id]) return;
          if (state.blocked && state.blocked[p.id]) return;
          p.followsYou = !!followers[p.id];
          recIds[p.id] = true;
          list.push(p);
        });
        list.sort(function (a, b) {
          if (a.followsYou !== b.followsYou) return a.followsYou ? -1 : 1;
          return (new Date(b.created_at).getTime() || 0) - (new Date(a.created_at).getTime() || 0);
        });
        state.recs = list.slice(0, 30);
        var postsRes = out2[1];
        var mapped = postsRes && !postsRes.error ? filterVisiblePosts((postsRes.data || []).map(mapPost)) : [];
        state.recPosts = rankRecommendedPosts(mapped, {
          following: following,
          recIds: recIds,
          followers: followers
        });
        state.recsLoaded = true;
        state.recPostsLoaded = true;
        state.recsBusy = false;
        if (state.view === 'people' && !String(state.peopleQuery || '').trim()) renderPeopleList();
      });
    }).catch(function () {
      if (seq !== state.recsSeq) return;
      state.recsBusy = false;
      state.recsLoaded = true;
      state.recPostsLoaded = true;
      state.recs = [];
      state.recPosts = [];
      if (state.view === 'people' && !String(state.peopleQuery || '').trim()) renderPeopleList();
    });
  }

  function loadChats() {
    if (!me) return Promise.resolve();
    if (state.chatsBusy && state.chatsPromise) return state.chatsPromise;
    state.chatsBusy = true;
    if (state.view === 'chats') renderChatsList();
    var p = sb.from('social_conversations')
      .select('id, user_a, user_b, last_message_at')
      .or('user_a.eq.' + me.id + ',user_b.eq.' + me.id)
      .order('last_message_at', { ascending: false })
      .limit(50)
      .then(function (res) {
        if (res.error) {
          state.chatsBusy = false;
          state.chatsLoaded = true;
          toast('Не удалось загрузить сообщения');
          renderChatsList();
          return;
        }
        var convs = res.data || [];
        var ids = [];
        var otherIds = [];
        for (var i = 0; i < convs.length; i++) {
          ids.push(convs[i].id);
          otherIds.push(convs[i].user_a === me.id ? convs[i].user_b : convs[i].user_a);
        }
        var p1 = otherIds.length
          ? sb.from('social_profiles').select('id, nick, name, gender, avatar_url, dm_policy, is_private, bio').in('id', otherIds)
          : Promise.resolve({ data: [] });
        var p2 = ids.length
          ? sb.from('social_messages').select('id, conversation_id, sender_id, text, created_at, read_at').in('conversation_id', ids).order('created_at', { ascending: false }).limit(400)
          : Promise.resolve({ data: [] });
        return Promise.all([p1, p2]).then(function (out) {
          state.chatsBusy = false;
          state.chatsLoaded = true;
          var profs = {};
          var last = {};
          var unread = {};
          var editByConv = {};
          (out[0].data || []).forEach(function (p) { profs[p.id] = p; });
          (out[1].data || []).forEach(function (m) {
            if (parseReactionMessage(m.text)) return;
            if (parsePinMarker(m.text)) return;
            var ed = parseEditMessage(m.text);
            if (ed) {
              var map = editByConv[m.conversation_id] || (editByConv[m.conversation_id] = {});
              var prevEd = map[ed.targetId];
              if (!prevEd || (new Date(m.created_at).getTime() || 0) >= (new Date(prevEd.created_at).getTime() || 0)) {
                map[ed.targetId] = { text: ed.text, created_at: m.created_at };
              }
              return;
            }
            if (!last[m.conversation_id]) last[m.conversation_id] = m;
            if (m.sender_id !== me.id && !m.read_at) unread[m.conversation_id] = (unread[m.conversation_id] || 0) + 1;
          });
          Object.keys(last).forEach(function (cid) {
            var map = editByConv[cid];
            var lm = last[cid];
            if (!map || !lm) return;
            var ed = map[lm.id];
            if (ed) last[cid] = { id: lm.id, conversation_id: lm.conversation_id, sender_id: lm.sender_id, text: applyEditToMessageText(lm.text, ed.text), created_at: lm.created_at, read_at: lm.read_at };
          });
          state.chats = convs.map(function (c) {
            var oid = c.user_a === me.id ? c.user_b : c.user_a;
            return {
              id: c.id,
              otherId: oid,
              other: profs[oid] || { id: oid, nick: '', name: 'Пользователь', gender: 'm' },
              last: last[c.id] || null,
              unread: unread[c.id] || 0,
              last_message_at: c.last_message_at
            };
          });
          if (state.view === 'chats') renderChatsList();
        });
      }).catch(function () {
        state.chatsBusy = false;
        state.chatsLoaded = true;
        toast('Нет связи с сервером');
        renderChatsList();
      });
    state.chatsPromise = p;
    return p;
  }

  function loadMessages(first) {
    if (!state.activeChatId) return;
    var convId = state.activeChatId;
    var near = isNearBottom();
    var focus = pendingChatFocus && pendingChatFocus.convId === convId ? pendingChatFocus : null;
    var anchorAt = '';
    if (focus && focus.createdAt) anchorAt = focus.createdAt;
    else if (chatFocusAnchor && chatFocusAnchor.convId === convId && chatFocusAnchor.createdAt) anchorAt = chatFocusAnchor.createdAt;
    var req;
    if (anchorAt) {
      var selFields = 'id, conversation_id, sender_id, text, created_at, read_at';
      var qBefore = sb.from('social_messages')
        .select(selFields)
        .eq('conversation_id', convId)
        .lte('created_at', anchorAt)
        .order('created_at', { ascending: false })
        .limit(60);
      var qAfter = sb.from('social_messages')
        .select(selFields)
        .eq('conversation_id', convId)
        .gt('created_at', anchorAt)
        .order('created_at', { ascending: true })
        .limit(200);
      req = Promise.all([qBefore, qAfter]).then(function (out) {
        var err = (out[0] && out[0].error) || (out[1] && out[1].error);
        if (err) return { error: err };
        var beforeRows = ((out[0] && out[0].data) || []).slice().reverse();
        var afterRows = (out[1] && out[1].data) || [];
        return { data: beforeRows.concat(afterRows) };
      });
    } else {
      req = sb.from('social_messages')
        .select('id, conversation_id, sender_id, text, created_at, read_at')
        .eq('conversation_id', convId)
        .order('created_at', { ascending: true })
        .limit(200);
    }
    req.then(function (res) {
      if (state.view !== 'chat' || state.activeChatId !== convId) return;
      if (!res || res.error) return;
      var rows = res.data || [];
      var msgs = [];
      var reactionRows = [];
      var editRows = [];
      var pinRows = [];
      var ids = {};
      for (var r = 0; r < rows.length; r++) {
        var rx = parseReactionMessage(rows[r].text);
        if (rx) reactionRows.push({ row: rows[r], rx: rx });
        else {
          var pinMarker = parsePinMarker(rows[r].text);
          if (pinMarker) pinRows.push({ row: rows[r], pin: pinMarker });
          else {
            var ed = parseEditMessage(rows[r].text);
            if (ed) editRows.push({ row: rows[r], ed: ed });
            else {
              msgs.push(rows[r]);
              ids[rows[r].id] = true;
            }
          }
        }
      }
      if (editRows.length) {
        var msgById = {};
        for (var mi = 0; mi < msgs.length; mi++) msgById[msgs[mi].id] = msgs[mi];
        editRows.sort(function (a, b) {
          return (new Date(a.row.created_at).getTime() || 0) - (new Date(b.row.created_at).getTime() || 0);
        });
        for (var ei = 0; ei < editRows.length; ei++) {
          var targetMsg = msgById[editRows[ei].ed.targetId];
          if (targetMsg) targetMsg.text = applyEditToMessageText(targetMsg.text, editRows[ei].ed.text);
        }
      }
      var latestPin = latestPinMarker(pinRows);
      var nextPinned = latestPin ? {
        chatId: convId,
        messageId: latestPin.messageId,
        authorId: latestPin.authorId,
        author: latestPin.author,
        text: latestPin.text
      } : null;
      var pinnedChanged = JSON.stringify(nextPinned) !== JSON.stringify(chatPinned);
      chatPinned = nextPinned;
      if (first && !focus) {
        var dividerId = '';
        if (!chatFocusAnchor) {
          for (var di = 0; di < msgs.length; di++) {
            if (msgs[di].sender_id !== me.id && !msgs[di].read_at) { dividerId = msgs[di].id; break; }
          }
        }
        chatUnreadDivider = dividerId ? { chatId: convId, messageId: dividerId } : null;
      }
      var reactions = {};
      for (var k = 0; k < reactionRows.length; k++) {
        var rr = reactionRows[k];
        if (!ids[rr.rx.targetId]) continue;
        var target = rr.rx.targetId;
        if (!reactions[target]) reactions[target] = [];
        var entry = { rowId: rr.row.id, userId: rr.row.sender_id, emoji: rr.rx.emoji, createdAt: rr.row.created_at };
        var arr = reactions[target];
        var foundIdx = -1;
        for (var a = 0; a < arr.length; a++) {
          if (arr[a].userId === rr.row.sender_id) { foundIdx = a; break; }
        }
        if (foundIdx === -1) arr.push(entry);
        else if ((new Date(rr.row.created_at).getTime() || 0) >= (new Date(arr[foundIdx].createdAt).getTime() || 0)) arr[foundIdx] = entry;
      }
      var sigParts = [];
      for (var s = 0; s < rows.length; s++) sigParts.push(rows[s].id + ':' + rows[s].text);
      var sig = sigParts.join('|');
      var changed = sig !== state.messagesSig;
      if (changed) {
        state.messagesSig = sig;
        state.messages = msgs;
        state.reactions = reactions;
        renderChatMessages();
        updatePinnedBar();
        if (focus) focusChatMessage(focus.messageId);
        else if (first && chatUnreadDivider && chatUnreadDivider.chatId === convId) scrollToChatDivider(chatUnreadDivider.messageId);
        else if (first || near) scrollChatToBottom();
      } else {
        if (pinnedChanged) updatePinnedBar();
        if (focus) focusChatMessage(focus.messageId);
      }
      if (focus) {
        pendingChatFocus = null;
        if (focus.createdAt) chatFocusAnchor = { convId: convId, createdAt: focus.createdAt };
      }
      markRead(convId, msgs);
    }).catch(function () {});
  }

  function markRead(convId, msgs) {
    var hasUnread = false;
    for (var i = 0; i < msgs.length; i++) {
      if (msgs[i].sender_id !== me.id && !msgs[i].read_at) { hasUnread = true; break; }
    }
    if (!hasUnread) return;
    var now = new Date().toISOString();
    sb.from('social_messages')
      .update({ read_at: now })
      .eq('conversation_id', convId)
      .neq('sender_id', me.id)
      .is('read_at', null)
      .then(function (res) {
        if (res.error) return;
        for (var j = 0; j < state.messages.length; j++) {
          if (state.messages[j].sender_id !== me.id && !state.messages[j].read_at) state.messages[j].read_at = now;
        }
      }).catch(function () {});
  }

  function startChatPolling() {
    stopChatPolling();
    state.chatTimer = setInterval(function () {
      if (state.view === 'chat' && state.activeChatId) {
        loadMessages(false);
        return;
      }
      if (state.view === 'group' && state.activeGroupId) {
        loadGroupMessages(false);
        return;
      }
      stopChatPolling();
    }, 4000);
  }

  function stopChatPolling() {
    if (state.chatTimer) {
      clearInterval(state.chatTimer);
      state.chatTimer = null;
    }
    cancelChatLongPress();
    if (state.voiceRecording || voiceRecorder || voiceStarting) cancelVoiceRecording();
    stopVoicePlayback();
  }

  // MARK: - Групповые чаты

  function parseGroupPost(row) {
    if (!row || !row.id) return null;
    var s = String(row.text || '');
    if (s.indexOf(GROUP_PREFIX) !== 0) return null;
    var name = 'Группа';
    try {
      var data = JSON.parse(s.slice(GROUP_PREFIX.length));
      if (data && typeof data.n === 'string' && data.n.trim()) name = data.n.trim().slice(0, 60);
    } catch (e) {}
    return {
      id: row.id,
      name: name,
      creatorId: row.author_id || '',
      createdAt: row.created_at || '',
      memberCount: null,
      last: null
    };
  }

  function groupMsgPayload(text) {
    var s = String(text || '');
    if (s.indexOf(GROUP_MSG_PREFIX) !== 0) return null;
    return s.slice(GROUP_MSG_PREFIX.length);
  }

  function groupRowPreview(row) {
    var payload = groupMsgPayload(row && row.text);
    if (payload === null) return null;
    if (parseReactionMessage(payload)) return null;
    if (parseEditMessage(payload)) return null;
    if (parsePinMarker(payload)) return null;
    var prof = (row && row.social_profiles) || {};
    return {
      id: row.id,
      text: payload,
      sender_id: row.author_id,
      senderName: prof.name || prof.nick || '',
      created_at: row.created_at
    };
  }

  function findGroup(groupId) {
    for (var i = 0; i < state.groups.length; i++) {
      if (state.groups[i].id === groupId) return state.groups[i];
    }
    return null;
  }

  function computeGroupMemberIds(rows, creatorId) {
    var members = {};
    if (creatorId) members[creatorId] = true;
    var sorted = (rows || []).slice().sort(function (a, b) {
      return (new Date(a && a.created_at).getTime() || 0) - (new Date(b && b.created_at).getTime() || 0);
    });
    for (var i = 0; i < sorted.length; i++) {
      var row = sorted[i];
      if (!row) continue;
      var t = String(row.text || '');
      if (t.indexOf(GROUP_MEMBER_PREFIX) === 0) {
        var uid = t.slice(GROUP_MEMBER_PREFIX.length).trim();
        if (uid) members[uid] = true;
      } else if (t.indexOf(GROUP_LEAVE_PREFIX) === 0) {
        if (row.author_id) delete members[row.author_id];
      }
    }
    return Object.keys(members);
  }

  function loadGroupMembership(gid, creatorId) {
    var g = (state.activeGroup && state.activeGroup.id === gid) ? state.activeGroup : findGroup(gid);
    var cid = creatorId || (g && g.creatorId) || '';
    var qMember = sb.from('social_comments')
      .select('id, author_id, text, created_at')
      .eq('post_id', gid)
      .like('text', GROUP_MEMBER_PREFIX + '%')
      .limit(500);
    var qLeave = sb.from('social_comments')
      .select('id, author_id, text, created_at')
      .eq('post_id', gid)
      .like('text', GROUP_LEAVE_PREFIX + '%')
      .limit(500);
    return Promise.all([qMember, qLeave]).then(function (out) {
      var err = (out[0] && out[0].error) || (out[1] && out[1].error);
      if (err) throw err;
      var rows = ((out[0] && out[0].data) || []).concat((out[1] && out[1].data) || []);
      var memberIds = computeGroupMemberIds(rows, cid);
      return { memberIds: memberIds, memberCount: memberIds.length };
    });
  }

  function loadGroups() {
    if (!me) return Promise.resolve();
    if (state.groupsBusy && state.groupsPromise) return state.groupsPromise;
    var uid = me.id;
    state.groupsBusy = true;
    if (state.view === 'chats') renderChatsList();
    var qOwn = sb.from('social_posts')
      .select('id, author_id, text, created_at')
      .like('text', GROUP_PREFIX + '%')
      .eq('author_id', uid);
    var qMember = sb.from('social_comments')
      .select('post_id, created_at')
      .eq('text', GROUP_MEMBER_PREFIX + uid)
      .limit(200);
    var qLeave = sb.from('social_comments')
      .select('post_id, created_at')
      .eq('author_id', uid)
      .like('text', GROUP_LEAVE_PREFIX + '%')
      .limit(200);
    var p = Promise.all([qOwn, qMember, qLeave]).then(function (out) {
      var leftTs = {};
      ((out[2] && out[2].data) || []).forEach(function (r) {
        if (!r || !r.post_id) return;
        var t = new Date(r.created_at).getTime() || 0;
        if (!leftTs[r.post_id] || t > leftTs[r.post_id]) leftTs[r.post_id] = t;
      });
      var memberTs = {};
      ((out[1] && out[1].data) || []).forEach(function (r) {
        if (!r || !r.post_id) return;
        var t = new Date(r.created_at).getTime() || 0;
        if (!memberTs[r.post_id] || t > memberTs[r.post_id]) memberTs[r.post_id] = t;
      });
      var ids = [];
      var seen = {};
      function addId(id) {
        if (!id || seen[id]) return;
        seen[id] = true;
        ids.push(id);
      }
      ((out[0] && out[0].data) || []).forEach(function (p) {
        if (!p || !p.id) return;
        if (leftTs[p.id]) return;
        addId(p.id);
      });
      Object.keys(memberTs).forEach(function (gid) {
        if (leftTs[gid] && leftTs[gid] >= memberTs[gid]) return;
        addId(gid);
      });
      if (!ids.length) return { groupsRes: { data: [] }, msgsRes: { data: [] } };
      var qGroups = sb.from('social_posts')
        .select('id, author_id, text, created_at')
        .in('id', ids);
      var qMsgs = sb.from('social_comments')
        .select('id, post_id, author_id, text, created_at, social_profiles!social_comments_author_id_fkey(nick, name)')
        .in('post_id', ids)
        .like('text', GROUP_MSG_PREFIX + '%')
        .order('created_at', { ascending: false })
        .limit(300);
      return Promise.all([qGroups, qMsgs]).then(function (res) {
        return { groupsRes: res[0], msgsRes: res[1] };
      });
    }).then(function (out) {
      state.groupsBusy = false;
      state.groupsLoaded = true;
      if (out && out.groupsRes && !out.groupsRes.error) {
        var last = {};
        var unreadCounts = {};
        var msgRows = (out.msgsRes && out.msgsRes.data) || [];
        var groupEditMap = {};
        msgRows.forEach(function (m) {
          if (!m || !m.post_id) return;
          var payload = groupMsgPayload(m.text);
          var ed = payload !== null ? parseEditMessage(payload) : null;
          if (!ed) return;
          var map = groupEditMap[m.post_id] || (groupEditMap[m.post_id] = {});
          var prevEd = map[ed.targetId];
          if (!prevEd || (new Date(m.created_at).getTime() || 0) >= (new Date(prevEd.created_at).getTime() || 0)) {
            map[ed.targetId] = { text: ed.text, created_at: m.created_at };
          }
        });
        msgRows.forEach(function (m) {
          if (!m || !m.post_id) return;
          var prev = groupRowPreview(m);
          if (!prev) return;
          var editInfo = groupEditMap[m.post_id] && groupEditMap[m.post_id][m.id];
          if (editInfo) prev.text = applyEditToMessageText(prev.text, editInfo.text);
          if (!last[m.post_id]) last[m.post_id] = prev;
          if (m.author_id !== uid) {
            var info = groupSeenInfo(m.post_id);
            var created = new Date(m.created_at).getTime() || 0;
            if (info.known && created > info.ts) unreadCounts[m.post_id] = (unreadCounts[m.post_id] || 0) + 1;
          }
        });
        var list = [];
        (out.groupsRes.data || []).forEach(function (row) {
          var g = parseGroupPost(row);
          if (!g) return;
          g.last = last[g.id] || null;
          var info = groupSeenInfo(g.id);
          if (!info.known) {
            var baseTs = g.last ? new Date(g.last.created_at).getTime() : Date.now();
            markGroupSeen(g.id, isFinite(baseTs) && baseTs > 0 ? baseTs : Date.now());
            g.unread = 0;
          } else {
            g.unread = unreadCounts[g.id] || 0;
          }
          list.push(g);
        });
        list.sort(function (a, b) {
          var ta = new Date((a.last && a.last.created_at) || a.createdAt || 0).getTime() || 0;
          var tb = new Date((b.last && b.last.created_at) || b.createdAt || 0).getTime() || 0;
          return tb - ta;
        });
        state.groups = list;
      } else {
        state.groups = [];
      }
      if (state.view === 'chats') renderChatsList();
    }).catch(function () {
      state.groupsBusy = false;
      state.groupsLoaded = true;
      state.groups = [];
      if (state.view === 'chats') renderChatsList();
    });
    state.groupsPromise = p;
    return p;
  }

  function openGroupCreate() {
    if (!me) return;
    state.groupCreate = { name: '', selected: {}, people: [], loaded: false, busy: false };
    var gc = state.groupCreate;
    renderGroupCreateSheet();
    loadMutualProfiles().then(function (people) {
      if (state.groupCreate !== gc) return;
      gc.people = people || [];
      gc.loaded = true;
      renderGroupCreateSheet();
    }).catch(function () {
      if (state.groupCreate !== gc) return;
      gc.people = [];
      gc.loaded = true;
      renderGroupCreateSheet();
    });
  }

  function selectedGroupCount(gc) {
    var n = 0;
    Object.keys(gc.selected).forEach(function (k) { if (gc.selected[k]) n++; });
    return n;
  }

  function renderGroupCreateSheet() {
    var gc = state.groupCreate;
    if (!gc) return;
    var html = '<div class="group-create">' +
      '<input class="social-input" id="groupNameInput" type="text" maxlength="60" placeholder="Название группы" autocomplete="off" value="' + esc(gc.name) + '">' +
      '<p class="eyebrow" style="margin:4px 0 0">Участники</p>' +
      '<p class="hint" style="padding:0">Только взаимные подписки: кто подписан на вас и на кого подписаны вы.</p>';
    if (!gc.loaded) {
      html += '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>';
    } else if (!gc.people.length) {
      html += '<p class="hint" style="padding:0">Пока нет взаимных подписок — добавить в группу можно только тех, кто подписан на вас и на кого подписаны вы.</p>';
    } else {
      html += '<div class="group-pick-list">';
      for (var i = 0; i < gc.people.length; i++) {
        var p = gc.people[i];
        var sel = !!gc.selected[p.id];
        html += '<button type="button" class="group-pick-row' + (sel ? ' selected' : '') + '" data-act="toggle-group-pick" data-id="' + esc(p.id) + '" aria-pressed="' + (sel ? 'true' : 'false') + '">' +
          avatarHtml(p, 'sm') +
          '<span class="group-pick-text">' +
            '<span class="person-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="person-sub">@' + esc(p.nick) + '</span>' +
          '</span>' +
          '<span class="group-pick-check">' + (sel ? '✓' : '') + '</span>' +
        '</button>';
      }
      html += '</div>';
    }
    html += '<div class="group-create-foot">' +
      '<span class="hint" id="groupSelectedCount" style="padding:0">Выбрано: ' + selectedGroupCount(gc) + '</span>' +
      '<button type="button" class="btn gold small" data-act="create-group"' + (gc.busy ? ' disabled' : '') + '>' + (gc.busy ? 'Создаём…' : 'Создать группу') + '</button>' +
    '</div></div>';
    openSheet('Новая группа', html);
  }

  function toggleGroupPick(userId) {
    var gc = state.groupCreate;
    if (!gc || !userId) return;
    if (gc.selected[userId]) delete gc.selected[userId];
    else gc.selected[userId] = true;
    var rows = document.querySelectorAll('#socialSheetBody .group-pick-row');
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].getAttribute('data-id') !== userId) continue;
      var on = !!gc.selected[userId];
      rows[i].classList.toggle('selected', on);
      rows[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      var chk = rows[i].querySelector('.group-pick-check');
      if (chk) chk.textContent = on ? '✓' : '';
    }
    var cnt = $('groupSelectedCount');
    if (cnt) cnt.textContent = 'Выбрано: ' + selectedGroupCount(gc);
  }

  function createGroup() {
    var gc = state.groupCreate;
    if (!me || !gc || gc.busy) return;
    var name = String(val('groupNameInput') || gc.name || '').trim().slice(0, 60);
    if (!name) {
      toast('Введите название группы');
      return;
    }
    var allowed = {};
    (gc.people || []).forEach(function (p) { if (p && p.id) allowed[p.id] = true; });
    var memberIds = Object.keys(gc.selected).filter(function (uid) { return gc.selected[uid] && allowed[uid]; });
    if (memberIds.length < 2) {
      toast('Выберите хотя бы двух участников');
      return;
    }
    gc.name = name;
    gc.busy = true;
    renderGroupCreateSheet();
    sb.from('social_posts')
      .insert({ author_id: me.id, text: GROUP_PREFIX + JSON.stringify({ n: name }) })
      .select('id, author_id, text, created_at')
      .single()
      .then(function (res) {
        if (!res || res.error) throw (res && res.error) || new Error('group');
        var row = res.data;
        var rows = memberIds.map(function (uid) {
          return { post_id: row.id, author_id: me.id, text: GROUP_MEMBER_PREFIX + uid };
        });
        return sb.from('social_comments').insert(rows).then(function (mres) {
          if (mres && mres.error) {
            sb.from('social_posts').delete().eq('id', row.id).then(function () {}).catch(function () {});
            throw mres.error;
          }
          return row;
        });
      }).then(function (row) {
        if (state.groupCreate !== gc) return;
        var g = parseGroupPost(row) || { id: row.id, name: name, creatorId: me.id, createdAt: row.created_at || '', memberCount: null, last: null };
        g.memberCount = memberIds.length + 1;
        state.groupCreate = null;
        closeSheet();
        state.groups = [g].concat((state.groups || []).filter(function (x) { return x.id !== g.id; }));
        state.groupsLoaded = true;
        state.groupsBusy = false;
        openGroup(g.id, g);
        loadGroups();
      }).catch(function () {
        if (state.groupCreate === gc) {
          gc.busy = false;
          renderGroupCreateSheet();
        }
        toast('Не удалось создать группу');
      });
  }

  function openGroup(groupId, group, focus) {
    if (!me || !groupId) return;
    closeSheet();
    stopChatPolling();
    state.activeGroupId = groupId;
    state.activeGroup = group || findGroup(groupId) || { id: groupId, name: 'Группа', creatorId: '', createdAt: '', memberCount: null, last: null };
    state.groupMessages = [];
    state.groupReactions = {};
    state.groupMessagesSig = '';
    state.groupSending = false;
    groupUnreadDivider = null;
    chatUnreadDivider = null;
    groupPinned = null;
    chatPinned = null;
    resetChatSearchState();
    state.voiceRecording = false;
    state.voiceSending = false;
    pendingGroupFocus = focus && focus.messageId ? { groupId: groupId, messageId: focus.messageId, createdAt: focus.createdAt || '' } : null;
    groupFocusAnchor = focus && focus.createdAt ? { groupId: groupId, createdAt: focus.createdAt } : null;
    pendingChatFocus = null;
    chatFocusAnchor = null;
    state.chatReply = null;
    state.view = 'group';
    render();
    loadGroupInfo(groupId).then(function () {
      if (state.view !== 'group' || state.activeGroupId !== groupId) return;
      loadGroupMessages(true);
    });
    startChatPolling();
  }

  function loadGroupInfo(groupId) {
    return sb.from('social_posts')
      .select('id, author_id, text, created_at')
      .eq('id', groupId)
      .maybeSingle()
      .then(function (res) {
        if (state.view !== 'group' || state.activeGroupId !== groupId) return;
        if (res && !res.error && res.data) {
          var p = parseGroupPost(res.data);
          if (p) {
            var g = state.activeGroup || { memberCount: null, last: null };
            g.id = p.id;
            g.name = p.name;
            g.creatorId = p.creatorId;
            g.createdAt = p.createdAt;
            state.activeGroup = g;
            updateGroupHeaderUi();
          }
        }
      }).catch(function () {});
  }

  function parseGroupComments(rows, gid) {
    var g = state.activeGroup || {};
    var creatorId = g.creatorId || '';
    var markerRows = [];
    var messages = [];
    var ids = {};
    var reactionRows = [];
    var editRows = [];
    var pinRows = [];
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (!row || !row.text) continue;
      var t = String(row.text);
      if (t.indexOf(GROUP_MEMBER_PREFIX) === 0) {
        markerRows.push(row);
        continue;
      }
      if (t.indexOf(GROUP_LEAVE_PREFIX) === 0) {
        markerRows.push(row);
        continue;
      }
      if (t.indexOf(GROUP_MSG_PREFIX) !== 0) continue;
      var payload = t.slice(GROUP_MSG_PREFIX.length);
      var rx = parseReactionMessage(payload);
      if (rx) {
        reactionRows.push({ row: row, rx: rx });
        continue;
      }
      var ed = parseEditMessage(payload);
      if (ed) {
        editRows.push({ row: row, ed: ed });
        continue;
      }
      var pinMarker = parsePinMarker(payload);
      if (pinMarker) {
        pinRows.push({ row: row, pin: pinMarker });
        continue;
      }
      var p = row.social_profiles || {};
      var sender;
      if (row.author_id === me.id) {
        sender = { id: me.id, nick: me.nick || '', name: me.name || '', gender: me.gender || 'm', avatar_url: me.avatar_url || '' };
      } else {
        if (!p.nick && !p.name) {
          var known = findProfile(row.author_id);
          if (known) p = known;
        }
        sender = {
          id: row.author_id,
          nick: p.nick || '',
          name: p.name || '',
          gender: p.gender === 'f' ? 'f' : 'm',
          avatar_url: p.avatar_url || ''
        };
      }
      ids[row.id] = true;
      messages.push({
        id: row.id,
        senderId: row.author_id,
        text: payload,
        createdAt: row.created_at,
        sender: sender
      });
    }
    messages.sort(function (a, b) {
      return (new Date(a.createdAt).getTime() || 0) - (new Date(b.createdAt).getTime() || 0);
    });
    if (editRows.length) {
      var msgById = {};
      for (var mi = 0; mi < messages.length; mi++) msgById[messages[mi].id] = messages[mi];
      editRows.sort(function (a, b) {
        return (new Date(a.row.created_at).getTime() || 0) - (new Date(b.row.created_at).getTime() || 0);
      });
      for (var ei = 0; ei < editRows.length; ei++) {
        var targetMsg = msgById[editRows[ei].ed.targetId];
        if (targetMsg) targetMsg.text = applyEditToMessageText(targetMsg.text, editRows[ei].ed.text);
      }
    }
    var reactions = {};
    for (var k = 0; k < reactionRows.length; k++) {
      var rr = reactionRows[k];
      if (!ids[rr.rx.targetId]) continue;
      if (!reactions[rr.rx.targetId]) reactions[rr.rx.targetId] = [];
      var entry = { rowId: rr.row.id, userId: rr.row.author_id, emoji: rr.rx.emoji, createdAt: rr.row.created_at };
      var arr = reactions[rr.rx.targetId];
      var found = -1;
      for (var a = 0; a < arr.length; a++) {
        if (arr[a].userId === rr.row.author_id) { found = a; break; }
      }
      if (found === -1) arr.push(entry);
      else if ((new Date(rr.row.created_at).getTime() || 0) >= (new Date(arr[found].createdAt).getTime() || 0)) arr[found] = entry;
    }
    var memberIds = computeGroupMemberIds(markerRows, creatorId);
    return { messages: messages, reactions: reactions, memberIds: memberIds, memberCount: memberIds.length, pinned: latestPinMarker(pinRows) };
  }

  function loadGroupMessages(first) {
    if (!state.activeGroupId) return;
    var gid = state.activeGroupId;
    var near = isNearBottom();
    var focus = pendingGroupFocus && pendingGroupFocus.groupId === gid ? pendingGroupFocus : null;
    var anchorAt = '';
    if (focus && focus.createdAt) anchorAt = focus.createdAt;
    else if (groupFocusAnchor && groupFocusAnchor.groupId === gid && groupFocusAnchor.createdAt) anchorAt = groupFocusAnchor.createdAt;
    var req;
    if (anchorAt) {
      var selFields = 'id, post_id, author_id, text, created_at, social_profiles!social_comments_author_id_fkey(nick, name, gender, avatar_url)';
      var qBefore = sb.from('social_comments')
        .select(selFields)
        .eq('post_id', gid)
        .lte('created_at', anchorAt)
        .order('created_at', { ascending: false })
        .limit(80);
      var qAfter = sb.from('social_comments')
        .select(selFields)
        .eq('post_id', gid)
        .gt('created_at', anchorAt)
        .order('created_at', { ascending: true })
        .limit(400);
      req = Promise.all([qBefore, qAfter]).then(function (out) {
        var err = (out[0] && out[0].error) || (out[1] && out[1].error);
        if (err) return { error: err };
        var beforeRows = ((out[0] && out[0].data) || []).slice().reverse();
        var afterRows = (out[1] && out[1].data) || [];
        return { data: beforeRows.concat(afterRows) };
      });
    } else {
      req = sb.from('social_comments')
        .select('id, post_id, author_id, text, created_at, social_profiles!social_comments_author_id_fkey(nick, name, gender, avatar_url)')
        .eq('post_id', gid)
        .order('created_at', { ascending: false })
        .limit(500);
    }
    Promise.all([
      Promise.resolve(req).catch(function () { return null; }),
      loadGroupMembership(gid).catch(function () { return null; })
    ]).then(function (out) {
      var res = out[0];
      var membership = out[1];
      if (state.view !== 'group' || state.activeGroupId !== gid) return;
      if (!res || res.error) return;
      var g = state.activeGroup;
      if (membership && g && g.creatorId && g.creatorId !== me.id && membership.memberIds.indexOf(me.id) === -1) {
        exitRemovedFromGroup(gid);
        return;
      }
      if (membership && g && membership.memberCount > 0) {
        if (g.memberCount !== membership.memberCount) {
          g.memberCount = membership.memberCount;
          updateGroupHeaderUi();
        }
        updateGroupMemberCountLocal(gid, membership.memberCount);
      }
      var rows = (res.data || []).slice();
      if (!anchorAt) rows.reverse();
      var parsed = parseGroupComments(rows, gid);
      var latestPin = parsed.pinned;
      var nextPinned = latestPin ? {
        groupId: gid,
        messageId: latestPin.messageId,
        authorId: latestPin.authorId,
        author: latestPin.author,
        text: latestPin.text
      } : null;
      var pinnedChanged = JSON.stringify(nextPinned) !== JSON.stringify(groupPinned);
      groupPinned = nextPinned;
      if (first && !focus) {
        var dividerId = '';
        if (!groupFocusAnchor) {
          var seenInfo = groupSeenInfo(gid);
          if (seenInfo.known) {
            for (var di = 0; di < parsed.messages.length; di++) {
              var gm = parsed.messages[di];
              if (gm.senderId === me.id) continue;
              var gts = new Date(gm.createdAt).getTime() || 0;
              if (gts > seenInfo.ts) { dividerId = gm.id; break; }
            }
          }
        }
        groupUnreadDivider = dividerId ? { groupId: gid, messageId: dividerId } : null;
      }
      var sigParts = [];
      for (var s = 0; s < rows.length; s++) sigParts.push(rows[s].id + ':' + rows[s].text);
      var sig = sigParts.join('|');
      var changed = sig !== state.groupMessagesSig;
      if (changed) {
        state.groupMessagesSig = sig;
        state.groupMessages = parsed.messages;
        state.groupReactions = parsed.reactions;
        renderChatMessages();
        updatePinnedBar();
        if (focus) focusChatMessage(focus.messageId);
        else if (first && groupUnreadDivider && groupUnreadDivider.groupId === gid) scrollToChatDivider(groupUnreadDivider.messageId);
        else if (first || near) scrollChatToBottom();
      } else {
        if (pinnedChanged) updatePinnedBar();
        if (focus) focusChatMessage(focus.messageId);
      }
      if (focus) {
        pendingGroupFocus = null;
        if (focus.createdAt) groupFocusAnchor = { groupId: gid, createdAt: focus.createdAt };
      }
      var latestMsg = parsed.messages.length ? parsed.messages[parsed.messages.length - 1] : null;
      markGroupSeen(gid, latestMsg ? latestMsg.createdAt : new Date().toISOString());
      var hadGroupUnread = false;
      for (var gi = 0; gi < state.groups.length; gi++) {
        if (state.groups[gi].id === gid) {
          if (state.groups[gi].unread > 0) hadGroupUnread = true;
          state.groups[gi].unread = 0;
          break;
        }
      }
      if (hadGroupUnread) loadNotifications(false);
    }).catch(function () {});
  }

  function updateGroupHeaderUi() {
    var g = state.activeGroup;
    if (!g) return;
    var nameEl = $('groupName');
    if (nameEl) nameEl.textContent = g.name || 'Группа';
    var av = $('groupHeaderAvatar');
    if (av) av.textContent = groupInitial(g.name);
    var cnt = $('groupMemberCount');
    if (cnt) cnt.textContent = g.memberCount ? membersWord(g.memberCount) : '';
  }

  function renderGroup(root) {
    var g = state.activeGroup;
    if (!g || !state.activeGroupId) {
      state.view = 'chats';
      renderChats(root);
      return;
    }
    var draft = getChatDraft(true, state.activeGroupId);
    var hasPinned = !!currentPinned();
    root.innerHTML =
      '<div class="chat-top">' +
        '<div class="chat-head group-chat-head">' +
          '<button type="button" class="icon-btn plain" data-act="back-chats" aria-label="Назад">' + ICON.back + '</button>' +
          '<button type="button" class="chat-peer group-peer" data-act="open-group-members" data-id="' + esc(state.activeGroupId) + '" aria-label="Участники группы">' +
            '<span class="avatar avatar-sm group-avatar" id="groupHeaderAvatar">' + esc(groupInitial(g.name)) + '</span>' +
            '<span class="chat-peer-text">' +
              '<span class="chat-peer-name" id="groupName">' + esc(g.name || 'Группа') + '</span>' +
              '<span class="chat-peer-nick" id="groupMemberCount">' + (g.memberCount ? esc(membersWord(g.memberCount)) : '') + '</span>' +
            '</span>' +
          '</button>' +
          '<button type="button" class="icon-btn plain chat-search-btn' + (chatSearchOpen ? ' active' : '') + '" data-act="chat-search-toggle" aria-label="Поиск по сообщениям">' + ICON.search + '</button>' +
          '<button type="button" class="icon-btn plain chat-mute-btn" data-act="toggle-mute-group" data-id="' + esc(state.activeGroupId) + '" aria-label="' + (isGroupMuted(state.activeGroupId) ? 'Включить уведомления' : 'Отключить уведомления') + '">' + (isGroupMuted(state.activeGroupId) ? ICON.bellOff : ICON.bell) + '</button>' +
          '<button type="button" class="btn small group-leave-btn" data-act="leave-group">Выйти</button>' +
        '</div>' +
        chatSearchBarHtml() +
        '<div class="chat-pinned-bar" id="chatPinnedBar"' + (hasPinned ? '' : ' hidden') + '>' + pinnedBarHtml() + '</div>' +
      '</div>' +
      '<div class="chat-messages" id="chatMessages">' + chatMessagesHtml() + '</div>' +
      '<div class="chat-composer">' +
        chatReplyBarHtml() +
        '<div class="chat-draft-note" id="chatDraftNote"' + (draft ? '' : ' hidden') + '>Черновик</div>' +
        '<div class="chat-composer-row">' +
          '<input class="social-input chat-input" id="chatInput" type="text" placeholder="Сообщение…" maxlength="' + GROUP_TEXT_MAX + '" autocomplete="off" value="' + esc(draft) + '"' + (state.voiceRecording ? ' hidden' : '') + '>' +
          '<div class="chat-recording" id="chatRecording"' + (state.voiceRecording ? '' : ' hidden') + '>' +
            '<span class="chat-rec-dot"></span>' +
            '<span class="chat-rec-label">Голосовое сообщение…</span>' +
            '<span class="chat-rec-time" id="chatRecTime">0:00 / 1:00</span>' +
          '</div>' +
          '<button type="button" class="btn chat-photo" data-act="chat-photo" aria-label="Отправить фото"' + (state.voiceRecording ? ' hidden' : '') + '>' + ICON.image + '</button>' +
          '<button type="button" class="btn chat-mic' + (state.voiceRecording ? ' recording' : '') + '" id="chatMicBtn" data-act="voice-toggle" aria-label="' + (state.voiceRecording ? 'Остановить и отправить' : 'Записать голосовое') + '"' + (state.voiceSending ? ' disabled' : '') + '>' + (state.voiceRecording ? ICON.micStop : ICON.mic) + '</button>' +
          '<button type="button" class="btn gold chat-send" data-act="send-message" aria-label="Отправить"' + (state.voiceRecording ? ' hidden' : '') + '>' + ICON.send + '</button>' +
        '</div>' +
      '</div>';
    scrollChatToBottom();
  }

  function groupMessagesHtml() {
    if (!state.groupMessages.length) {
      return '<div class="social-empty"><p class="hint">Сообщений пока нет. Напишите первым!</p></div>';
    }
    var html = '';
    for (var i = 0; i < state.groupMessages.length; i++) {
      var m = state.groupMessages[i];
      if (groupUnreadDivider && groupUnreadDivider.groupId === state.activeGroupId && groupUnreadDivider.messageId === m.id) {
        html += '<div class="chat-new-divider" data-divider-msg="' + esc(m.id) + '"><span>Новые сообщения</span></div>';
      }
      var mine = m.senderId === me.id;
      var parsed = parseChatText(m.text);
      var bodyText = parsed.text;
      var quoteHtml = messageReplyQuoteHtml(parsed.reply);
      var voice = parseVoiceMessage(bodyText);
      var photo = voice ? null : parsePhotoMessage(bodyText);
      var forward = (voice || photo) ? null : parseForwardMessage(bodyText);
      var content;
      var bubbleExtra = '';
      if (voice) {
        content = quoteHtml + '<div class="voice-msg">' +
            voicePlayButton(m.id, voice) +
            '<span class="voice-duration">' + esc(formatVoiceDuration(voice.duration)) + '</span>' +
          '</div>';
        bubbleExtra = ' voice-bubble';
      } else if (photo) {
        content = quoteHtml + chatPhotoHtml(photo.urls);
        bubbleExtra = ' photo-bubble';
      } else if (forward) {
        content = quoteHtml + forwardMessageHtml(forward);
        bubbleExtra = ' forward-bubble';
      } else {
        content = quoteHtml + '<div class="bubble-text">' + esc(bodyText) + '</div>';
      }
      if (mine) {
        html += '<div class="bubble-row mine">' +
          '<div class="bubble-col mine">' +
            '<div class="bubble mine' + bubbleExtra + '" data-msg="' + esc(m.id) + '">' +
              content +
              bubbleTimeHtml(m.createdAt, parsed.edited) +
            '</div>' +
            reactionsHtml(m.id) +
          '</div>' +
        '</div>';
      } else {
        var sender = m.sender || { id: m.senderId, nick: '', name: 'Пользователь', gender: 'm', avatar_url: '' };
        html += '<div class="group-msg-row">' +
          '<span class="group-msg-avatar">' + avatarHtml(sender, 'sm') + '</span>' +
          '<div class="bubble-col">' +
            '<span class="group-msg-name">' + esc(sender.name || sender.nick || 'Пользователь') + '</span>' +
            '<div class="bubble' + bubbleExtra + '" data-msg="' + esc(m.id) + '">' +
              content +
              bubbleTimeHtml(m.createdAt, parsed.edited) +
            '</div>' +
            reactionsHtml(m.id) +
          '</div>' +
        '</div>';
      }
    }
    return html;
  }

  function sendGroupMessage() {
    var input = $('chatInput');
    var text = input ? String(input.value || '').trim() : '';
    if (!text || !state.activeGroupId || state.groupSending) return;
    state.groupSending = true;
    var gid = state.activeGroupId;
    var reply = activeChatReply();
    var payload = buildReplyMessageText(text, reply, GROUP_TEXT_MAX);
    var rowText = GROUP_MSG_PREFIX + payload;
    sb.from('social_comments')
      .insert({ post_id: gid, author_id: me.id, text: rowText })
      .select('id, post_id, author_id, text, created_at')
      .single()
      .then(function (res) {
        state.groupSending = false;
        if (res && res.error) {
          toast(writeErrorText(res.error, 'Не удалось отправить'));
          return;
        }
        trackGoal('community_message');
        if (state.view !== 'group' || state.activeGroupId !== gid) return;
        if (input) input.value = '';
        clearChatDraft(true, gid);
        if (reply) clearChatReply(reply);
        loadGroupMessages(false);
        scrollChatToBottom();
      }).catch(function () {
        state.groupSending = false;
        toast('Нет связи с сервером');
      });
  }

  function toggleGroupReaction(messageId, emoji) {
    if (!me || !messageId || !emoji || !state.activeGroupId || reactionBusy) return;
    var gid = state.activeGroupId;
    var existing = myReactionFor(messageId);
    closeSheet();
    if (existing && existing.emoji === emoji) {
      reactionBusy = true;
      sb.from('social_comments').delete().eq('id', existing.rowId).then(function (res) {
        reactionBusy = false;
        if (res.error) { toast('Не удалось убрать реакцию'); return; }
        var arr = state.groupReactions[messageId] || [];
        state.groupReactions[messageId] = arr.filter(function (r) { return r.rowId !== existing.rowId; });
        if (!state.groupReactions[messageId].length) delete state.groupReactions[messageId];
        renderChatMessages();
        loadGroupMessages(false);
      }).catch(function () {
        reactionBusy = false;
        toast('Нет связи с сервером');
      });
      return;
    }
    reactionBusy = true;
    var chain = Promise.resolve({ error: null });
    if (existing) chain = sb.from('social_comments').delete().eq('id', existing.rowId);
    chain.then(function (delRes) {
      if (delRes && delRes.error) throw delRes.error;
      var marker = GROUP_MSG_PREFIX + REACTION_PREFIX + messageId + '|' + emoji;
      return sb.from('social_comments')
        .insert({ post_id: gid, author_id: me.id, text: marker })
        .select('id, post_id, author_id, text, created_at')
        .single();
    }).then(function (res) {
      reactionBusy = false;
      if (res && res.error) {
        toast('Не удалось поставить реакцию');
        loadGroupMessages(false);
        return;
      }
      if (!res || !res.data) return;
      var arr = (state.groupReactions[messageId] || []).filter(function (r) { return r.userId !== me.id; });
      arr.push({ rowId: res.data.id, userId: me.id, emoji: emoji, createdAt: res.data.created_at });
      state.groupReactions[messageId] = arr;
      renderChatMessages();
      loadGroupMessages(false);
    }).catch(function () {
      reactionBusy = false;
      toast('Нет связи с сервером');
      loadGroupMessages(false);
    });
  }

  function updateGroupMemberCountLocal(gid, count) {
    if (!gid || !count || count < 1) return;
    for (var i = 0; i < state.groups.length; i++) {
      if (state.groups[i].id === gid) state.groups[i].memberCount = count;
    }
    if (state.activeGroup && state.activeGroup.id === gid && state.activeGroup.memberCount !== count) {
      state.activeGroup.memberCount = count;
      if (state.activeGroupId === gid) updateGroupHeaderUi();
    }
  }

  function exitRemovedFromGroup(gid) {
    stopChatPolling();
    closeSheet();
    if (state.activeGroupId === gid) {
      chatUnreadDivider = null;
      groupUnreadDivider = null;
      state.groups = (state.groups || []).filter(function (g) { return g.id !== gid; });
      state.activeGroupId = null;
      state.activeGroup = null;
      state.groupMessages = [];
      state.groupReactions = {};
      state.groupMessagesSig = '';
      state.chatReply = null;
      state.view = 'chats';
      state.chatsLoaded = false;
      state.groupsLoaded = false;
    }
    toast('Вас исключили из группы');
    render();
  }

  function loadGroupMemberProfiles(ids) {
    var profiles = {};
    var need = [];
    (ids || []).forEach(function (uid) {
      if (!uid) return;
      if (me && uid === me.id) {
        profiles[uid] = { id: me.id, nick: me.nick || '', name: me.name || '', gender: me.gender || 'm', avatar_url: me.avatar_url || '' };
        return;
      }
      var known = findProfile(uid);
      if (known && (known.nick || known.name)) {
        profiles[uid] = known;
        return;
      }
      need.push(uid);
    });
    if (!need.length) return Promise.resolve(profiles);
    return sb.from('social_profiles')
      .select('id, nick, name, gender, avatar_url')
      .in('id', need.slice(0, 200))
      .then(function (res) {
        if (res && !res.error) {
          (res.data || []).forEach(function (p) { if (p && p.id) profiles[p.id] = p; });
        }
        return profiles;
      }).catch(function () { return profiles; });
  }

  function openGroupMembers() {
    if (!me || !state.activeGroupId) return;
    var gid = state.activeGroupId;
    var seq = ++groupMembersSeq;
    var gm = { groupId: gid, loading: true, error: false, loaded: false, memberIds: [], members: [] };
    groupMembersSheet = gm;
    groupAddSheet = null;
    renderGroupMembersSheet();
    loadGroupInfo(gid).then(function () {
      if (seq !== groupMembersSeq || groupMembersSheet !== gm) return;
      return loadGroupMembership(gid);
    }).then(function (membership) {
      if (!membership || seq !== groupMembersSeq || groupMembersSheet !== gm) return;
      gm.memberIds = membership.memberIds.slice();
      return loadGroupMemberProfiles(gm.memberIds).then(function (profiles) {
        if (seq !== groupMembersSeq || groupMembersSheet !== gm) return;
        var g = (state.activeGroup && state.activeGroup.id === gid) ? state.activeGroup : findGroup(gid);
        var ownerId = (g && g.creatorId) || '';
        var rows = [];
        for (var i = 0; i < gm.memberIds.length; i++) {
          var uid = gm.memberIds[i];
          var p = profiles[uid] || findProfile(uid) || { id: uid, nick: '', name: 'Пользователь', gender: 'm', avatar_url: '' };
          rows.push({ id: uid, profile: p });
        }
        rows.sort(function (a, b) {
          if (a.id === ownerId) return -1;
          if (b.id === ownerId) return 1;
          var na = String(a.profile.name || a.profile.nick || '').toLowerCase();
          var nb = String(b.profile.name || b.profile.nick || '').toLowerCase();
          return na < nb ? -1 : (na > nb ? 1 : 0);
        });
        gm.members = rows;
        gm.memberIds = rows.map(function (r) { return r.id; });
        gm.loading = false;
        gm.loaded = true;
        updateGroupMemberCountLocal(gid, rows.length);
        renderGroupMembersSheet();
      });
    }).catch(function () {
      if (seq !== groupMembersSeq || groupMembersSheet !== gm) return;
      gm.loading = false;
      gm.error = true;
      gm.loaded = true;
      renderGroupMembersSheet();
    });
  }

  function renderGroupMembersSheet() {
    var gm = groupMembersSheet;
    if (!gm) return;
    var g = (state.activeGroup && state.activeGroup.id === gm.groupId) ? state.activeGroup : findGroup(gm.groupId);
    var isCreator = !!(me && g && g.creatorId && g.creatorId === me.id);
    var html = '<div class="group-members">';
    if (gm.loading) {
      html += '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>';
    } else if (gm.error) {
      html += '<p class="hint" style="padding:0">Не удалось загрузить участников.</p>';
    } else {
      html += '<p class="hint" style="padding:0">' + esc((g && g.name) || 'Группа') + ' · ' + esc(membersWord(gm.members.length)) + '</p>';
      html += '<div class="group-pick-list group-member-list">';
      for (var i = 0; i < gm.members.length; i++) {
        var row = gm.members[i];
        var p = row.profile || { id: row.id, nick: '', name: 'Пользователь', gender: 'm', avatar_url: '' };
        var owner = !!(g && row.id === g.creatorId);
        html += '<div class="group-member-row">' +
          avatarHtml(p, 'sm') +
          '<span class="group-pick-text">' +
            '<span class="person-name">' + esc(p.name || p.nick || 'Пользователь') + '</span>' +
            '<span class="person-sub">@' + esc(p.nick || '') + '</span>' +
          '</span>' +
          (owner
            ? '<span class="group-member-role">Создатель</span>'
            : (isCreator
              ? '<button type="button" class="btn small group-member-remove" data-act="ask-remove-group-member" data-id="' + esc(row.id) + '">Исключить</button>'
              : '')) +
        '</div>';
      }
      html += '</div>';
      if (isCreator) {
        html += '<div class="card-actions"><button type="button" class="btn gold small" data-act="open-group-add">Добавить участников</button></div>';
      }
    }
    html += '</div>';
    openSheet('Участники', html);
  }

  function openGroupAddMembers() {
    if (!me || !state.activeGroupId) return;
    var g = state.activeGroup || {};
    if (g.creatorId !== me.id) return;
    var gid = state.activeGroupId;
    var ga = { groupId: gid, loading: true, error: false, people: [], selected: {}, busy: false, memberIds: [] };
    groupAddSheet = ga;
    renderGroupAddSheet();
    var membersPromise;
    if (groupMembersSheet && groupMembersSheet.groupId === gid && groupMembersSheet.loaded) {
      membersPromise = Promise.resolve(groupMembersSheet.memberIds || []);
    } else {
      membersPromise = loadGroupMembership(gid).then(function (m) { return m.memberIds; }).catch(function () { return []; });
    }
    Promise.all([membersPromise, loadMutualProfiles()]).then(function (out) {
      if (groupAddSheet !== ga) return;
      var present = {};
      (out[0] || []).forEach(function (uid) { if (uid) present[uid] = true; });
      ga.memberIds = out[0] || [];
      ga.people = (out[1] || []).filter(function (p) { return p && p.id && !present[p.id]; });
      ga.loading = false;
      renderGroupAddSheet();
    }).catch(function () {
      if (groupAddSheet !== ga) return;
      ga.loading = false;
      ga.error = true;
      renderGroupAddSheet();
    });
  }

  function selectedGroupAddCount() {
    var ga = groupAddSheet;
    if (!ga) return 0;
    var n = 0;
    Object.keys(ga.selected).forEach(function (k) { if (ga.selected[k]) n++; });
    return n;
  }

  function renderGroupAddSheet() {
    var ga = groupAddSheet;
    if (!ga) return;
    var count = selectedGroupAddCount();
    var html = '<div class="group-create">' +
      '<p class="hint" style="padding:0">Только взаимные подписки: кто подписан на вас и на кого подписаны вы.</p>';
    if (ga.loading) {
      html += '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>';
    } else if (ga.error) {
      html += '<p class="hint" style="padding:0">Не удалось загрузить список пользователей.</p>';
    } else if (!ga.people.length) {
      html += '<p class="hint" style="padding:0">Некого добавить: все ваши взаимные подписки уже в группе.</p>';
    } else {
      html += '<div class="group-pick-list">';
      for (var i = 0; i < ga.people.length; i++) {
        var p = ga.people[i];
        var sel = !!ga.selected[p.id];
        html += '<button type="button" class="group-pick-row' + (sel ? ' selected' : '') + '" data-act="toggle-group-add-pick" data-id="' + esc(p.id) + '" aria-pressed="' + (sel ? 'true' : 'false') + '">' +
          avatarHtml(p, 'sm') +
          '<span class="group-pick-text">' +
            '<span class="person-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="person-sub">@' + esc(p.nick) + '</span>' +
          '</span>' +
          '<span class="group-pick-check">' + (sel ? '✓' : '') + '</span>' +
        '</button>';
      }
      html += '</div>';
    }
    html += '<div class="group-create-foot">' +
      '<span class="hint" id="groupAddCount" style="padding:0">Выбрано: ' + count + '</span>' +
      '<button type="button" class="btn gold small" id="groupAddBtn" data-act="confirm-group-add"' + (ga.busy || !count ? ' disabled' : '') + '>' + (ga.busy ? 'Добавляем…' : 'Добавить') + '</button>' +
    '</div></div>';
    openSheet('Добавить участников', html);
  }

  function toggleGroupAddPick(userId) {
    var ga = groupAddSheet;
    if (!ga || !userId || ga.busy) return;
    var allowed = false;
    for (var i = 0; i < ga.people.length; i++) {
      if (ga.people[i] && ga.people[i].id === userId) { allowed = true; break; }
    }
    if (!allowed) return;
    if (ga.selected[userId]) delete ga.selected[userId];
    else ga.selected[userId] = true;
    var rows = document.querySelectorAll('#socialSheetBody .group-pick-row');
    for (var j = 0; j < rows.length; j++) {
      if (rows[j].getAttribute('data-id') !== userId) continue;
      var on = !!ga.selected[userId];
      rows[j].classList.toggle('selected', on);
      rows[j].setAttribute('aria-pressed', on ? 'true' : 'false');
      var chk = rows[j].querySelector('.group-pick-check');
      if (chk) chk.textContent = on ? '✓' : '';
    }
    var cnt = $('groupAddCount');
    if (cnt) cnt.textContent = 'Выбрано: ' + selectedGroupAddCount();
    var btn = $('groupAddBtn');
    if (btn) btn.disabled = !selectedGroupAddCount();
  }

  function addSelectedGroupMembers() {
    var ga = groupAddSheet;
    if (!me || !ga || ga.busy) return;
    var gid = ga.groupId;
    var g = (state.activeGroup && state.activeGroup.id === gid) ? state.activeGroup : findGroup(gid);
    if (!g || g.creatorId !== me.id) return;
    var allowed = {};
    (ga.people || []).forEach(function (p) { if (p && p.id) allowed[p.id] = true; });
    var ids = Object.keys(ga.selected).filter(function (uid) { return ga.selected[uid] && allowed[uid]; });
    if (!ids.length) { toast('Выберите, кого добавить'); return; }
    ga.busy = true;
    renderGroupAddSheet();
    var rows = ids.map(function (uid) {
      return { post_id: gid, author_id: me.id, text: GROUP_MEMBER_PREFIX + uid };
    });
    sb.from('social_comments').insert(rows).then(function (res) {
      if (res && res.error) throw res.error;
      ga.busy = false;
      if (g.memberCount) updateGroupMemberCountLocal(gid, g.memberCount + ids.length);
      toast('Участники добавлены');
      if (state.view === 'group' && state.activeGroupId === gid) {
        openGroupMembers();
        loadGroupMessages(false);
      } else {
        groupAddSheet = null;
        closeSheet();
      }
      loadGroups();
    }).catch(function () {
      ga.busy = false;
      if (groupAddSheet === ga) renderGroupAddSheet();
      toast('Не удалось добавить участников');
    });
  }

  function findGroupMemberRow(userId) {
    var gm = groupMembersSheet;
    if (!gm || !gm.members) return null;
    for (var i = 0; i < gm.members.length; i++) {
      if (gm.members[i].id === userId) return gm.members[i];
    }
    return null;
  }

  function openRemoveGroupMemberSheet(userId) {
    if (!me || !state.activeGroupId || !userId || groupMemberBusy) return;
    var g = state.activeGroup || {};
    if (g.creatorId !== me.id) return;
    var row = findGroupMemberRow(userId);
    var p = (row && row.profile) || findProfile(userId) || { id: userId, nick: '', name: '' };
    var name = p.name || p.nick || 'пользователя';
    var html = '<div class="form-stack">' +
      '<p class="hint" style="padding:0">Исключить ' + esc(name) + ' из группы «' + esc(g.name || 'Группа') + '»? Исключённый перестанет видеть новые сообщения группы.</p>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="confirm-remove-group-member" data-id="' + esc(userId) + '">Исключить</button>' +
        '<button type="button" class="btn small" data-act="cancel-remove-group-member">Отмена</button>' +
      '</div>' +
    '</div>';
    openSheet('Исключить участника', html);
  }

  function removeGroupMember(userId) {
    if (!me || !state.activeGroupId || !userId || groupMemberBusy) return;
    var gid = state.activeGroupId;
    var g = state.activeGroup || {};
    if (g.creatorId !== me.id) return;
    groupMemberBusy = true;
    sb.from('social_comments')
      .delete()
      .eq('post_id', gid)
      .eq('text', GROUP_MEMBER_PREFIX + userId)
      .then(function (res) {
        groupMemberBusy = false;
        if (res && res.error) {
          toast('Не удалось исключить участника');
          openRemoveGroupMemberSheet(userId);
          return;
        }
        if (g.memberCount) updateGroupMemberCountLocal(gid, Math.max(1, g.memberCount - 1));
        toast('Участник исключён');
        if (state.view === 'group' && state.activeGroupId === gid) {
          openGroupMembers();
          loadGroupMessages(false);
        } else {
          closeSheet();
        }
        loadGroups();
      }).catch(function () {
        groupMemberBusy = false;
        toast('Нет связи с сервером');
        if (state.activeGroupId === gid && groupMembersSheet) renderGroupMembersSheet();
      });
  }

  function openLeaveGroupSheet() {
    var g = state.activeGroup;
    if (!g) return;
    var html = '<div class="form-stack">' +
      '<p class="hint" style="padding:0">Вы больше не будете видеть сообщения группы «' + esc(g.name || 'Группа') + '».</p>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="confirm-leave-group">Выйти из группы</button>' +
        '<button type="button" class="btn small" data-act="cancel-leave-group">Отмена</button>' +
      '</div>' +
    '</div>';
    openSheet('Выйти из группы', html);
  }

  function leaveGroup() {
    if (!me || !state.activeGroupId || groupLeaveBusy) return;
    groupLeaveBusy = true;
    var gid = state.activeGroupId;
    sb.from('social_comments')
      .insert({ post_id: gid, author_id: me.id, text: GROUP_LEAVE_PREFIX })
      .then(function (res) {
        groupLeaveBusy = false;
        if (res && res.error) {
          toast('Не удалось выйти из группы');
          return;
        }
        closeSheet();
        stopChatPolling();
        toast('Вы вышли из группы');
        chatUnreadDivider = null;
        groupUnreadDivider = null;
        state.groups = (state.groups || []).filter(function (g) { return g.id !== gid; });
        state.activeGroupId = null;
        state.activeGroup = null;
        state.groupMessages = [];
        state.groupReactions = {};
        state.groupMessagesSig = '';
        state.chatReply = null;
        state.view = 'chats';
        state.chatsLoaded = false;
        state.groupsLoaded = false;
        render();
      }).catch(function () {
        groupLeaveBusy = false;
        toast('Нет связи с сервером');
      });
  }

  // MARK: - Actions

  function compressImage(file, maxSize, quality) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          var scale = Math.min(1, maxSize / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * scale));
          var ch = Math.max(1, Math.round(h * scale));
          var canvas = document.createElement('canvas');
          canvas.width = cw;
          canvas.height = ch;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, cw, ch);
          URL.revokeObjectURL(url);
          canvas.toBlob(function (blob) {
            if (blob) resolve(blob);
            else reject(new Error('blob'));
          }, 'image/jpeg', quality || 0.85);
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('image'));
      };
      img.src = url;
    });
  }

  function uploadImage(blob, folder) {
    var name = me.id + '/' + folder + '-' + newId().replace(/-/g, '') + '.jpg';
    return sb.storage.from('social').upload(name, blob, {
      contentType: 'image/jpeg',
      cacheControl: '31536000',
      upsert: false
    }).then(function (res) {
      if (res.error) throw res.error;
      var pub = sb.storage.from('social').getPublicUrl(name);
      return pub.data.publicUrl;
    });
  }

  function uploadVideo(blob) {
    var type = blob.type || 'video/mp4';
    var ext = 'mp4';
    if (/webm/i.test(type)) ext = 'webm';
    else if (/quicktime/i.test(type)) ext = 'mov';
    else if (/3gpp/i.test(type)) ext = '3gp';
    var name = me.id + '/video-' + newId().replace(/-/g, '') + '.' + ext;
    return sb.storage.from('social').upload(name, blob, {
      contentType: type,
      cacheControl: '31536000',
      upsert: false
    }).then(function (res) {
      if (res.error) throw res.error;
      var pub = sb.storage.from('social').getPublicUrl(name);
      return pub.data.publicUrl;
    });
  }

  function showSocialProgress(text, sub) {
    var el = $('socialProgress');
    if (!el) return;
    var t = $('socialProgressText');
    var s = $('socialProgressSub');
    if (t) t.textContent = text || '';
    if (s) s.textContent = sub || '';
    el.hidden = false;
  }

  function updateSocialProgress(text, sub) {
    var t = $('socialProgressText');
    var s = $('socialProgressSub');
    if (text != null && t) t.textContent = text;
    if (sub != null && s) s.textContent = sub;
  }

  function hideSocialProgress() {
    var el = $('socialProgress');
    if (el) el.hidden = true;
  }

  function loadVideoMeta(url) {
    return new Promise(function (resolve, reject) {
      var v = document.createElement('video');
      v.preload = 'metadata';
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.onloadedmetadata = function () {
        var d = v.duration;
        var out = {
          duration: isFinite(d) && d > 0 ? d : 0,
          width: v.videoWidth || 720,
          height: v.videoHeight || 1280
        };
        v.onloadedmetadata = null;
        resolve(out);
      };
      v.onerror = function () { reject(new Error('metadata')); };
      v.src = url;
    });
  }

  function supportsWebCodecsVideo() {
    return typeof VideoEncoder !== 'undefined'
      && typeof AudioEncoder !== 'undefined'
      && typeof VideoFrame !== 'undefined'
      && typeof AudioData !== 'undefined'
      && typeof window.Mp4Muxer !== 'undefined'
      && !!window.Mp4Muxer.Muxer
      && !!window.Mp4Muxer.ArrayBufferTarget;
  }

  function audioDescriptionBytes(description) {
    if (!description) return null;
    var bytes;
    try {
      bytes = description instanceof Uint8Array ? description : new Uint8Array(description);
    } catch (e) {
      return null;
    }
    if (bytes.length === 2) return bytes;
    for (var i = 0; i < bytes.length - 5; i++) {
      if (bytes[i] === 0x05 && bytes[i + 1] === 0x80 && bytes[i + 2] === 0x80 && bytes[i + 3] === 0x80) {
        var len = bytes[i + 4];
        if (len > 0 && i + 5 + len <= bytes.length) {
          return bytes.slice(i + 5, i + 5 + len);
        }
      }
    }
    return null;
  }

  function encodeUserVideo(sourceUrl, meta, audioBuffer, onRatio) {
    return new Promise(function (resolve, reject) {
      var video = document.createElement('video');
      video.src = sourceUrl;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.preload = 'auto';
      video.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;';
      document.body.appendChild(video);
      var finished = false;
      function cleanup() {
        try { video.pause(); } catch (e) {}
        if (video.parentNode) video.parentNode.removeChild(video);
      }
      var scale = Math.min(1, 1280 / Math.max(meta.width || 720, meta.height || 1280));
      var cw = Math.max(2, Math.floor((meta.width || 720) * scale / 2) * 2);
      var ch = Math.max(2, Math.floor((meta.height || 1280) * scale / 2) * 2);
      var fps = 30;
      var duration = meta.duration > 0 ? Math.min(meta.duration, VIDEO_MAX_SECONDS) : VIDEO_MAX_SECONDS;
      var canvas = document.createElement('canvas');
      canvas.width = cw;
      canvas.height = ch;
      var ctx = canvas.getContext('2d');
      var sampleRate = audioBuffer.sampleRate;
      var target = new window.Mp4Muxer.ArrayBufferTarget();
      var muxer = new window.Mp4Muxer.Muxer({
        target: target,
        video: { codec: 'avc', width: cw, height: ch },
        audio: { codec: 'aac', numberOfChannels: 1, sampleRate: sampleRate },
        fastStart: 'in-memory'
      });
      var failure = null;
      var videoEncoder = new VideoEncoder({
        output: function (chunk, m) {
          try { muxer.addVideoChunk(chunk, m); } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      var audioEncoder = new AudioEncoder({
        output: function (chunk, m) {
          try {
            var outMeta;
            if (m && m.decoderConfig) {
              outMeta = {};
              for (var mk in m) outMeta[mk] = m[mk];
              var asc = audioDescriptionBytes(m.decoderConfig.description);
              if (asc) {
                var cfg = {};
                for (var ck in m.decoderConfig) cfg[ck] = m.decoderConfig[ck];
                cfg.description = asc;
                outMeta.decoderConfig = cfg;
              } else {
                delete outMeta.decoderConfig;
              }
            }
            muxer.addAudioChunk(chunk, outMeta);
          } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      try {
        videoEncoder.configure({
          codec: 'avc1.640028',
          width: cw,
          height: ch,
          bitrate: 2500000,
          framerate: fps,
          latencyMode: 'quality',
          avc: { format: 'avc' }
        });
        audioEncoder.configure({
          codec: 'mp4a.40.2',
          sampleRate: sampleRate,
          numberOfChannels: 1,
          bitrate: 96000
        });
      } catch (e) {
        cleanup();
        reject(e);
        return;
      }
      function fail(e) {
        if (finished) return;
        finished = true;
        try { videoEncoder.close(); } catch (e2) {}
        try { audioEncoder.close(); } catch (e2) {}
        cleanup();
        reject(e || new Error('encode'));
      }
      (async function () {
        try {
          var channels = audioBuffer.numberOfChannels || 1;
          var ch0 = audioBuffer.getChannelData(0);
          var ch1 = channels > 1 ? audioBuffer.getChannelData(1) : null;
          var pcm = ch0;
          if (ch1) {
            var mixed = new Float32Array(ch0.length);
            for (var mi = 0; mi < ch0.length; mi++) mixed[mi] = (ch0[mi] + ch1[mi]) * 0.5;
            pcm = mixed;
          }
          var totalSamples = Math.min(pcm.length, Math.round(duration * sampleRate));
          var chunkSize = 24000;
          for (var off = 0; off < totalSamples; off += chunkSize) {
            if (failure) throw failure;
            var size = Math.min(chunkSize, totalSamples - off);
            var data = new Float32Array(size);
            data.set(pcm.subarray(off, off + size));
            var audioData = new AudioData({
              format: 'f32-planar',
              sampleRate: sampleRate,
              numberOfFrames: size,
              numberOfChannels: 1,
              timestamp: Math.round(off * 1000000 / sampleRate),
              data: data
            });
            audioEncoder.encode(audioData);
            audioData.close();
          }
          await new Promise(function (res, rej) {
            if (video.readyState >= 2) { res(); return; }
            video.onloadeddata = res;
            video.onerror = function () { rej(new Error('video')); };
          });
          try { await video.play(); } catch (e) { throw new Error('play'); }
          var frameIndex = 0;
          var lastRatio = -1;
          var keyEvery = fps * 2;
          while (!video.ended && !failure && !finished) {
            var t = video.currentTime;
            if (t >= duration - 0.001) break;
            var targetIndex = Math.floor(t * fps);
            while (frameIndex <= targetIndex) {
              ctx.drawImage(video, 0, 0, cw, ch);
              var frame = new VideoFrame(canvas, {
                timestamp: Math.round(frameIndex * 1000000 / fps),
                duration: Math.round(1000000 / fps)
              });
              videoEncoder.encode(frame, { keyFrame: frameIndex === 0 || frameIndex % keyEvery === 0 });
              frame.close();
              frameIndex++;
              if (videoEncoder.encodeQueueSize > 8) {
                await new Promise(function (r) { setTimeout(r, 5); });
              }
            }
            if (onRatio && duration > 0) {
              var ratio = Math.min(1, t / duration);
              if (ratio - lastRatio > 0.02) {
                lastRatio = ratio;
                onRatio(ratio);
              }
            }
            await new Promise(function (r) { requestAnimationFrame(function () { r(); }); });
          }
          if (frameIndex === 0) {
            ctx.drawImage(video, 0, 0, cw, ch);
            var first = new VideoFrame(canvas, { timestamp: 0, duration: Math.round(1000000 / fps) });
            videoEncoder.encode(first, { keyFrame: true });
            first.close();
          }
          if (failure) throw failure;
          await videoEncoder.flush();
          await audioEncoder.flush();
          if (failure) throw failure;
          muxer.finalize();
          if (finished) return;
          finished = true;
          try { videoEncoder.close(); } catch (e2) {}
          try { audioEncoder.close(); } catch (e2) {}
          cleanup();
          resolve(new Blob([target.buffer], { type: 'video/mp4' }));
        } catch (e) {
          fail(e);
        }
      })();
    });
  }

  function recordCompressedVideo(sourceUrl, meta, onRatio) {
    return new Promise(function (resolve, reject) {
      if (typeof MediaRecorder === 'undefined') { reject(new Error('no-recorder')); return; }
      var AC = window.AudioContext || window.webkitAudioContext;
      var video = document.createElement('video');
      video.src = sourceUrl;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.preload = 'auto';
      video.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;';
      document.body.appendChild(video);
      var finished = false;
      var actx = null;
      var drawTimer = null;
      var watchTimer = null;
      function cleanup() {
        if (drawTimer) clearInterval(drawTimer);
        if (watchTimer) clearInterval(watchTimer);
        try { video.pause(); } catch (e) {}
        if (video.parentNode) video.parentNode.removeChild(video);
        if (actx) { try { actx.close(); } catch (e) {} }
      }
      function fail(e) {
        if (finished) return;
        finished = true;
        cleanup();
        reject(e || new Error('record'));
      }
      var scale = Math.min(1, 1280 / Math.max(meta.width || 720, meta.height || 1280));
      var cw = Math.max(2, Math.floor((meta.width || 720) * scale / 2) * 2);
      var ch = Math.max(2, Math.floor((meta.height || 1280) * scale / 2) * 2);
      var fps = 30;
      var canvas = document.createElement('canvas');
      canvas.width = cw;
      canvas.height = ch;
      var ctx = canvas.getContext('2d');
      var duration = meta.duration > 0 ? Math.min(meta.duration, VIDEO_MAX_SECONDS) : VIDEO_MAX_SECONDS;
      function start() {
        try {
          var stream = canvas.captureStream ? canvas.captureStream(fps) : null;
          if (!stream) { fail(new Error('no-capture')); return; }
          if (AC) {
            try {
              actx = new AC();
              var srcNode = actx.createMediaElementSource(video);
              var dest = actx.createMediaStreamDestination();
              srcNode.connect(dest);
              var at = dest.stream.getAudioTracks();
              for (var i = 0; i < at.length; i++) stream.addTrack(at[i]);
            } catch (e) {
              actx = null;
            }
          }
          var types = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
          var chosen = '';
          for (var t = 0; t < types.length; t++) {
            if (MediaRecorder.isTypeSupported(types[t])) { chosen = types[t]; break; }
          }
          var options = { videoBitsPerSecond: 2500000 };
          if (chosen) options.mimeType = chosen;
          var rec = new MediaRecorder(stream, options);
          var chunks = [];
          rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
          rec.onerror = function (e) { fail(e); };
          rec.onstop = function () {
            if (finished) return;
            finished = true;
            var type = (chunks[0] && chunks[0].type) || chosen || 'video/mp4';
            var blob = new Blob(chunks, { type: type.split(';')[0] });
            cleanup();
            if (!blob.size) { reject(new Error('empty')); return; }
            resolve(blob);
          };
          rec.start();
          drawTimer = setInterval(function () {
            try {
              if (video.readyState >= 2) ctx.drawImage(video, 0, 0, cw, ch);
            } catch (e) {}
          }, Math.round(1000 / fps));
          watchTimer = setInterval(function () {
            if (onRatio && duration > 0) onRatio(Math.min(1, video.currentTime / duration));
            if (video.ended || video.currentTime >= duration - 0.02) {
              stop();
            }
          }, 150);
          var stop = function () {
            try { rec.stop(); } catch (e) {}
          };
          video.onended = stop;
          video.muted = true;
          var p = video.play();
          if (p && p.then) {
            p.then(function () { try { video.muted = false; } catch (e) {} }).catch(function () {});
          }
          setTimeout(function () { if (!finished) stop(); }, (duration + 2) * 1000);
        } catch (e) {
          fail(e);
        }
      }
      video.onloadeddata = start;
      video.onerror = function () { fail(new Error('video')); };
      if (video.readyState >= 2) start();
    });
  }

  function compressVideo(file, sourceUrl, meta, onRatio) {
    var fallback = function () {
      if (file.size <= VIDEO_MAX_BYTES) return Promise.resolve(file);
      return Promise.reject(new Error('too-big'));
    };
    var tryRecord = function () {
      return recordCompressedVideo(sourceUrl, meta, onRatio).catch(function () {
        return fallback();
      });
    };
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!supportsWebCodecsVideo() || !AC) return tryRecord();
    return fetch(file).then(function (resp) {
      return resp.arrayBuffer();
    }).then(function (bytes) {
      var actx = new AC();
      return new Promise(function (resolve, reject) {
        try {
          var dec = actx.decodeAudioData(bytes.slice(0), resolve, reject);
          if (dec && dec.catch) dec.catch(function () {});
        } catch (err) {
          reject(err);
        }
      }).then(function (audioBuffer) {
        try { actx.close(); } catch (err) {}
        return encodeUserVideo(sourceUrl, meta, audioBuffer, onRatio);
      }).catch(function () {
        try { actx.close(); } catch (err) {}
        return tryRecord();
      });
    }).catch(function () {
      return tryRecord();
    });
  }

  function onVideoPicked(file) {
    if (!file) return;
    if (!/^video\//i.test(file.type || '') && !/\.(mp4|mov|m4v|webm|mkv|3gp)$/i.test(file.name || '')) {
      toast('Выберите видеофайл');
      return;
    }
    if (file.size > VIDEO_SOURCE_MAX_BYTES) {
      toast('Видео слишком большое (до 300 МБ)');
      return;
    }
    var sourceUrl = URL.createObjectURL(file);
    showSocialProgress('Проверяем видео…', '');
    loadVideoMeta(sourceUrl).then(function (meta) {
      if (meta.duration > VIDEO_MAX_SECONDS + 0.6) {
        URL.revokeObjectURL(sourceUrl);
        hideSocialProgress();
        toast('Видео должно быть не длиннее 60 секунд');
        return null;
      }
      showSocialProgress('Сжимаем видео…', '0%');
      return compressVideo(file, sourceUrl, meta, function (ratio) {
        updateSocialProgress(null, Math.round(ratio * 100) + '%');
      }).then(function (blob) {
        URL.revokeObjectURL(sourceUrl);
        if (!blob) return null;
        if (blob.size > VIDEO_MAX_BYTES) {
          hideSocialProgress();
          toast('Видео больше 30 МБ — выберите покороче');
          return null;
        }
        hideSocialProgress();
        if (state.composeVideo && state.composeVideo.url) URL.revokeObjectURL(state.composeVideo.url);
        if (state.composeImages && state.composeImages.length) {
          state.composeImages.forEach(function (img) {
            if (img && img.url) URL.revokeObjectURL(img.url);
          });
        }
        state.composeImages = [];
        var seconds = meta.duration > 0 ? Math.min(meta.duration, VIDEO_MAX_SECONDS) : VIDEO_MAX_SECONDS;
        state.composeVideo = {
          blob: blob,
          url: URL.createObjectURL(blob),
          duration: seconds
        };
        toast('Видео готово: ' + Math.max(1, Math.round(seconds)) + ' с');
        render();
        return null;
      });
    }).catch(function () {
      URL.revokeObjectURL(sourceUrl);
      hideSocialProgress();
      toast('Не удалось обработать видео');
    });
  }

  function onFilePicked(file, files) {
    var target = state.pickTarget;
    state.pickTarget = null;
    if (!target) {
      target = /^video\//i.test(file.type || '') ? 'compose-video' : 'compose';
    }
    if (target === 'compose-video') {
      onVideoPicked(file);
      return;
    }
    if (target === 'chat-photo') {
      sendChatPhotos(files && files.length ? files : [file]);
      return;
    }
    if (target === 'avatar') {
      compressImage(file, 480, 0.85).then(function (blob) {
        return uploadImage(blob, 'avatars');
      }).then(function (url) {
        return sb.from('social_profiles').update({ avatar_url: url }).eq('id', me.id).select().single();
      }).then(function (res) {
        if (res && res.data) {
          me = res.data;
          syncAccountProfile();
          toast('Фото профиля обновлено');
          render();
        } else {
          toast('Не удалось обновить фото');
        }
      }).catch(function () {
        toast('Не удалось загрузить фото');
      });
    } else if (target === 'compose') {
      if (state.composeImages.length >= MAX_PHOTOS) {
        toast('Можно прикрепить не больше ' + MAX_PHOTOS + ' фото');
        return;
      }
      compressImage(file, 1600, 0.85).then(function (blob) {
        if (state.composeImages.length >= MAX_PHOTOS) {
          toast('Можно прикрепить не больше ' + MAX_PHOTOS + ' фото');
          return;
        }
        state.composeImages.push({ blob: blob, url: URL.createObjectURL(blob) });
        render();
      }).catch(function () {
        toast('Не удалось прочитать фото');
      });
    } else if (target === 'story') {
      compressImage(file, 1600, 0.85).then(function (blob) {
        if (!state.storyCreate) state.storyCreate = { image: null, busy: false, closeOnly: false };
        if (state.storyCreate.image && state.storyCreate.image.url) URL.revokeObjectURL(state.storyCreate.image.url);
        state.storyCreate.image = { blob: blob, url: URL.createObjectURL(blob) };
        renderStoryCreateSheet();
      }).catch(function () {
        toast('Не удалось прочитать фото');
      });
    } else if (target === 'highlight-cover') {
      var coverCtx = state.highlightEditor || state.highlightPickStory;
      if (!coverCtx) return;
      compressImage(file, 1200, 0.85).then(function (blob) {
        if (state.highlightEditor !== coverCtx && state.highlightPickStory !== coverCtx) return;
        revokeHighlightPic(coverCtx.cover);
        coverCtx.cover = { blob: blob, url: URL.createObjectURL(blob) };
        if (state.highlightEditor) renderHighlightEditorSheet();
        else if (state.highlightPickStory) renderStoryToHighlightSheet();
      }).catch(function () {
        toast('Не удалось прочитать фото');
      });
    } else if (target === 'highlight-story') {
      if (!state.highlightEditor) return;
      var imageCtx = state.highlightEditor;
      compressImage(file, 1600, 0.85).then(function (blob) {
        if (state.highlightEditor !== imageCtx) return;
        revokeHighlightPic(imageCtx.image);
        imageCtx.image = { blob: blob, url: URL.createObjectURL(blob) };
        renderHighlightEditorSheet();
      }).catch(function () {
        toast('Не удалось прочитать фото');
      });
    }
  }

  function publishPost() {
    if (state.composeBusy) return;
    var text = String(state.composeText || '').trim();
    var poll = null;
    if (state.composePoll) {
      var pq = String(state.composePoll.q || '').trim();
      var optsRaw = state.composePoll.options || [];
      if (!pq) {
        toast('Введите вопрос опроса');
        return;
      }
      if (optsRaw.length < 2 || optsRaw.length > 4) {
        toast('В опросе должно быть от 2 до 4 вариантов');
        return;
      }
      var opts = [];
      for (var pi = 0; pi < optsRaw.length; pi++) {
        var opt = String(optsRaw[pi] || '').trim();
        if (!opt) {
          toast('Заполните все варианты опроса');
          return;
        }
        opts.push(opt.slice(0, 100));
      }
      poll = { q: pq.slice(0, 200), o: opts };
    }
    if (!text && !state.composeImages.length && !state.composeVideo && !poll) {
      toast('Напишите что-нибудь или добавьте фото или видео');
      return;
    }
    var pollSuffix = poll ? POLL_MARK + JSON.stringify(poll) : '';
    state.composeBusy = true;
    render();
    var videoUrl = null;
    var photoUrls = [];
    var chain = Promise.resolve();
    state.composeImages.forEach(function (img) {
      chain = chain.then(function () {
        return uploadImage(img.blob, 'posts').then(function (url) { photoUrls.push(url); });
      });
    });
    if (state.composeVideo) {
      chain = chain.then(function () {
        return uploadVideo(state.composeVideo.blob).then(function (url) { videoUrl = url; });
      });
    }
    chain.then(function () {
      var photoSuffix = photoUrls.length > 1 ? PHOTO_MARK + JSON.stringify(photoUrls) : '';
      var suffix = photoSuffix + pollSuffix;
      var maxText = Math.max(0, 4000 - suffix.length);
      var textToStore = text.slice(0, maxText) + suffix;
      return sb.from('social_posts').insert({
        author_id: me.id,
        text: textToStore,
        image_url: photoUrls[0] || videoUrl || null
      }).select('id').single();
    }).then(function (res) {
      state.composeBusy = false;
      if (res.error) {
        toast(writeErrorText(res.error, 'Не удалось опубликовать'));
        render();
        return;
      }
      state.composeImages.forEach(function (img) {
        if (img && img.url) URL.revokeObjectURL(img.url);
      });
      if (state.composeVideo && state.composeVideo.url) URL.revokeObjectURL(state.composeVideo.url);
      state.composeText = '';
      state.composeImages = [];
      state.composeVideo = null;
      state.composePoll = null;
      toast('Опубликовано');
      trackGoal('community_post');
      state.profilePostsLoaded = false;
      loadFeed(true);
    }).catch(function () {
      state.composeBusy = false;
      toast('Не удалось опубликовать');
      render();
    });
  }

  function applyPollVote(postId, index) {
    eachPost(postId, function (p) {
      if (!p.poll) return;
      var votes = p.pollVotes ? p.pollVotes.slice() : [];
      while (votes.length < p.poll.options.length) votes.push(0);
      if (typeof p.pollMyVote === 'number' && p.pollMyVote >= 0 && p.pollMyVote < votes.length) {
        votes[p.pollMyVote] = Math.max(0, votes[p.pollMyVote] - 1);
      }
      if (index >= 0 && index < votes.length) votes[index] = (votes[index] || 0) + 1;
      p.pollVotes = votes;
      p.pollMyVote = index;
    });
  }

  function pollVote(postId, index) {
    var post = getPost(postId);
    if (!post || !post.poll || !me) return;
    var options = post.poll.options || [];
    if (!isFinite(index) || index < 0 || index >= options.length) return;
    if (post.pollMyVote === index) return;
    if (pollBusy) return;
    pollBusy = true;
    var changed = post.pollMyVote >= 0;
    var marker = POLL_VOTE_PREFIX + index;
    sb.from('social_comments')
      .delete()
      .eq('post_id', postId)
      .eq('author_id', me.id)
      .like('text', POLL_VOTE_PREFIX + '%')
      .then(function (delRes) {
        if (delRes && delRes.error) throw delRes.error;
        return sb.from('social_comments').insert({ post_id: postId, author_id: me.id, text: marker });
      }).then(function (res) {
        pollBusy = false;
        if (res && res.error) {
          toast('Не удалось проголосовать');
          return;
        }
        applyPollVote(postId, index);
        toast(changed ? 'Голос изменён' : 'Голос учтён');
        render();
      }).catch(function () {
        pollBusy = false;
        toast('Нет связи с сервером');
      });
  }

  function deletePost(postId) {
    closeSheet();
    sb.from('social_posts').delete().eq('id', postId).then(function (res) {
      if (res.error) { toast('Не удалось удалить запись'); return; }
      removePost(postId);
      toast('Запись удалена');
      render();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function updateMe(patch, okMessage) {
    if (state.meBusy) return;
    state.meBusy = true;
    sb.from('social_profiles').update(patch).eq('id', me.id).select().single().then(function (res) {
      state.meBusy = false;
      if (res.error) {
        toast('Не удалось сохранить');
        render();
        return;
      }
      me = res.data;
      syncAccountProfile();
      if (okMessage) toast(okMessage);
      render();
    }).catch(function () {
      state.meBusy = false;
      toast('Нет связи с сервером');
      render();
    });
  }

  function saveProfile() {
    var name = val('profileName').trim();
    var city = val('profileCity').trim();
    var bio = val('profileBio').trim();
    if (!name) { toast('Введите имя'); return; }
    if (state.meBusy) return;
    state.meBusy = true;
    var keepFollowingDm = String(me.bio || '').indexOf(DM_FOLLOWING_MARK) !== -1;
    var storedBio = composeProfileBio(bio, keepFollowingDm, parseProfileLinks(me.bio));
    sb.from('social_profiles')
      .update({ name: name.slice(0, 60), city: city.slice(0, 60), bio: storedBio })
      .eq('id', me.id)
      .select()
      .single()
      .then(function (res) {
        state.meBusy = false;
        if (res.error) { toast('Не удалось сохранить'); return; }
        me = res.data;
        syncAccountProfile();
        state.profileEdit = false;
        toast('Сохранено');
        render();
      }).catch(function () {
        state.meBusy = false;
        toast('Нет связи с сервером');
      });
  }

  function toggleFollow(userId) {
    if (!userId || userId === me.id) return;
    var current = state.follows[userId] || '';
    if (current) {
      delete state.follows[userId];
      render();
      sb.from('social_follows').delete().eq('follower_id', me.id).eq('following_id', userId).then(function (res) {
        if (res.error) {
          state.follows[userId] = current;
          render();
          toast('Не удалось отписаться');
          return;
        }
        if (state.view === 'user' && state.userId === userId) {
          state.userPostsLoaded = false;
          state.userPosts = [];
          render();
        }
        loadUserCounts(userId);
      }).catch(function () {});
    } else {
      var person = findProfile(userId);
      var isPrivate = !!(person && person.is_private);
      var status = isPrivate ? 'pending' : 'accepted';
      state.follows[userId] = status;
      render();
      sb.from('social_follows').insert({ follower_id: me.id, following_id: userId, status: status }).then(function (res) {
        if (res.error) {
          delete state.follows[userId];
          render();
          toast('Не удалось подписаться');
          return;
        }
        toast(isPrivate ? 'Заявка отправлена — записи откроются после подтверждения' : 'Вы подписались');
        trackGoal('community_follow');
        if (state.view === 'user' && state.userId === userId) {
          state.userPostsLoaded = false;
          state.userPosts = [];
          render();
        }
        if (state.view === 'people') renderPeopleList();
        loadUserCounts(userId);
      }).catch(function () {});
    }
  }

  function openUser(userId) {
    if (!userId || !me) return;
    closeSheet();
    if (userId === me.id) {
      state.view = 'profile';
      state.profilePostsLoaded = false;
      render();
      return;
    }
    if (state.view !== 'user') state.prevView = state.view;
    state.view = 'user';
    state.userId = userId;
    state.user = null;
    state.userCounts = null;
    state.userPosts = [];
    state.userPostsLoaded = false;
    state.userPostsBusy = false;
    render();
    loadUserCounts(userId);
    var qProfile = sb.from('social_profiles')
      .select('id, nick, name, gender, city, bio, avatar_url, visibility, dm_policy, is_private, is_admin, is_moderator, created_at')
      .eq('id', userId)
      .maybeSingle();
    var qOut = sb.from('social_follows')
      .select('status')
      .eq('follower_id', me.id)
      .eq('following_id', userId)
      .maybeSingle();
    var qIn = sb.from('social_follows')
      .select('status')
      .eq('follower_id', userId)
      .eq('following_id', me.id)
      .maybeSingle();
    Promise.all([qProfile, qOut, qIn]).then(function (out) {
      if (state.userId !== userId) return;
      var res = out[0] || {};
      if (res.error) { toast('Не удалось открыть профиль'); return; }
      var outRow = out[1] && !out[1].error ? out[1].data : null;
      if (outRow && outRow.status) state.follows[userId] = outRow.status;
      else delete state.follows[userId];
      var inRow = out[2] && !out[2].error ? out[2].data : null;
      if (inRow && inRow.status === 'accepted') state.followers[userId] = true;
      else delete state.followers[userId];
      var u = res.data || null;
      if (u) u.incomingRequest = !!(inRow && inRow.status === 'pending');
      state.user = u;
      if (!state.user) toast('Профиль недоступен');
      render();
    }).catch(function () {
      if (state.userId === userId) toast('Нет связи с сервером');
    });
  }

  function findProfile(id) {
    if (!id) return null;
    if (me && me.id === id) return me;
    if (state.user && state.user.id === id) return state.user;
    if (state.chatOther && state.chatOther.id === id) return state.chatOther;
    for (var r = 0; r < state.recs.length; r++) if (state.recs[r] && state.recs[r].id === id) return state.recs[r];
    for (var i = 0; i < state.people.length; i++) if (state.people[i].id === id) return state.people[i];
    var lists = [state.feed, state.profilePosts, state.userPosts, state.recPosts];
    for (var l = 0; l < lists.length; l++) {
      for (var j = 0; j < lists[l].length; j++) {
        if (lists[l][j].authorId === id) return lists[l][j].author;
      }
    }
    return null;
  }

  function userMenu(userId) {
    var u = findProfile(userId);
    var blocked = !!state.blocked[userId];
    var name = u ? (u.name || u.nick) : 'пользователя';
    var html =
      '<button type="button" class="settings-row" data-act="report-profile" data-id="' + esc(userId) + '"><span>Пожаловаться на ' + esc(name) + '</span><span class="value">›</span></button>' +
      '<button type="button" class="settings-row" data-act="' + (blocked ? 'unblock-user' : 'block-user') + '" data-id="' + esc(userId) + '"><span>' + (blocked ? 'Разблокировать' : 'Заблокировать') + '</span><span class="value">›</span></button>';
    openSheet('Пользователь', html);
  }

  function blockUser(userId) {
    closeSheet();
    sb.from('social_blocks').insert({ blocker_id: me.id, blocked_id: userId }).then(function (res) {
      if (res.error && !/duplicate/i.test(res.error.message || '')) { toast('Не удалось заблокировать'); return; }
      state.blocked[userId] = true;
      toast('Пользователь заблокирован');
      if (state.view === 'user') {
        state.userPosts = [];
        state.userPostsLoaded = false;
        render();
      } else if (state.view === 'chat') {
        render();
      } else {
        render();
      }
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function unblockUser(userId) {
    closeSheet();
    sb.from('social_blocks').delete().eq('blocker_id', me.id).eq('blocked_id', userId).then(function (res) {
      if (res.error) { toast('Не удалось разблокировать'); return; }
      delete state.blocked[userId];
      toast('Пользователь разблокирован');
      if (state.view === 'user' && state.userId === userId) {
        state.userPostsLoaded = false;
        state.userPosts = [];
      }
      render();
      if (state.view === 'profile') loadBlocks().then(function () { if (state.view === 'profile') render(); });
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function openBlockedSheet() {
    var ids = Object.keys(state.blocked);
    if (!ids.length) {
      openSheet('Заблокированные', '<p class="hint">Вы никого не заблокировали.</p>');
      return;
    }
    openSheet('Заблокированные', '<div class="social-center"><div class="progress-spinner"></div></div>');
    sb.from('social_profiles').select('id, nick, name, gender, avatar_url').in('id', ids).then(function (res) {
      var rows = '';
      var list = res.data || [];
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        rows += '<div class="person-card card">' +
          avatarHtml(p, 'md') +
          '<span class="person-text">' +
            '<span class="person-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="person-sub">@' + esc(p.nick) + '</span>' +
          '</span>' +
          '<button type="button" class="btn small" data-act="unblock-sheet" data-id="' + esc(p.id) + '">Разблокировать</button>' +
        '</div>';
      }
      if (!rows) rows = '<p class="hint">Вы никого не заблокировали.</p>';
      openSheet('Заблокированные', rows);
    }).catch(function () {
      openSheet('Заблокированные', '<p class="hint">Не удалось загрузить список.</p>');
    });
  }

  function unblockFromSheet(userId) {
    sb.from('social_blocks').delete().eq('blocker_id', me.id).eq('blocked_id', userId).then(function (res) {
      if (res.error) { toast('Не удалось разблокировать'); return; }
      delete state.blocked[userId];
      toast('Пользователь разблокирован');
      render();
      openBlockedSheet();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function openCloseFriendsSheet() {
    if (!me) return;
    openSheet('Близкие друзья', '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>');
    loadClosePeople().then(function () {
      renderCloseFriendsSheet();
    });
  }

  function renderCloseFriendsSheet() {
    if (!me) return;
    var selected = readCloseFriends(me.id);
    var rows = '';
    if (!state.closePeopleLoaded) {
      rows = '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>';
    } else if (!state.closePeople.length) {
      rows = '<div class="social-empty"><p class="hint">Пока нет подписчиков. Когда вас примут в подписчики, они появятся здесь.</p></div>';
    } else {
      rows = '<div class="group-pick-list">';
      for (var i = 0; i < state.closePeople.length; i++) {
        var p = state.closePeople[i];
        var on = selected.indexOf(p.id) !== -1;
        rows += '<button type="button" class="group-pick-row' + (on ? ' selected' : '') + '" data-act="toggle-close-friend" data-id="' + esc(p.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          avatarHtml(p, 'sm') +
          '<span class="group-pick-text">' +
            '<span class="person-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="person-sub">@' + esc(p.nick) + '</span>' +
          '</span>' +
          '<span class="group-pick-check">' + (on ? '✓' : '') + '</span>' +
        '</button>';
      }
      rows += '</div>';
    }
    openSheet('Близкие друзья',
      '<p class="hint" style="padding:0 0 8px">Отметьте подписчиков, которым будут видны истории «Только близкие друзья». Остальные подписчики эти истории не увидят.</p>' + rows);
  }

  function openNotificationSettingsSheet() {
    if (!me) return;
    openSheet('Уведомления', '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>');
    Promise.all([loadChats(), loadGroups()]).then(function () {
      if (!me) return;
      renderNotificationSettingsSheet();
    });
  }

  function renderNotificationSettingsSheet() {
    if (!me) return;
    var muted = muteState();
    var chats = state.chats || [];
    var groups = state.groups || [];
    var html = '';
    if (chats.length) {
      html += '<p class="eyebrow" style="margin:2px 0 0">Личные чаты</p><div class="settings-group">';
      for (var i = 0; i < chats.length; i++) {
        var c = chats[i];
        var o = c.other || {};
        var on = !muted.chats[c.id];
        html += '<div class="settings-row">' +
          '<span class="notif-setting-name">' + esc(o.name || o.nick || 'Пользователь') + '</span>' +
          '<button type="button" class="switch' + (on ? ' on' : '') + '" data-act="toggle-mute-chat" data-id="' + esc(c.id) + '" aria-label="Уведомления от чата"></button>' +
        '</div>';
      }
      html += '</div>';
    }
    if (groups.length) {
      html += '<p class="eyebrow" style="margin:8px 0 0">Группы</p><div class="settings-group">';
      for (var j = 0; j < groups.length; j++) {
        var g = groups[j];
        var gon = !muted.groups[g.id];
        html += '<div class="settings-row">' +
          '<span class="notif-setting-name">' + esc(g.name || 'Группа') + '</span>' +
          '<button type="button" class="switch' + (gon ? ' on' : '') + '" data-act="toggle-mute-group" data-id="' + esc(g.id) + '" aria-label="Уведомления от группы"></button>' +
        '</div>';
      }
      html += '</div>';
    }
    if (!html) {
      html = '<div class="social-empty"><p class="hint">Пока нет чатов и групп.</p></div>';
    } else {
      html += '<p class="hint" style="padding:6px 0 0">Выключенный переключатель отключает уведомления только от этого чата или группы — переписка и сообщения остаются доступны.</p>';
    }
    openSheet('Уведомления', html);
  }

  function openSheet(title, html) {
    var sheet = $('socialSheet');
    var t = $('socialSheetTitle');
    var b = $('socialSheetBody');
    if (!sheet || !t || !b) return;
    t.textContent = title || '';
    b.innerHTML = html || '';
    sheet.hidden = false;
  }

  function closeSheet() {
    var sheet = $('socialSheet');
    var overStory = !!(sheet && sheet.classList.contains('over-story'));
    if (sheet) {
      sheet.hidden = true;
      sheet.classList.remove('over-story');
    }
    if (state.storyCreate) resetStoryCreate();
    if (state.groupCreate) state.groupCreate = null;
    groupMembersSheet = null;
    groupAddSheet = null;
    profileLinkDraft = null;
    resetHighlightSheets();
    forwardSeq++;
    forwardPostId = null;
    forwardPeople = {};
    if (overStory && state.storyViewer) {
      renderStoryViewer();
    } else if (state.storyViewer) {
      resumeStoryTimer();
    }
  }

  function postMenu(postId) {
    var post = getPost(postId);
    if (!post) return;
    var isRepost = !!post.repostOf;
    var canDelete = post.authorId === me.id || isStaff();
    var html = '';
    if (post.authorId === me.id) {
      html += '<button type="button" class="settings-row" data-act="edit-post" data-id="' + esc(post.id) + '"><span>Редактировать</span><span class="value">›</span></button>';
    }
    if (post.authorId === me.id || isStaff()) {
      html += '<button type="button" class="settings-row" data-act="pin-post" data-id="' + esc(post.id) + '"><span>' + (post.pinned ? 'Открепить' : 'Закрепить') + '</span><span class="value">›</span></button>';
    }
    if (canDelete) {
      html += '<button type="button" class="settings-row" data-act="delete-post" data-id="' + esc(post.id) + '"><span>' + (isRepost ? 'Удалить репост' : 'Удалить запись') + '</span><span class="value">›</span></button>';
    }
    if (post.authorId !== me.id) {
      var repostId = isRepost ? post.repostOf : post.id;
      if (repostId) {
        html += '<button type="button" class="settings-row" data-act="repost" data-id="' + esc(repostId) + '"><span>Репостнуть к себе</span><span class="value">›</span></button>';
      }
    }
    html += '<button type="button" class="settings-row" data-act="report-post" data-id="' + esc(post.id) + '"><span>Пожаловаться</span><span class="value">›</span></button>' +
      '<button type="button" class="settings-row" data-act="open-user" data-id="' + esc(post.authorId) + '"><span>Открыть профиль</span><span class="value">›</span></button>';
    openSheet(isRepost ? 'Репост' : 'Запись', html);
  }

  function openForwardSheet(postId) {
    if (!me) return;
    var post = getPost(postId);
    if (!post) return;
    forwardPostId = postId;
    forwardPeople = {};
    var seq = ++forwardSeq;
    openSheet('Переслать публикацию', '<div class="social-center" style="padding:26px 0"><div class="progress-spinner"></div></div>');
    loadMutualProfiles().then(function (people) {
      if (seq !== forwardSeq) return;
      var sheet = $('socialSheet');
      var titleEl = $('socialSheetTitle');
      if (!sheet || sheet.hidden || !titleEl || titleEl.textContent !== 'Переслать публикацию') return;
      var list = people || [];
      var map = {};
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].id) map[list[i].id] = list[i];
      }
      forwardPeople = map;
      var html = '<p class="hint" style="padding:0 0 8px">Пересылать можно только тем, кто подписан на вас и на кого подписаны вы.</p>';
      if (!list.length) {
        html += '<div class="social-empty"><p class="hint">Нет взаимных подписок.</p></div>';
      } else {
        html += '<div class="group-pick-list">';
        for (var j = 0; j < list.length; j++) {
          var p = list[j];
          html += '<button type="button" class="group-pick-row forward-row" data-act="forward-to" data-id="' + esc(p.id) + '">' +
            avatarHtml(p, 'sm') +
            '<span class="group-pick-text">' +
              '<span class="person-name">' + esc(p.name || p.nick) + '</span>' +
              '<span class="person-sub">@' + esc(p.nick) + '</span>' +
            '</span>' +
            '<span class="forward-send-label">Отправить</span>' +
          '</button>';
        }
        html += '</div>';
      }
      openSheet('Переслать публикацию', html);
    }).catch(function () {
      if (seq !== forwardSeq) return;
      openSheet('Переслать публикацию', '<div class="social-empty"><p class="hint">Не удалось загрузить список.</p></div>');
    });
  }

  function sendForward(recipientId) {
    if (!me || !recipientId || forwardBusy) return;
    var recipient = forwardPeople[recipientId];
    if (!recipient) return;
    var post = getPost(forwardPostId);
    if (!post) {
      toast('Публикация не найдена');
      return;
    }
    var marker = buildForwardText(post);
    forwardBusy = true;
    var seq = forwardSeq;
    ensureConversation(recipientId).then(function (convId) {
      return sb.from('social_messages').insert({
        conversation_id: convId,
        sender_id: me.id,
        text: marker
      });
    }).then(function (res) {
      forwardBusy = false;
      if (res && res.error) {
        var em = res.error.message || '';
        if (/row-level security/i.test(em)) toast('Пользователь ограничил личные сообщения');
        else toast('Не удалось переслать публикацию');
        return;
      }
      var name = recipient.name || (recipient.nick ? '@' + recipient.nick : 'получателю');
      toast('Переслано: ' + name);
      if (forwardSeq === seq) closeSheet();
    }).catch(function (err) {
      forwardBusy = false;
      var msg = err && err.message ? err.message : '';
      if (/row-level security/i.test(msg)) toast('Пользователь ограничил личные сообщения');
      else toast('Не удалось переслать публикацию');
    });
  }

  function openEditPost(postId) {
    var post = getPost(postId);
    if (!post || post.authorId !== me.id) return;
    closeSheet();
    var suffixLen = EDITED_MARK.length + String(post.photosSuffix || '').length + String(post.pollSuffix || '').length;
    var maxLen = Math.max(0, 4000 - suffixLen);
    var html = '<div class="form-stack">' +
      '<textarea class="social-textarea edit-post-text" id="editPostText" maxlength="' + maxLen + '" placeholder="Текст записи">' + esc(post.text || '') + '</textarea>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="save-post-edit" data-id="' + esc(post.id) + '">Сохранить</button>' +
        '<button type="button" class="btn small" data-act="cancel-post-edit">Отмена</button>' +
      '</div>' +
    '</div>';
    openSheet('Редактировать запись', html);
    var ta = $('editPostText');
    if (ta) {
      setTimeout(function () {
        try {
          ta.focus();
          var end = ta.value.length;
          ta.setSelectionRange(end, end);
        } catch (e) {}
      }, 60);
    }
  }

  function applyPostEdit(postId, rawText) {
    var parsed = parsePostText(rawText);
    eachPost(postId, function (p) {
      p.text = parsed.text;
      p.edited = parsed.edited;
      p.photos = parsed.photos;
      p.photosSuffix = parsed.photosSuffix;
      p.poll = parsed.poll;
      p.pollSuffix = parsed.pollSuffix;
      if (!p.videoUrl) {
        p.images = parsed.photos && parsed.photos.length ? parsed.photos.slice(0, MAX_PHOTOS) : (p.imageUrl ? [p.imageUrl] : []);
        p.imageUrl = p.images[0] || '';
      }
    });
    for (var i = 0; i < state.bookmarks.length; i++) {
      if (state.bookmarks[i].id === postId) {
        state.bookmarks[i].text = parsed.text;
        state.bookmarks[i].edited = parsed.edited;
      }
    }
  }

  function savePostEdit(postId) {
    if (!me) return;
    var post = getPost(postId);
    if (!post || post.authorId !== me.id) return;
    var area = $('editPostText');
    var text = area ? String(area.value || '').trim() : '';
    var hasMedia = !!(post.imageUrl || post.videoUrl || post.repostOf || post.poll);
    if (!text && !hasMedia) {
      toast('Введите текст записи');
      return;
    }
    if (postEditBusy) return;
    postEditBusy = true;
    var suffix = (post.photosSuffix || '') + (post.pollSuffix || '');
    var maxText = Math.max(0, 4000 - EDITED_MARK.length - suffix.length);
    var raw = EDITED_MARK + text.slice(0, maxText) + suffix;
    sb.from('social_posts')
      .update({ text: raw })
      .eq('id', postId)
      .then(function (res) {
        postEditBusy = false;
        if (res.error) {
          toast('Не удалось сохранить запись');
          return;
        }
        closeSheet();
        applyPostEdit(postId, raw);
        toast('Запись изменена');
        render();
      }).catch(function () {
        postEditBusy = false;
        toast('Нет связи с сервером');
      });
  }

  function reportSheet(kind, id, title) {
    var reasons = ['Спам или реклама', 'Оскорбления', 'Непристойный контент', 'Другое'];
    var html = '<p class="hint" style="padding:0 0 6px">Жалоба уйдёт владельцу сообщества.</p>';
    for (var i = 0; i < reasons.length; i++) {
      html += '<button type="button" class="settings-row" data-act="report-send" data-kind="' + esc(kind) + '" data-id="' + esc(id) + '" data-reason="' + esc(reasons[i]) + '"><span>' + esc(reasons[i]) + '</span><span class="value">›</span></button>';
    }
    openSheet(title || 'Пожаловаться', html);
  }

  function sendReport(kind, id, reason) {
    closeSheet();
    sb.from('social_reports').insert({
      reporter_id: me.id,
      target_kind: kind,
      target_id: id,
      reason: reason || ''
    }).then(function (res) {
      if (res.error) { toast(writeErrorText(res.error, 'Не удалось отправить жалобу')); return; }
      toast('Жалоба отправлена. Спасибо!');
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  // MARK: - Репосты, закрытый профиль, заявки на подписку

  function refreshAfterRepost() {
    if (state.view === 'feed') { loadFeed(true); return; }
    if (state.view === 'profile') { state.profilePostsLoaded = false; render(); return; }
    if (state.view === 'user') { state.userPostsLoaded = false; state.userPosts = []; render(); return; }
    if (state.view === 'people') {
      state.recsLoaded = false;
      state.recsBusy = false;
      state.recsSeq++;
      state.recPosts = [];
      state.recPostsLoaded = false;
      render();
      return;
    }
    render();
  }

  function toggleRepost(originalId) {
    if (!me || !originalId) return;
    closeSheet();
    var postFields = 'id, author_id, text, image_url, repost_of';
    sb.from('social_posts')
      .select(postFields)
      .eq('id', originalId)
      .maybeSingle()
      .then(function (res) {
        if (res.error || !res.data) return null;
        var orig = res.data;
        if (!orig.repost_of) return orig;
        return sb.from('social_posts')
          .select(postFields)
          .eq('id', orig.repost_of)
          .maybeSingle()
          .then(function (res2) { return res2.data || null; });
      })
      .then(function (orig) {
        if (!orig) { toast('Запись недоступна'); return; }
        if (orig.author_id === me.id) { toast('Это ваша запись'); return; }
        var realId = orig.id;
        return sb.from('social_posts')
          .select('id')
          .eq('author_id', me.id)
          .eq('repost_of', realId)
          .limit(1)
          .then(function (r2) {
            if (r2.error) { toast('Не удалось выполнить репост'); return; }
            var existing = r2.data && r2.data[0];
            if (existing) {
              return sb.from('social_posts').delete().eq('id', existing.id).then(function (del) {
                if (del.error) { toast('Не удалось убрать репост'); return; }
                removePost(existing.id);
                toast('Репост убран');
                refreshAfterRepost();
              });
            }
            return sb.from('social_posts')
              .insert({
                author_id: me.id,
                text: (function () {
                  var op = parsePostText(orig.text);
                  return ((op.text || '') + (op.photosSuffix || '')).slice(0, 4000);
                })(),
                image_url: orig.image_url || null,
                repost_of: realId,
                repost_author_id: orig.author_id
              })
              .select('id')
              .single()
              .then(function (ins) {
                if (ins.error) {
                  var msg = ins.error.message || '';
                  if (/duplicate key/i.test(msg)) toast('Вы уже репостнули эту запись');
                  else if (/row-level security/i.test(msg)) toast('Нельзя репостнуть эту запись');
                  else toast('Не удалось репостнуть');
                  return;
                }
                toast('Репост у вас на странице');
                refreshAfterRepost();
              });
          });
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  function togglePrivate() {
    if (!me || state.meBusy) return;
    state.meBusy = true;
    var next = !me.is_private;
    sb.from('social_profiles').update({ is_private: next }).eq('id', me.id).select().single().then(function (res) {
      state.meBusy = false;
      if (res.error) { toast('Не удалось сохранить'); render(); return; }
      me = res.data;
      syncAccountProfile();
      toast(next ? 'Профиль закрыт — записи и сообщения для подтверждённых подписчиков' : 'Профиль открыт');
      render();
      if (!next) {
        sb.from('social_follows').update({ status: 'accepted' }).eq('following_id', me.id).eq('status', 'pending').then(function () {
          loadFollowRequests().then(function () { if (state.view === 'profile') render(); });
          loadMyCounts();
        }).catch(function () {});
      }
    }).catch(function () {
      state.meBusy = false;
      toast('Нет связи с сервером');
    });
  }

  function openFollowRequests() {
    var reqs = state.followRequests || [];
    if (!reqs.length) {
      openSheet('Заявки на подписку', '<p class="hint">Новых заявок нет.</p>');
      return;
    }
    openSheet('Заявки на подписку', '<div class="social-center"><div class="progress-spinner"></div></div>');
    var ids = reqs.map(function (r) { return r.follower_id; });
    sb.from('social_profiles').select('id, nick, name, gender, avatar_url, is_private').in('id', ids).then(function (res) {
      var profs = {};
      (res.data || []).forEach(function (p) { profs[p.id] = p; });
      var html = '';
      for (var i = 0; i < ids.length; i++) {
        var p = profs[ids[i]] || { id: ids[i], nick: '', name: 'Пользователь', gender: 'm' };
        html += '<div class="account-row">' +
          avatarHtml(p, 'sm') +
          '<span class="account-text">' +
            '<span class="account-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="account-sub">@' + esc(p.nick) + '</span>' +
          '</span>' +
          '<span class="request-actions">' +
            '<button type="button" class="btn small gold" data-act="follow-accept" data-id="' + esc(p.id) + '">Принять</button>' +
            '<button type="button" class="btn small" data-act="follow-reject" data-id="' + esc(p.id) + '">Отклонить</button>' +
          '</span>' +
        '</div>';
      }
      openSheet('Заявки на подписку', html);
    }).catch(function () {
      openSheet('Заявки на подписку', '<p class="hint">Не удалось загрузить заявки.</p>');
    });
  }

  function answerFollowRequest(userId, accept, fromNotifications) {
    var done = function (message) {
      toast(message);
      state.followRequests = (state.followRequests || []).filter(function (r) { return r && r.follower_id !== userId; });
      if (state.user && state.user.id === userId) state.user.incomingRequest = false;
      loadFollowRequests().then(function () {
        if (state.view === 'profile' || state.view === 'user') render();
      });
      loadMyCounts();
      if (fromNotifications) {
        loadNotifications(false);
        if (state.view === 'user' && state.userId === userId) render();
        return;
      }
      var sheet = $('socialSheet');
      var titleEl = $('socialSheetTitle');
      if (sheet && !sheet.hidden && titleEl && titleEl.textContent === 'Заявки на подписку') {
        openFollowRequests();
      } else if (state.view === 'user' && state.userId === userId) {
        render();
      }
    };
    if (accept) {
      sb.from('social_follows')
        .update({ status: 'accepted' })
        .eq('follower_id', userId)
        .eq('following_id', me.id)
        .then(function (res) {
          if (res.error) { toast('Не удалось принять заявку'); return; }
          done('Подписчик добавлен');
        }).catch(function () { toast('Нет связи с сервером'); });
    } else {
      sb.from('social_follows')
        .delete()
        .eq('follower_id', userId)
        .eq('following_id', me.id)
        .then(function (res) {
          if (res.error) { toast('Не удалось отклонить заявку'); return; }
          done('Заявка отклонена');
        }).catch(function () { toast('Нет связи с сервером'); });
    }
  }

  // MARK: - Admin panel

  function previewText(text, max) {
    var s = String(text || '');
    if (s.length <= max) return s;
    return s.slice(0, max) + '…';
  }

  function openAdmin() {
    if (!me || !isStaff()) return;
    closeSheet();
    state.view = 'admin';
    state.admin.section = 'stats';
    state.admin.loaded = {};
    state.admin.busy = false;
    render();
  }

  function reloadAdmin() {
    state.admin.loaded = {};
    state.admin.busy = false;
    if (state.view === 'admin') render();
  }

  function loadAdminSection(section) {
    if (!me || !isStaff()) return;
    if (section === 'stats') { loadAdminStats(); return; }
    if (section === 'reports') { loadAdminReports(); return; }
    if (section === 'posts') { loadAdminPosts(); return; }
    if (section === 'people') { loadAdminPeople(); return; }
  }

  function loadAdminStats() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    var todayStart = new Date(localDayStartTs(0)).toISOString();
    var weekStart = new Date(localDayStartTs(6)).toISOString();
    var qTotalUsers = sb.from('social_profiles').select('id', { count: 'exact', head: true });
    var qNewToday = sb.from('social_profiles').select('id', { count: 'exact', head: true }).gte('created_at', todayStart);
    var qNewWeek = sb.from('social_profiles').select('id', { count: 'exact', head: true }).gte('created_at', weekStart);
    var qTotalVisits = sb.from('social_reports').select('id', { count: 'exact', head: true }).eq('reason', VISIT_REASON);
    var qWeekVisits = sb.from('social_reports').select('id', { count: 'exact', head: true }).eq('reason', VISIT_REASON).gte('created_at', weekStart);
    var qVisitRows = sb.from('social_reports')
      .select('reporter_id, created_at')
      .eq('reason', VISIT_REASON)
      .gte('created_at', weekStart)
      .order('created_at', { ascending: false })
      .limit(10000);
    Promise.all([qTotalUsers, qNewToday, qNewWeek, qTotalVisits, qWeekVisits, qVisitRows]).then(function (out) {
      state.admin.busy = false;
      state.admin.loaded.stats = true;
      var failed = out.some(function (r) { return !r || r.error; });
      if (failed) {
        state.admin.stats = null;
        toast('Не удалось загрузить статистику');
        if (state.view === 'admin') render();
        return;
      }
      var rows = out[5].data || [];
      var days = [];
      var dayMap = {};
      for (var d = 6; d >= 0; d--) {
        var ts = localDayStartTs(d);
        var dt = new Date(ts);
        var key = dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate());
        var item = { key: key, label: pad2(dt.getDate()) + '.' + pad2(dt.getMonth() + 1), visits: 0, uniques: {} };
        dayMap[key] = item;
        days.push(item);
      }
      var weekUnique = {};
      rows.forEach(function (row) {
        var created = new Date(row.created_at);
        if (isNaN(created.getTime())) return;
        var key = created.getFullYear() + '-' + pad2(created.getMonth() + 1) + '-' + pad2(created.getDate());
        var item = dayMap[key];
        if (!item) return;
        item.visits++;
        if (row.reporter_id) item.uniques[row.reporter_id] = true;
        if (row.reporter_id) weekUnique[row.reporter_id] = true;
      });
      var todayItem = days[days.length - 1] || { visits: 0, uniques: {} };
      state.admin.stats = {
        totalUsers: out[0].count || 0,
        newToday: out[1].count || 0,
        newWeek: out[2].count || 0,
        totalVisits: out[3].count || 0,
        weekVisits: out[4].count || 0,
        weekUniques: Object.keys(weekUnique).length,
        todayVisits: todayItem.visits,
        todayUniques: Object.keys(todayItem.uniques).length,
        days: days.map(function (x) {
          return { label: x.label, visits: x.visits, uniques: Object.keys(x.uniques).length };
        })
      };
      if (state.view === 'admin') render();
    }).catch(function () {
      state.admin.busy = false;
      state.admin.loaded.stats = true;
      state.admin.stats = null;
      toast('Нет связи с сервером');
      if (state.view === 'admin') render();
    });
  }

  function loadAdminReports() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    sb.from('social_reports')
      .select('id, reporter_id, target_kind, target_id, reason, created_at')
      .neq('reason', VISIT_REASON)
      .order('created_at', { ascending: false })
      .limit(100)
      .then(function (res) {
        if (res.error) {
          state.admin.busy = false;
          state.admin.loaded.reports = true;
          toast('Не удалось загрузить жалобы');
          if (state.view === 'admin') render();
          return;
        }
        var reports = (res.data || []).filter(function (r) { return r.reason !== VISIT_REASON; });
        var postIds = [];
        var commentIds = [];
        var messageIds = [];
        var profileIds = [];
        var reporterIds = [];
        reports.forEach(function (r) {
          if (reporterIds.indexOf(r.reporter_id) === -1) reporterIds.push(r.reporter_id);
          if (r.target_kind === 'post' && postIds.indexOf(r.target_id) === -1) postIds.push(r.target_id);
          else if (r.target_kind === 'comment' && commentIds.indexOf(r.target_id) === -1) commentIds.push(r.target_id);
          else if (r.target_kind === 'message' && messageIds.indexOf(r.target_id) === -1) messageIds.push(r.target_id);
          else if (r.target_kind === 'profile' && profileIds.indexOf(r.target_id) === -1) profileIds.push(r.target_id);
        });
        var allProfileIds = reporterIds.concat(profileIds).filter(function (v, i, a) { return a.indexOf(v) === i; });
        var qPosts = postIds.length
          ? sb.from('social_posts').select('id, text, image_url, author_id, social_profiles!social_posts_author_id_fkey(nick, name)').in('id', postIds)
          : Promise.resolve({ data: [] });
        var qComments = commentIds.length
          ? sb.from('social_comments').select('id, text, author_id, social_profiles!social_comments_author_id_fkey(nick, name)').in('id', commentIds)
          : Promise.resolve({ data: [] });
        var qMessages = messageIds.length
          ? sb.from('social_messages').select('id, text, sender_id, social_profiles!social_messages_sender_id_fkey(nick, name)').in('id', messageIds)
          : Promise.resolve({ data: [] });
        var qGroupMessages = messageIds.length
          ? sb.from('social_comments').select('id, text, author_id, social_profiles!social_comments_author_id_fkey(nick, name)').in('id', messageIds).like('text', GROUP_MSG_PREFIX + '%')
          : Promise.resolve({ data: [] });
        var qProfiles = allProfileIds.length
          ? sb.from('social_profiles').select('id, nick, name').in('id', allProfileIds)
          : Promise.resolve({ data: [] });
        return Promise.all([qPosts, qComments, qProfiles, qMessages, qGroupMessages]).then(function (out) {
          var posts = {};
          var comments = {};
          var profs = {};
          var messages = {};
          var groupMessages = {};
          (out[0].data || []).forEach(function (p) { posts[p.id] = p; });
          (out[1].data || []).forEach(function (c) { comments[c.id] = c; });
          (out[2].data || []).forEach(function (p) { profs[p.id] = p; });
          (out[3].data || []).forEach(function (m) { messages[m.id] = m; });
          (out[4].data || []).forEach(function (m) { groupMessages[m.id] = m; });
          state.admin.reports = reports.map(function (r) {
            var rep = profs[r.reporter_id] || {};
            var target = null;
            var kindLabel = 'Контент';
            if (r.target_kind === 'post') {
              kindLabel = 'Запись';
              var p = posts[r.target_id];
              var pText = p ? parsePostText(p.text).text : '';
              target = p
                ? { exists: true, authorId: p.author_id, authorName: (p.social_profiles || {}).name || (p.social_profiles || {}).nick || 'Автор', text: pText || (isVideoUrl(p.image_url) ? '[видео]' : (p.image_url ? '[фото]' : '[без текста]')) }
                : { exists: false, text: 'Запись уже удалена' };
            } else if (r.target_kind === 'comment') {
              kindLabel = 'Комментарий';
              var c = comments[r.target_id];
              target = c
                ? { exists: true, authorId: c.author_id, authorName: (c.social_profiles || {}).name || (c.social_profiles || {}).nick || 'Автор', text: c.text }
                : { exists: false, text: 'Комментарий уже удалён' };
            } else if (r.target_kind === 'profile') {
              kindLabel = 'Профиль';
              var pr = profs[r.target_id];
              target = pr
                ? { exists: true, authorId: pr.id, authorName: pr.name || pr.nick, text: '@' + pr.nick }
                : { exists: false, text: 'Профиль не найден' };
            } else if (r.target_kind === 'message') {
              kindLabel = 'Сообщение';
              var dmMsg = messages[r.target_id];
              var grpMsg = groupMessages[r.target_id];
              if (dmMsg) {
                target = {
                  exists: true,
                  authorId: dmMsg.sender_id,
                  authorName: (dmMsg.social_profiles || {}).name || (dmMsg.social_profiles || {}).nick || 'Пользователь',
                  text: messagePreview(dmMsg.text),
                  table: 'messages'
                };
              } else if (grpMsg) {
                var grpPayload = groupMsgPayload(grpMsg.text);
                target = {
                  exists: true,
                  authorId: grpMsg.author_id,
                  authorName: (grpMsg.social_profiles || {}).name || (grpMsg.social_profiles || {}).nick || 'Пользователь',
                  text: messagePreview(grpPayload !== null ? grpPayload : grpMsg.text),
                  table: 'comments'
                };
              } else {
                target = { exists: false, text: 'Сообщение уже удалено' };
              }
            } else {
              kindLabel = 'Сообщение';
              target = { exists: false, text: 'Сообщение' };
            }
            return {
              id: r.id,
              kind: r.target_kind,
              kindLabel: kindLabel,
              targetId: r.target_id,
              reason: r.reason,
              createdAt: r.created_at,
              reporterName: rep.name || rep.nick || 'Пользователь',
              target: target
            };
          });
          state.admin.busy = false;
          state.admin.loaded.reports = true;
          if (state.view === 'admin') render();
        });
      }).catch(function () {
        state.admin.busy = false;
        state.admin.loaded.reports = true;
        toast('Нет связи с сервером');
        if (state.view === 'admin') render();
      });
  }

  function loadAdminPosts() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    sb.from('social_posts')
      .select('id, text, image_url, repost_of, created_at, author_id, social_profiles!social_posts_author_id_fkey(nick, name)')
      .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
      .not('text', 'like', GROUP_PREFIX + '%')
      .order('created_at', { ascending: false })
      .limit(50)
      .then(function (res) {
        state.admin.busy = false;
        state.admin.loaded.posts = true;
        if (res.error) { toast('Не удалось загрузить записи'); if (state.view === 'admin') render(); return; }
        state.admin.posts = res.data || [];
        if (state.view === 'admin') render();
      }).catch(function () {
        state.admin.busy = false;
        state.admin.loaded.posts = true;
        if (state.view === 'admin') render();
      });
  }

  function loadAdminPeople() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    sb.from('social_profiles')
      .select('id, nick, name, gender, city, avatar_url, is_admin, is_moderator, created_at')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(function (res) {
        state.admin.busy = false;
        state.admin.loaded.people = true;
        if (res.error) { toast('Не удалось загрузить пользователей'); if (state.view === 'admin') render(); return; }
        state.admin.people = res.data || [];
        if (state.view === 'admin') render();
      }).catch(function () {
        state.admin.busy = false;
        state.admin.loaded.people = true;
        if (state.view === 'admin') render();
      });
  }

  function loadAdminMessages() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    sb.from('social_messages')
      .select('id, conversation_id, sender_id, text, created_at, social_profiles!social_messages_sender_id_fkey(nick, name)')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(function (res) {
        state.admin.busy = false;
        state.admin.loaded.messages = true;
        if (res.error) { toast('Не удалось загрузить сообщения'); if (state.view === 'admin') render(); return; }
        state.admin.messages = res.data || [];
        if (state.view === 'admin') render();
      }).catch(function () {
        state.admin.busy = false;
        state.admin.loaded.messages = true;
        if (state.view === 'admin') render();
      });
  }

  function renderAdmin(root) {
    if (!isStaff()) {
      state.view = 'settings';
      renderSettingsScreen(root);
      return;
    }
    var section = state.admin.section || 'stats';
    var tabs = [
      { id: 'stats', t: 'Статистика' },
      { id: 'reports', t: 'Жалобы' },
      { id: 'posts', t: 'Записи' },
      { id: 'people', t: 'Люди' }
    ];
    var seg = '<div class="segmented admin-tabs">';
    for (var i = 0; i < tabs.length; i++) {
      seg += '<button type="button" data-act="admin-section" data-v="' + tabs[i].id + '" class="' + (section === tabs[i].id ? 'active' : '') + '">' + tabs[i].t + '</button>';
    }
    seg += '</div>';
    var body = '';
    if (state.admin.busy && !state.admin.loaded[section]) {
      body = '<div class="social-center"><div class="progress-spinner"></div></div>';
    } else if (section === 'stats') {
      body = adminStatsHtml();
    } else if (section === 'reports') {
      body = adminReportsHtml();
    } else if (section === 'posts') {
      body = adminPostsHtml();
    } else if (section === 'people') {
      body = adminPeopleHtml();
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="admin-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>' + (me.is_admin ? 'Админ-панель' : 'Модерация') + '</h1>' +
      '</div>' +
      seg +
      '<div class="social-list">' + body + '</div>';
    if (!state.admin.loaded[section] && !state.admin.busy) loadAdminSection(section);
  }

  function adminStatsHtml() {
    var s = state.admin.stats;
    if (!s) return '<div class="social-empty"><p class="hint">Статистика пока недоступна</p></div>';
    var maxVisits = 1;
    s.days.forEach(function (d) { if (d.visits > maxVisits) maxVisits = d.visits; });
    var bars = '';
    s.days.forEach(function (d) {
      var pct = d.visits ? Math.max(4, Math.round(d.visits / maxVisits * 100)) : 0;
      bars += '<div class="stats-bar-col" title="' + esc(d.label + ': ' + d.visits + ', уникальных: ' + d.uniques) + '">' +
        '<span class="stats-bar-val">' + d.visits + '</span>' +
        '<div class="stats-bar-track"><div class="stats-bar-fill' + (d.visits ? '' : ' zero') + '" style="height:' + pct + '%"></div></div>' +
        '<span class="stats-bar-label">' + esc(d.label) + '</span>' +
      '</div>';
    });
    return '<div class="stats-grid">' +
      '<div class="stat-card wide">' +
        '<span class="stat-label">Пользователей всего</span>' +
        '<span class="stat-value">' + s.totalUsers + '</span>' +
        '<span class="stat-sub">Новых сегодня: ' + s.newToday + ' · за 7 дней: ' + s.newWeek + '</span>' +
      '</div>' +
      '<div class="stat-card">' +
        '<span class="stat-label">Посещений сегодня</span>' +
        '<span class="stat-value">' + s.todayVisits + '</span>' +
        '<span class="stat-sub">Уникальных: ' + s.todayUniques + '</span>' +
      '</div>' +
      '<div class="stat-card">' +
        '<span class="stat-label">Посещений за 7 дней</span>' +
        '<span class="stat-value">' + s.weekVisits + '</span>' +
        '<span class="stat-sub">Уникальных: ' + s.weekUniques + '</span>' +
      '</div>' +
      '<div class="stat-card wide">' +
        '<span class="stat-label">Посещений всего</span>' +
        '<span class="stat-value">' + s.totalVisits + '</span>' +
      '</div>' +
    '</div>' +
    '<div class="card stats-chart-card">' +
      '<p class="eyebrow">Посещения за 7 дней</p>' +
      '<div class="stats-bars">' + bars + '</div>' +
      '<p class="hint">Считаются входы участников в сообщество (не более одного в день с устройства).</p>' +
    '</div>';
  }

  function adminReportsHtml() {
    var list = state.admin.reports || [];
    if (!list.length) return '<div class="social-empty"><p class="hint">Жалоб пока нет</p></div>';
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      var t = r.target || {};
      var actions = '';
      if (r.kind === 'post' && t.exists) {
        actions += '<button type="button" class="btn small" data-act="admin-delete-post" data-id="' + esc(r.targetId) + '">Удалить запись</button>';
      } else if (r.kind === 'comment' && t.exists) {
        actions += '<button type="button" class="btn small" data-act="admin-delete-comment" data-id="' + esc(r.targetId) + '">Удалить комментарий</button>';
      } else if (r.kind === 'message' && t.exists) {
        actions += '<button type="button" class="btn small" data-act="admin-delete-message" data-id="' + esc(r.targetId) + '" data-table="' + esc(t.table || 'messages') + '">Удалить сообщение</button>';
      }
      if (t.exists && t.authorId) {
        actions += '<button type="button" class="btn small" data-act="open-user" data-id="' + esc(t.authorId) + '">Профиль</button>';
      }
      actions += '<button type="button" class="btn small" data-act="admin-dismiss-report" data-id="' + esc(r.id) + '">Убрать жалобу</button>';
      html += '<div class="card admin-row">' +
        '<div class="admin-row-head">' +
          '<span class="pill">' + esc(r.kindLabel) + '</span>' +
          '<span class="admin-row-time">' + esc(timeAgo(r.createdAt)) + '</span>' +
        '</div>' +
        '<p class="admin-row-title">' + esc(t.exists ? (t.authorName + ': ' + previewText(t.text, 220)) : (t.text || '')) + '</p>' +
        '<p class="hint" style="padding:0">Жалоба от ' + esc(r.reporterName) + ' · ' + esc(r.reason || 'без причины') + '</p>' +
        '<div class="card-actions">' + actions + '</div>' +
      '</div>';
    }
    return html;
  }

  function adminPostsHtml() {
    var list = state.admin.posts || [];
    if (!list.length) return '<div class="social-empty"><p class="hint">Записей нет</p></div>';
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var prof = p.social_profiles || {};
      var pText = parsePostText(p.text).text;
      var text = pText || (isVideoUrl(p.image_url) ? '[видео]' : (p.image_url ? '[фото]' : (p.repost_of ? '[репост]' : '[без текста]')));
      html += '<div class="card admin-row">' +
        '<div class="admin-row-head">' +
          '<span class="admin-row-name">' + esc(prof.name || prof.nick || 'Автор') + ' <span class="post-nick">@' + esc(prof.nick || '') + '</span></span>' +
          '<span class="admin-row-time">' + esc(timeAgo(p.created_at)) + '</span>' +
        '</div>' +
        (p.image_url ? '<img class="admin-row-image" src="' + esc(p.image_url) + '" alt="Фото" loading="lazy">' : '') +
        '<p class="admin-row-title">' + esc(previewText(text, 240)) + '</p>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="admin-delete-post" data-id="' + esc(p.id) + '">Удалить</button>' +
          '<button type="button" class="btn small" data-act="open-user" data-id="' + esc(p.author_id) + '">Профиль</button>' +
        '</div>' +
      '</div>';
    }
    return html;
  }

  function adminPeopleHtml() {
    var list = state.admin.people || [];
    if (!list.length) return '<div class="social-empty"><p class="hint">Пользователей нет</p></div>';
    var canRoles = !!me.is_admin;
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var badges = (p.is_admin ? ' <span class="pill pill-admin">Админ</span>' : '') +
        (p.is_moderator && !p.is_admin ? ' <span class="pill pill-mod">Модератор</span>' : '');
      var actions = '';
      if (canRoles) {
        actions = '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="admin-toggle-admin" data-id="' + esc(p.id) + '">' + (p.is_admin ? 'Снять админа' : 'Админ') + '</button>' +
          '<button type="button" class="btn small" data-act="admin-toggle-moderator" data-id="' + esc(p.id) + '">' + (p.is_moderator ? 'Снять модератора' : 'Модератор') + '</button>' +
        '</div>';
      }
      html += '<div class="card admin-row">' +
        '<div class="admin-person">' +
          avatarHtml(p, 'sm') +
          '<div class="admin-person-text">' +
            '<div class="admin-row-name">' + esc(p.name || p.nick) + badges + '</div>' +
            '<div class="person-sub">@' + esc(p.nick) + ' · ' + esc(genderLabel(p.gender)) + (p.city ? ' · ' + esc(p.city) : '') + '</div>' +
          '</div>' +
        '</div>' +
        actions +
      '</div>';
    }
    return html;
  }

  function adminMessagesHtml() {
    var list = state.admin.messages || [];
    if (!list.length) return '<div class="social-empty"><p class="hint">Сообщений нет</p></div>';
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (parseReactionMessage(m.text)) continue;
      if (parseEditMessage(m.text)) continue;
      if (parsePinMarker(m.text)) continue;
      var prof = m.social_profiles || {};
      html += '<div class="card admin-row">' +
        '<div class="admin-row-head">' +
          '<span class="admin-row-name">' + esc(prof.name || prof.nick || 'Пользователь') + '</span>' +
          '<span class="admin-row-time">' + esc(timeAgo(m.created_at)) + '</span>' +
        '</div>' +
        '<p class="admin-row-title">' + esc(previewText(messagePreview(m.text), 240)) + '</p>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="admin-delete-message" data-id="' + esc(m.id) + '">Удалить</button>' +
        '</div>' +
      '</div>';
    }
    return html;
  }

  function adminDeletePost(postId) {
    sb.from('social_posts').delete().eq('id', postId).then(function (res) {
      if (res.error) { toast('Не удалось удалить запись'); return; }
      removePost(postId);
      toast('Запись удалена');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminDeleteComment(commentId) {
    sb.from('social_comments').delete().eq('id', commentId).then(function (res) {
      if (res.error) { toast('Не удалось удалить комментарий'); return; }
      Object.keys(state.comments).forEach(function (pid) {
        var arr = state.comments[pid] || [];
        var next = arr.filter(function (c) { return c.id !== commentId; });
        if (next.length !== arr.length) {
          state.comments[pid] = next;
          eachPost(pid, function (p) { p.commentsCount = next.length; });
        }
      });
      toast('Комментарий удалён');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminDeleteMessage(messageId, table) {
    var source = table === 'comments' ? 'social_comments' : 'social_messages';
    sb.from(source).delete().eq('id', messageId).then(function (res) {
      if (res.error) { toast('Не удалось удалить сообщение'); return; }
      toast('Сообщение удалено');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminDismissReport(reportId) {
    sb.from('social_reports').delete().eq('id', reportId).then(function (res) {
      if (res.error) { toast('Не удалось убрать жалобу'); return; }
      toast('Жалоба убрана');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminToggleAdmin(userId) {
    if (!me.is_admin) { toast('Менять роли может только администратор'); return; }
    if (userId === me.id) { toast('Нельзя снять права администратора с самого себя'); return; }
    var person = null;
    for (var i = 0; i < state.admin.people.length; i++) {
      if (state.admin.people[i].id === userId) person = state.admin.people[i];
    }
    var next = !(person && person.is_admin);
    sb.from('social_profiles').update({ is_admin: next }).eq('id', userId).then(function (res) {
      if (res.error) { toast('Не удалось сохранить'); return; }
      toast(next ? 'Права администратора выданы' : 'Права администратора сняты');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminToggleModerator(userId) {
    if (!me.is_admin) { toast('Менять роли может только администратор'); return; }
    var person = null;
    for (var i = 0; i < state.admin.people.length; i++) {
      if (state.admin.people[i].id === userId) person = state.admin.people[i];
    }
    var next = !(person && person.is_moderator);
    sb.from('social_profiles').update({ is_moderator: next }).eq('id', userId).then(function (res) {
      if (res.error) { toast('Не удалось сохранить'); return; }
      toast(next ? 'Права модератора выданы' : 'Права модератора сняты');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function openRules() {
    openSheet('Правила сообщества',
      '<div class="post-text">' +
        '1. Уважайте друг друга — без оскорблений, унижений и вражды.\n' +
        '2. Без музыки, песен и рекламы.\n' +
        '3. Не публикуйте чужие фото без разрешения.\n' +
        '4. Если не хотите, чтобы вас видели все, выберите видимость записей в профиле.\n' +
        '5. О нарушителях можно сообщить кнопкой «Пожаловаться»; пользователя можно заблокировать.' +
      '</div>');
  }

  function conversationPair(a, b) {
    return a < b ? { user_a: a, user_b: b } : { user_a: b, user_b: a };
  }

  function openChatWithUser(otherId) {
    if (!me || !otherId || otherId === me.id) return;
    closeSheet();
    if (state.chatBusy) return;
    state.chatBusy = true;
    sb.from('social_profiles')
      .select('id, nick, name, gender, avatar_url, dm_policy, is_private, bio')
      .eq('id', otherId)
      .maybeSingle()
      .then(function (pres) {
        var other = pres && !pres.error && pres.data ? pres.data : findProfile(otherId);
        if (!other) {
          state.chatBusy = false;
          toast('Профиль не найден');
          return null;
        }
        if (!dmAllowed(other)) {
          state.chatBusy = false;
          toast(dmHint(other) || 'Пользователь ограничил личные сообщения');
          return null;
        }
        var pair = conversationPair(me.id, otherId);
        return sb.from('social_conversations')
          .select('id')
          .eq('user_a', pair.user_a)
          .eq('user_b', pair.user_b)
          .maybeSingle()
          .then(function (res) {
            if (res.data) return res.data;
            return sb.from('social_conversations').insert(pair).select('id').single().then(function (ins) {
              if (ins.error) throw ins.error;
              return ins.data;
            });
          }).then(function (conv) {
            return { conv: conv, other: other };
          });
      }).then(function (out) {
        if (!out) return;
        state.chatBusy = false;
        state.activeChatId = out.conv.id;
        state.chatOther = out.other;
        state.messages = [];
        state.messagesSig = '';
        state.reactions = {};
        chatUnreadDivider = null;
        groupUnreadDivider = null;
        chatPinned = null;
        groupPinned = null;
        resetChatSearchState();
        pendingChatFocus = null;
        chatFocusAnchor = null;
        pendingGroupFocus = null;
        groupFocusAnchor = null;
        state.chatReply = null;
        state.view = 'chat';
        render();
        loadMessages(true);
        startChatPolling();
      }).catch(function (err) {
        state.chatBusy = false;
        var msg = err && err.message ? err.message : '';
        if (/row-level security/i.test(msg)) toast('Пользователь ограничил личные сообщения');
        else toast('Не удалось открыть чат');
      });
  }

  function openChat(convId, focus) {
    var c = null;
    for (var i = 0; i < state.chats.length; i++) {
      if (state.chats[i].id === convId) c = state.chats[i];
    }
    if (!c) return;
    state.activeChatId = c.id;
    state.chatOther = c.other;
    state.messages = [];
    state.messagesSig = '';
    state.reactions = {};
    chatUnreadDivider = null;
    groupUnreadDivider = null;
    chatPinned = null;
    groupPinned = null;
    resetChatSearchState();
    pendingChatFocus = focus && focus.messageId ? { convId: c.id, messageId: focus.messageId, createdAt: focus.createdAt || '' } : null;
    chatFocusAnchor = focus && focus.createdAt ? { convId: c.id, createdAt: focus.createdAt } : null;
    pendingGroupFocus = null;
    groupFocusAnchor = null;
    state.chatReply = null;
    state.view = 'chat';
    render();
    loadMessages(true);
    startChatPolling();
  }

  function openChatFromSearch(convId, otherId, focus) {
    if (!me || !convId) return;
    var known = null;
    for (var i = 0; i < state.chats.length; i++) {
      if (state.chats[i].id === convId) { known = state.chats[i]; break; }
    }
    if (known) { openChat(convId, focus); return; }
    closeSheet();
    sb.from('social_profiles')
      .select('id, nick, name, gender, avatar_url, dm_policy, is_private, bio')
      .eq('id', otherId)
      .maybeSingle()
      .then(function (res) {
        if (state.view !== 'chats') return;
        var other = res && !res.error && res.data ? res.data : { id: otherId, nick: '', name: 'Пользователь', gender: 'm', avatar_url: '' };
        state.activeChatId = convId;
        state.chatOther = other;
        state.messages = [];
        state.messagesSig = '';
        state.reactions = {};
        chatUnreadDivider = null;
        groupUnreadDivider = null;
        chatPinned = null;
        groupPinned = null;
        resetChatSearchState();
        pendingChatFocus = focus && focus.messageId ? { convId: convId, messageId: focus.messageId, createdAt: focus.createdAt || '' } : null;
        chatFocusAnchor = focus && focus.createdAt ? { convId: convId, createdAt: focus.createdAt } : null;
        pendingGroupFocus = null;
        groupFocusAnchor = null;
        state.chatReply = null;
        state.view = 'chat';
        render();
        loadMessages(true);
        startChatPolling();
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  function formatVoiceDuration(sec) {
    var s = Math.max(0, Math.round(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function parseVoiceMessage(text) {
    var s = String(text || '');
    if (s.indexOf(VOICE_PREFIX) !== 0) return null;
    var rest = s.slice(VOICE_PREFIX.length);
    var sep = rest.indexOf('|');
    if (sep < 1) return null;
    var duration = Number(rest.slice(0, sep));
    var src = rest.slice(sep + 1);
    if (!src || !/^https?:\/\//i.test(src)) return null;
    return { duration: isFinite(duration) && duration > 0 ? duration : 1, url: src };
  }

  function parsePhotoMessage(text) {
    var s = String(text || '');
    if (s.indexOf(PHOTO_PREFIX) !== 0) return null;
    var rest = s.slice(PHOTO_PREFIX.length).trim();
    if (!rest) return null;
    var parts = rest.split('|');
    var urls = [];
    for (var i = 0; i < parts.length && urls.length < MAX_CHAT_PHOTOS; i++) {
      var url = String(parts[i] || '').trim();
      if (/^https?:\/\//i.test(url)) urls.push(url);
    }
    if (!urls.length) return null;
    return { urls: urls, url: urls[0] };
  }

  function parseEditMessage(text) {
    var s = String(text || '');
    if (s.indexOf(EDIT_PREFIX) !== 0) return null;
    var rest = s.slice(EDIT_PREFIX.length);
    var sep = rest.indexOf('|');
    if (sep < 1) return null;
    var targetId = rest.slice(0, sep).trim();
    if (!isCommentUuid(targetId)) return null;
    return { targetId: targetId, text: rest.slice(sep + 1) };
  }

  function parseForwardMessage(text) {
    var s = String(text || '');
    if (s.indexOf(FORWARD_PREFIX) !== 0) return null;
    try {
      var d = JSON.parse(s.slice(FORWARD_PREFIX.length));
      if (!d || typeof d !== 'object') return null;
      var a = d.a && typeof d.a === 'object' ? d.a : {};
      var poll = null;
      if (d.p && typeof d.p === 'object' && d.p.q) {
        poll = {
          question: String(d.p.q).slice(0, 200),
          options: Array.isArray(d.p.o) ? d.p.o.filter(function (x) { return typeof x === 'string'; }).slice(0, 4).map(function (x) { return x.slice(0, 100); }) : []
        };
      }
      var images = Array.isArray(d.i)
        ? d.i.filter(function (x) { return typeof x === 'string' && /^https?:\/\//i.test(x); }).slice(0, MAX_PHOTOS)
        : [];
      return {
        author: {
          name: typeof a.n === 'string' ? a.n.slice(0, 60) : '',
          nick: typeof a.k === 'string' ? a.k.slice(0, 24) : '',
          gender: a.g === 'f' ? 'f' : 'm',
          avatar_url: typeof a.u === 'string' ? a.u : ''
        },
        text: typeof d.t === 'string' ? d.t.slice(0, 4000) : '',
        poll: poll,
        images: images,
        videoUrl: typeof d.v === 'string' && /^https?:\/\//i.test(d.v) ? d.v : ''
      };
    } catch (e) {
      return null;
    }
  }

  function buildForwardText(post) {
    var a = post.author || {};
    var author = {
      n: String(a.name || '').slice(0, 60),
      k: String(a.nick || '').slice(0, 24),
      g: a.gender === 'f' ? 'f' : 'm',
      u: String(a.avatar_url || '')
    };
    var images = (post.images && post.images.length ? post.images : (post.imageUrl ? [post.imageUrl] : []))
      .filter(function (u) { return typeof u === 'string' && /^https?:\/\//i.test(u); })
      .slice(0, MAX_PHOTOS);
    var poll = null;
    if (post.poll && post.poll.question) {
      poll = {
        q: String(post.poll.question).slice(0, 200),
        o: (post.poll.options || []).filter(function (x) { return typeof x === 'string'; }).slice(0, 4).map(function (x) { return x.slice(0, 100); })
      };
    }
    var videoUrl = post.videoUrl && /^https?:\/\//i.test(post.videoUrl) ? String(post.videoUrl).slice(0, 500) : '';
    var fullText = String(post.text || '');
    var lengths = [1500, 800, 400, 150, 0];
    for (var i = 0; i < lengths.length; i++) {
      var payload = { a: author, t: fullText.slice(0, lengths[i]), p: poll, i: images, v: videoUrl };
      var marker = FORWARD_PREFIX + JSON.stringify(payload);
      if (marker.length <= 4000) return marker;
    }
    var minimal = { a: author, t: fullText.slice(0, 1500), p: null, i: [], v: '' };
    var m2 = FORWARD_PREFIX + JSON.stringify(minimal);
    if (m2.length > 4000) {
      minimal.t = fullText.slice(0, 500);
      m2 = FORWARD_PREFIX + JSON.stringify(minimal);
    }
    return m2;
  }

  function forwardMessageHtml(f) {
    var a = f.author || {};
    var html = '<div class="forward-card">' +
      '<p class="forward-label">Пересланная публикация</p>' +
      '<div class="forward-author">' +
        avatarHtml({ nick: a.nick, name: a.name, gender: a.gender, avatar_url: a.avatar_url }, 'sm') +
        '<span class="forward-author-text">' +
          '<span class="forward-name">' + esc(a.name || a.nick || 'Автор') + '</span>' +
          (a.nick ? '<span class="forward-nick">@' + esc(a.nick) + '</span>' : '') +
        '</span>' +
      '</div>';
    if (f.text) html += '<div class="forward-text">' + esc(f.text) + '</div>';
    if (f.poll) {
      html += '<div class="forward-poll"><div class="forward-poll-q">Опрос: ' + esc(f.poll.question) + '</div>';
      for (var pi = 0; pi < f.poll.options.length; pi++) {
        html += '<div class="forward-poll-opt">• ' + esc(f.poll.options[pi]) + '</div>';
      }
      html += '</div>';
    }
    if (f.videoUrl) {
      html += '<video class="forward-video" src="' + esc(f.videoUrl) + '" controls playsinline preload="metadata"></video>';
    }
    if (f.images && f.images.length) {
      html += '<div class="forward-photos count-' + f.images.length + '">';
      for (var i = 0; i < f.images.length; i++) {
        html += '<button type="button" class="forward-photo-btn" data-act="open-photo" data-url="' + esc(f.images[i]) + '" aria-label="Открыть фото"><img src="' + esc(f.images[i]) + '" alt="Фото" loading="lazy"></button>';
      }
      html += '</div>';
    }
    if (!f.text && !f.poll && !f.videoUrl && !(f.images && f.images.length)) {
      html += '<div class="forward-text">Публикация</div>';
    }
    html += '</div>';
    return html;
  }

  function parseMessageReply(raw) {
    var s = String(raw == null ? '' : raw);
    var idx = s.lastIndexOf(MESSAGE_REPLY_MARK);
    if (idx === -1) return { text: s, reply: null };
    var json = s.slice(idx + MESSAGE_REPLY_MARK.length);
    try {
      var data = JSON.parse(json);
      if (!data || typeof data !== 'object' || typeof data.i !== 'string' || !data.i) {
        return { text: s, reply: null };
      }
      return {
        text: s.slice(0, idx),
        reply: {
          id: data.i.slice(0, 64),
          author: typeof data.a === 'string' ? data.a : '',
          text: typeof data.t === 'string' ? data.t : ''
        }
      };
    } catch (e) {
      return { text: s, reply: null };
    }
  }

  function parseChatText(raw) {
    var parsed = parseMessageReply(raw);
    var edited = parseEditedText(parsed.text);
    return { text: edited.text, edited: edited.edited, reply: parsed.reply };
  }

  function applyEditToMessageText(raw, newBody) {
    var s = String(raw == null ? '' : raw);
    var replySuffix = '';
    var idx = s.lastIndexOf(MESSAGE_REPLY_MARK);
    if (idx !== -1) replySuffix = s.slice(idx);
    return EDITED_MARK + String(newBody == null ? '' : newBody) + replySuffix;
  }

  function chatEditTextLimit(group) {
    var rowLimit = group ? 1000 : 4000;
    var prefixLen = group ? (GROUP_MSG_PREFIX.length + EDIT_PREFIX.length) : EDIT_PREFIX.length;
    return rowLimit - prefixLen - 36 - 1;
  }

  function buildReplyMessageText(body, reply, maxLen) {
    var base = String(body == null ? '' : body);
    var limit = Number(maxLen) > 0 ? Number(maxLen) : 4000;
    if (!reply || !reply.messageId) return base.slice(0, limit);
    var payload = {
      i: String(reply.messageId || '').slice(0, 64),
      a: String(reply.author || '').slice(0, 60),
      t: String(reply.snippet || '').slice(0, 140)
    };
    var suffix = MESSAGE_REPLY_MARK + JSON.stringify(payload);
    if (suffix.length >= limit) {
      payload.a = '';
      payload.t = '';
      suffix = MESSAGE_REPLY_MARK + JSON.stringify(payload);
    }
    var room = Math.max(1, limit - suffix.length);
    return base.slice(0, room) + suffix;
  }

  function messageReplyQuoteHtml(reply) {
    if (!reply || !reply.id) return '';
    return '<button type="button" class="bubble-reply" data-act="jump-to-message" data-id="' + esc(reply.id) + '">' +
      '<span class="bubble-reply-author">' + esc(reply.author || 'Сообщение') + '</span>' +
      '<span class="bubble-reply-text">' + esc(reply.text || 'Сообщение') + '</span>' +
    '</button>';
  }

  function replyPreviewSnippet(raw) {
    var preview = messagePreview(raw) || 'Сообщение';
    preview = String(preview).replace(/\s+/g, ' ').trim();
    return preview.slice(0, 140);
  }

  function messagePreview(text) {
    var parsed = parseChatText(text);
    var body = parsed.text;
    if (parsePhotoMessage(body)) return 'Фото';
    var voice = parseVoiceMessage(body);
    if (voice) return 'Голосовое сообщение · ' + formatVoiceDuration(voice.duration);
    var forward = parseForwardMessage(body);
    if (forward) {
      var snippet = forward.text ? forward.text.replace(/\s+/g, ' ').trim().slice(0, 50) : '';
      return 'Пересланная публикация' + (snippet ? ': ' + snippet : '');
    }
    return String(body || '');
  }

  function baseAudioMime(type) {
    var mime = String(type || '').split(';')[0].trim().toLowerCase();
    return mime || 'audio/webm';
  }

  function audioExt(mime) {
    if (/mp4|m4a|aac/.test(mime)) return 'm4a';
    if (/ogg/.test(mime)) return 'ogg';
    if (/mpeg|mp3/.test(mime)) return 'mp3';
    if (/wav/.test(mime)) return 'wav';
    return 'webm';
  }

  function voiceMimeChoice() {
    if (!window.MediaRecorder || typeof MediaRecorder.isTypeSupported !== 'function') return '';
    var list = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/aac'];
    for (var i = 0; i < list.length; i++) {
      try { if (MediaRecorder.isTypeSupported(list[i])) return list[i]; } catch (e) {}
    }
    return '';
  }

  function voiceRecordingSupported() {
    return !!(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function' && window.MediaRecorder);
  }

  function uploadVoice(blob) {
    var mime = baseAudioMime(blob.type);
    var ext = audioExt(mime);
    var name = me.id + '/voice-' + newId().replace(/-/g, '') + '.' + ext;
    return sb.storage.from('social').upload(name, blob, {
      contentType: mime,
      cacheControl: '31536000',
      upsert: false
    }).then(function (res) {
      if (res.error) throw res.error;
      var pub = sb.storage.from('social').getPublicUrl(name);
      return pub.data.publicUrl;
    });
  }

  function updateVoiceTimeText(elapsed) {
    var el = $('chatRecTime');
    if (el) el.textContent = formatVoiceDuration(elapsed) + ' / ' + formatVoiceDuration(VOICE_MAX_SECONDS);
  }

  function updateVoiceUi(recording, sending) {
    var input = $('chatInput');
    var rec = $('chatRecording');
    var mic = $('chatMicBtn');
    var send = document.querySelector('.chat-send');
    var photo = document.querySelector('.chat-photo');
    if (input) input.hidden = !!recording;
    if (rec) rec.hidden = !recording;
    if (photo) photo.hidden = !!recording;
    if (mic) {
      mic.classList.toggle('recording', !!recording);
      mic.disabled = !!sending;
      mic.setAttribute('aria-label', recording ? 'Остановить и отправить' : 'Записать голосовое');
      mic.innerHTML = recording ? ICON.micStop : ICON.mic;
    }
    if (send) send.hidden = !!recording;
    if (recording) updateVoiceTimeText(0);
  }

  function stopVoiceTimer() {
    if (voiceTimer) {
      clearInterval(voiceTimer);
      voiceTimer = null;
    }
  }

  function startVoiceTimer() {
    stopVoiceTimer();
    updateVoiceTimeText(0);
    voiceTimer = setInterval(function () {
      var elapsed = (Date.now() - voiceStartedAt) / 1000;
      updateVoiceTimeText(Math.min(VOICE_MAX_SECONDS, elapsed));
      if (elapsed >= VOICE_MAX_SECONDS) stopVoiceRecording();
    }, 250);
  }

  function stopVoiceTracks() {
    if (voiceStream) {
      try { voiceStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      voiceStream = null;
    }
  }

  function cancelVoiceRecording() {
    stopVoiceTimer();
    var rec = voiceRecorder;
    voiceRecorder = null;
    voiceStarting = false;
    voiceStartedGroup = false;
    voiceStartedConv = null;
    voiceStartedReply = null;
    if (rec) {
      rec.onstop = null;
      rec.ondataavailable = null;
      rec.onerror = null;
      try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {}
    }
    stopVoiceTracks();
    voiceChunks = [];
    state.voiceRecording = false;
    updateVoiceUi(false, !!state.voiceSending);
  }

  function stopVoiceRecording() {
    if (!voiceRecorder) return;
    if (voiceRecorder.state === 'inactive') { handleVoiceStop(); return; }
    try {
      voiceRecorder.stop();
    } catch (e) {
      handleVoiceStop();
    }
  }

  function handleVoiceStop() {
    var rec = voiceRecorder;
    var elapsed = (Date.now() - voiceStartedAt) / 1000;
    var mime = (rec && rec.mimeType) || voiceMimeChoice() || 'audio/webm';
    var blob = new Blob(voiceChunks, { type: baseAudioMime(mime) });
    var convId = voiceStartedConv;
    var isGroup = voiceStartedGroup;
    var reply = voiceStartedReply;
    voiceStartedGroup = false;
    voiceStartedReply = null;
    stopVoiceTimer();
    voiceRecorder = null;
    voiceChunks = [];
    voiceStarting = false;
    stopVoiceTracks();
    state.voiceRecording = false;
    if (!blob.size || elapsed < 0.4) {
      updateVoiceUi(false, false);
      toast('Слишком короткая запись');
      return;
    }
    var duration = Math.max(1, Math.min(VOICE_MAX_SECONDS, Math.round(elapsed)));
    sendVoiceMessage(blob, duration, convId, isGroup, reply);
  }

  function startVoiceRecording() {
    var targetId = state.view === 'group' ? state.activeGroupId : state.activeChatId;
    var targetGroup = state.view === 'group';
    if (state.voiceRecording || state.voiceSending || voiceStarting || !targetId) return;
    if (!voiceRecordingSupported()) {
      toast('Запись с микрофона не поддерживается');
      return;
    }
    voiceStarting = true;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      voiceStream = stream;
      var sameView = targetGroup
        ? (state.view === 'group' && state.activeGroupId === targetId)
        : (state.view === 'chat' && state.activeChatId === targetId);
      if (!voiceStarting || !sameView) {
        voiceStarting = false;
        stopVoiceTracks();
        updateVoiceUi(false, !!state.voiceSending);
        return;
      }
      var mime = voiceMimeChoice();
      var recorder = null;
      try {
        recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      } catch (e) {
        try { recorder = new MediaRecorder(stream); } catch (e2) {
          voiceStarting = false;
          stopVoiceTracks();
          toast('Запись с микрофона не поддерживается');
          return;
        }
      }
      voiceRecorder = recorder;
      voiceChunks = [];
      voiceStartedAt = Date.now();
      voiceStartedConv = state.view === 'group' ? state.activeGroupId : state.activeChatId;
      voiceStartedGroup = state.view === 'group';
      voiceStartedReply = activeChatReply();
      recorder.ondataavailable = function (ev) {
        if (ev.data && ev.data.size) voiceChunks.push(ev.data);
      };
      recorder.onstop = function () { handleVoiceStop(); };
      recorder.onerror = function () {
        cancelVoiceRecording();
        toast('Не удалось записать голосовое');
      };
      try {
        recorder.start();
      } catch (e3) {
        cancelVoiceRecording();
        toast('Не удалось начать запись');
        return;
      }
      voiceStarting = false;
      state.voiceRecording = true;
      updateVoiceUi(true, false);
      startVoiceTimer();
    }).catch(function (err) {
      voiceStarting = false;
      var name = err && err.name ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') toast('Разрешите доступ к микрофону');
      else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') toast('Микрофон не найден');
      else toast('Не удалось начать запись');
    });
  }

  function toggleVoiceRecording() {
    if (state.voiceSending || voiceStarting) return;
    if (state.voiceRecording) stopVoiceRecording();
    else startVoiceRecording();
  }

  function sendVoiceMessage(blob, duration, convId, isGroup, reply) {
    if (!me || !convId) return;
    state.voiceSending = true;
    updateVoiceUi(false, true);
    uploadVoice(blob).then(function (url) {
      var marker = VOICE_PREFIX + duration + '|' + url;
      if (isGroup) {
        return sb.from('social_comments')
          .insert({ post_id: convId, author_id: me.id, text: GROUP_MSG_PREFIX + buildReplyMessageText(marker, reply, GROUP_TEXT_MAX) })
          .select('id, post_id, author_id, text, created_at')
          .single();
      }
      return sb.from('social_messages')
        .insert({ conversation_id: convId, sender_id: me.id, text: buildReplyMessageText(marker, reply, 4000) })
        .select('id, conversation_id, sender_id, text, created_at, read_at')
        .single();
    }).then(function (res) {
      state.voiceSending = false;
      updateVoiceUi(false, false);
      if (res && res.error) {
        var msg = res.error.message || '';
        toast(/row-level security/i.test(msg) ? 'Пользователь ограничил личные сообщения' : 'Не удалось отправить голосовое');
        return;
      }
      if (!res || !res.data) return;
      trackGoal('community_message');
      if (isGroup) {
        if (state.view !== 'group' || state.activeGroupId !== convId) return;
        if (reply) clearChatReply(reply);
        loadGroupMessages(false);
        scrollChatToBottom();
        return;
      }
      if (state.view !== 'chat' || state.activeChatId !== convId) return;
      if (reply) clearChatReply(reply);
      state.messages.push(res.data);
      renderChatMessages();
      scrollChatToBottom();
      loadMessages(false);
    }).catch(function () {
      state.voiceSending = false;
      updateVoiceUi(false, false);
      toast('Не удалось отправить голосовое');
    });
  }

  function isVoicePlaying(id) {
    return !!(voiceAudio && voiceAudioId === id && !voiceAudio.paused && !voiceAudio.ended);
  }

  function voicePlayButton(id, voice) {
    var playing = isVoicePlaying(id);
    return '<button type="button" class="voice-play' + (playing ? ' playing' : '') + '" data-act="play-voice" data-id="' + esc(id) + '" data-src="' + esc(voice.url) + '" aria-label="' + (playing ? 'Пауза' : 'Воспроизвести') + '">' + (playing ? ICON.pause : ICON.play) + '</button>';
  }

  function updateVoiceBtn(id, playing) {
    var btn = document.querySelector('[data-act="play-voice"][data-id="' + id + '"]');
    if (!btn) return;
    btn.classList.toggle('playing', !!playing);
    btn.innerHTML = playing ? ICON.pause : ICON.play;
    btn.setAttribute('aria-label', playing ? 'Пауза' : 'Воспроизвести');
  }

  function stopVoicePlayback() {
    if (!voiceAudio) return;
    var audio = voiceAudio;
    var id = voiceAudioId;
    voiceAudio = null;
    voiceAudioId = null;
    audio.onplay = null;
    audio.onpause = null;
    audio.onended = null;
    audio.onerror = null;
    try { audio.pause(); audio.currentTime = 0; } catch (e) {}
    if (id) updateVoiceBtn(id, false);
  }

  function toggleVoicePlayback(btn) {
    var id = btn.getAttribute('data-id');
    var src = btn.getAttribute('data-src');
    if (!id || !src) return;
    if (voiceAudio && voiceAudioId === id) {
      if (voiceAudio.paused || voiceAudio.ended) {
        if (voiceAudio.ended) { try { voiceAudio.currentTime = 0; } catch (e) {} }
        var p = voiceAudio.play();
        if (p && p.catch) p.catch(function () { toast('Не удалось воспроизвести'); });
      } else {
        voiceAudio.pause();
      }
      return;
    }
    stopVoicePlayback();
    var audio = new Audio(src);
    voiceAudio = audio;
    voiceAudioId = id;
    audio.onplay = function () { updateVoiceBtn(id, true); };
    audio.onpause = function () { updateVoiceBtn(id, false); };
    audio.onended = function () {
      voiceAudio = null;
      voiceAudioId = null;
      updateVoiceBtn(id, false);
    };
    audio.onerror = function () {
      voiceAudio = null;
      voiceAudioId = null;
      updateVoiceBtn(id, false);
      toast('Не удалось воспроизвести голосовое');
    };
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () {
      voiceAudio = null;
      voiceAudioId = null;
      updateVoiceBtn(id, false);
    });
  }

  function parseReactionMessage(text) {
    var s = String(text || '');
    if (s.indexOf(REACTION_PREFIX) !== 0) return null;
    var rest = s.slice(REACTION_PREFIX.length);
    var sep = rest.indexOf('|');
    if (sep < 1) return null;
    var targetId = rest.slice(0, sep);
    var emoji = rest.slice(sep + 1);
    if (!targetId || !emoji) return null;
    return { targetId: targetId, emoji: emoji };
  }

  function myReactionFor(messageId) {
    var list = currentReactions()[messageId] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].userId === me.id) return list[i];
    }
    return null;
  }

  function activeChatReply() {
    var r = state.chatReply;
    if (!r) return null;
    if (state.view === 'chat' && r.scope === 'chat' && r.chatId === state.activeChatId) return r;
    if (state.view === 'group' && r.scope === 'group' && r.chatId === state.activeGroupId) return r;
    return null;
  }

  function replyTargetInfo(messageId) {
    if (!me || !messageId) return null;
    if (state.view === 'group') {
      for (var i = 0; i < state.groupMessages.length; i++) {
        var gm = state.groupMessages[i];
        if (gm.id !== messageId) continue;
        var sender = gm.sender || {};
        var gAuthor = gm.senderId === me.id ? (me.name || me.nick || 'Вы') : (sender.name || sender.nick || 'Пользователь');
        return {
          scope: 'group',
          chatId: state.activeGroupId,
          messageId: gm.id,
          author: gAuthor,
          snippet: replyPreviewSnippet(gm.text)
        };
      }
      return null;
    }
    for (var j = 0; j < state.messages.length; j++) {
      var m = state.messages[j];
      if (m.id !== messageId) continue;
      var other = state.chatOther || {};
      var author = m.sender_id === me.id ? (me.name || me.nick || 'Вы') : (other.name || other.nick || 'Пользователь');
      return {
        scope: 'chat',
        chatId: state.activeChatId,
        messageId: m.id,
        author: author,
        snippet: replyPreviewSnippet(m.text)
      };
    }
    return null;
  }

  function chatReplyBarHtml() {
    var r = activeChatReply();
    if (!r) return '';
    return '<div class="chat-reply-bar" id="chatReplyBar">' +
      '<div class="chat-reply-quote">' +
        '<span class="chat-reply-label">Ответ: ' + esc(r.author || 'Пользователь') + '</span>' +
        '<span class="chat-reply-snippet">' + esc(r.snippet || 'Сообщение') + '</span>' +
      '</div>' +
      '<button type="button" class="icon-btn plain chat-reply-cancel" data-act="cancel-message-reply" aria-label="Отменить ответ">×</button>' +
    '</div>';
  }

  function syncChatReplyUi() {
    var composer = document.querySelector('.chat-composer');
    if (!composer) return;
    var view = $('socialView');
    var reply = activeChatReply();
    if (view) view.classList.toggle('chat-reply-open', !!reply);
    var existing = $('chatReplyBar');
    if (!reply) {
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
      return;
    }
    var html = chatReplyBarHtml();
    var holder = document.createElement('div');
    holder.innerHTML = html;
    var bar = holder.firstChild;
    if (!bar) return;
    if (existing && existing.parentNode) existing.parentNode.replaceChild(bar, existing);
    else composer.insertBefore(bar, composer.firstChild);
    var input = $('chatInput');
    if (input && !input.hidden) {
      try { input.focus(); } catch (e) {}
    }
  }

  function startMessageReply(messageId) {
    if (!me || !messageId) return;
    var info = replyTargetInfo(messageId);
    if (!info) return;
    state.chatReply = info;
    closeSheet();
    syncChatReplyUi();
  }

  function cancelMessageReply() {
    if (!state.chatReply) return;
    state.chatReply = null;
    syncChatReplyUi();
    var input = $('chatInput');
    if (input && !input.hidden) {
      try { input.focus(); } catch (e) {}
    }
  }

  function clearChatReply(reply) {
    if (!reply) return;
    var current = state.chatReply;
    if (!current) return;
    if (current.scope === reply.scope && current.chatId === reply.chatId && current.messageId === reply.messageId) {
      state.chatReply = null;
      syncChatReplyUi();
    }
  }

  function findChatMessageById(messageId) {
    if (!messageId) return null;
    var list = state.view === 'group' ? state.groupMessages : state.messages;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === messageId) return list[i];
    }
    return null;
  }

  function isOwnChatMessage(messageId) {
    var m = findChatMessageById(messageId);
    if (!m || !me) return false;
    if (state.view === 'group') return m.senderId === me.id;
    return m.sender_id === me.id;
  }

  function isEditableChatMessage(messageId) {
    if (!me || !messageId || !isOwnChatMessage(messageId)) return false;
    var m = findChatMessageById(messageId);
    if (!m) return false;
    var body = parseChatText(m.text).text;
    if (parseVoiceMessage(body) || parsePhotoMessage(body) || parseForwardMessage(body)) return false;
    return true;
  }

  function chatMessageCopyText(messageId) {
    if (!me || !messageId) return '';
    var m = findChatMessageById(messageId);
    if (!m) return '';
    var parsed = parseChatText(m.text);
    var body = parsed.text;
    if (parseVoiceMessage(body)) return '';
    var forward = parseForwardMessage(body);
    var text = '';
    if (forward) {
      text = forward.text || (forward.poll ? forward.poll.question : '');
    } else if (!parsePhotoMessage(body)) {
      text = body;
    }
    if (parsed.reply) {
      var quote = 'В ответ на сообщение' + (parsed.reply.author ? ' (' + parsed.reply.author + ')' : '') + ':';
      if (parsed.reply.text) quote += ' ' + parsed.reply.text;
      text = quote + (text ? '\n\n' + text : '');
    }
    return String(text || '').trim();
  }

  function bubbleTimeHtml(iso, edited) {
    return '<div class="bubble-time">' +
      (edited ? '<span class="edited-mark">изменено</span> · ' : '') +
      esc(chatTime(iso)) +
    '</div>';
  }

  function chatPhotoHtml(urls) {
    var list = Array.isArray(urls) ? urls.slice(0, MAX_CHAT_PHOTOS) : [urls];
    list = list.filter(function (u) { return typeof u === 'string' && /^https?:\/\//i.test(u); });
    if (!list.length) return '';
    if (list.length === 1) {
      return '<div class="chat-photo-wrap" data-act="open-photo" data-url="' + esc(list[0]) + '" data-urls="' + esc(list[0]) + '" data-index="0" role="button" tabindex="0" aria-label="Открыть фото">' +
        '<img class="chat-photo-img" src="' + esc(list[0]) + '" alt="Фото" loading="lazy">' +
      '</div>';
    }
    var joined = list.join('|');
    var html = '<div class="chat-photo-grid count-' + list.length + '">';
    for (var i = 0; i < list.length; i++) {
      html += '<div class="chat-photo-cell" data-act="open-photo" data-url="' + esc(list[i]) + '" data-urls="' + esc(joined) + '" data-index="' + i + '" role="button" tabindex="0" aria-label="Открыть фото ' + (i + 1) + '">' +
        '<img src="' + esc(list[i]) + '" alt="Фото" loading="lazy">' +
      '</div>';
    }
    html += '</div>';
    return html;
  }

  function scrollToChatDivider(messageId) {
    var box = $('chatMessages');
    if (!box || !messageId) { scrollChatToBottom(); return; }
    var el = box.querySelector('[data-divider-msg="' + messageId + '"]');
    if (!el) { scrollChatToBottom(); return; }
    var top = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - 96;
    window.scrollTo(0, Math.max(0, top));
  }

  function readChatDrafts() {
    try {
      var map = JSON.parse(localStorage.getItem(CHAT_DRAFTS_KEY) || '{}');
      return map && typeof map === 'object' ? map : {};
    } catch (e) {
      return {};
    }
  }

  function chatDraftKey(group, id) {
    return (me ? me.id : 'anon') + ':' + (group ? 'g' : 'c') + ':' + id;
  }

  function getChatDraft(group, id) {
    if (!id) return '';
    var map = readChatDrafts();
    var value = map[chatDraftKey(group, id)];
    return typeof value === 'string' ? value : '';
  }

  function saveChatDraft(group, id, text) {
    if (!me || !id) return;
    var map = readChatDrafts();
    var key = chatDraftKey(group, id);
    var value = String(text == null ? '' : text);
    if (!value.trim()) {
      if (!map[key]) return;
      delete map[key];
    } else {
      map[key] = value;
    }
    try { localStorage.setItem(CHAT_DRAFTS_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function clearChatDraft(group, id) {
    if (!id) return;
    saveChatDraft(group, id, '');
    var note = $('chatDraftNote');
    if (note) note.hidden = true;
  }

  function parsePinMarker(text) {
    var s = String(text || '');
    if (s.indexOf(UNPIN_MSG_PREFIX) === 0) return { unpin: true };
    if (s.indexOf(PIN_MSG_PREFIX) !== 0) return null;
    try {
      var d = JSON.parse(s.slice(PIN_MSG_PREFIX.length));
      if (!d || typeof d !== 'object' || typeof d.i !== 'string' || !isCommentUuid(d.i)) return null;
      return {
        messageId: d.i,
        authorId: typeof d.o === 'string' ? d.o.slice(0, 64) : '',
        author: typeof d.a === 'string' ? d.a.slice(0, 60) : '',
        text: typeof d.t === 'string' ? d.t.slice(0, 140) : ''
      };
    } catch (e) {
      return null;
    }
  }

  function latestPinMarker(markers) {
    if (!markers || !markers.length) return null;
    var sorted = markers.slice().sort(function (a, b) {
      return (new Date(a.row.created_at).getTime() || 0) - (new Date(b.row.created_at).getTime() || 0);
    });
    var latest = null;
    for (var i = 0; i < sorted.length; i++) latest = sorted[i].pin;
    if (!latest || latest.unpin) return null;
    return latest;
  }

  function currentPinned() {
    if (state.view === 'group') {
      return groupPinned && groupPinned.groupId === state.activeGroupId ? groupPinned : null;
    }
    return chatPinned && chatPinned.chatId === state.activeChatId ? chatPinned : null;
  }

  function canManagePin(pin) {
    if (!me || !pin) return false;
    if (state.view !== 'group') return true;
    var creatorId = state.activeGroup && state.activeGroup.creatorId ? state.activeGroup.creatorId : '';
    return creatorId === me.id || pin.authorId === me.id;
  }

  function canPinMessage(messageId) {
    if (!me || !messageId) return false;
    if (!findChatMessageById(messageId)) return false;
    if (state.view !== 'group') return true;
    var creatorId = state.activeGroup && state.activeGroup.creatorId ? state.activeGroup.creatorId : '';
    return creatorId === me.id || isOwnChatMessage(messageId);
  }

  function pinnedDisplayText(pin) {
    if (!pin) return '';
    var m = findChatMessageById(pin.messageId);
    if (m) return messagePreview(m.text) || 'Сообщение';
    return pin.text || 'Сообщение';
  }

  function pinnedBarHtml() {
    var pin = currentPinned();
    if (!pin) return '';
    var author = pin.author || '';
    var m = findChatMessageById(pin.messageId);
    if (m) {
      if (state.view === 'group') {
        var s = m.sender || {};
        author = m.senderId === me.id ? (me.name || me.nick || 'Вы') : (s.name || s.nick || author || 'Пользователь');
      } else {
        var other = state.chatOther || {};
        author = m.sender_id === me.id ? (me.name || me.nick || 'Вы') : (other.name || other.nick || author || 'Пользователь');
      }
    }
    var html = '<button type="button" class="chat-pinned-main" data-act="jump-to-pinned">' +
      '<span class="chat-pinned-icon">' + ICON.pin + '</span>' +
      '<span class="chat-pinned-text">' +
        '<span class="chat-pinned-label">Закреплено' + (author ? ' · ' + esc(author) : '') + '</span>' +
        '<span class="chat-pinned-snippet">' + esc(previewText(pinnedDisplayText(pin), 120)) + '</span>' +
      '</span>' +
    '</button>';
    if (canManagePin(pin)) {
      html += '<button type="button" class="icon-btn plain chat-pinned-close" data-act="unpin-message" aria-label="Открепить сообщение">✕</button>';
    }
    return html;
  }

  function updatePinnedBar() {
    var bar = $('chatPinnedBar');
    if (!bar) return;
    var pin = currentPinned();
    bar.innerHTML = pinnedBarHtml();
    bar.hidden = !pin;
  }

  function chatPinSnapshot(messageId) {
    var m = findChatMessageById(messageId);
    if (!m || !me) return null;
    var group = state.view === 'group';
    var authorId = '';
    var authorName = '';
    if (group) {
      authorId = m.senderId || '';
      if (authorId === me.id) authorName = me.name || me.nick || 'Вы';
      else {
        var s = m.sender || {};
        authorName = s.name || s.nick || 'Участник';
      }
    } else {
      authorId = m.sender_id || '';
      if (authorId === me.id) authorName = me.name || me.nick || 'Вы';
      else {
        var o = state.chatOther || {};
        authorName = o.name || o.nick || 'Пользователь';
      }
    }
    return {
      i: messageId,
      o: String(authorId || '').slice(0, 64),
      a: String(authorName || '').slice(0, 60),
      t: String(messagePreview(m.text) || 'Сообщение').replace(/\s+/g, ' ').trim().slice(0, 140)
    };
  }

  function pinChatMessage(messageId) {
    if (!me || !messageId || pinMessageBusy) return;
    if (!canPinMessage(messageId)) { toast('Нельзя закрепить это сообщение'); return; }
    var group = state.view === 'group';
    var scopeId = group ? state.activeGroupId : state.activeChatId;
    if (!scopeId) return;
    var snap = chatPinSnapshot(messageId);
    if (!snap) return;
    pinMessageBusy = true;
    var marker = PIN_MSG_PREFIX + JSON.stringify(snap);
    var req = group
      ? sb.from('social_comments').insert({ post_id: scopeId, author_id: me.id, text: GROUP_MSG_PREFIX + marker })
      : sb.from('social_messages').insert({ conversation_id: scopeId, sender_id: me.id, text: marker });
    req.then(function (res) {
      pinMessageBusy = false;
      if (res && res.error) { toast('Не удалось закрепить сообщение'); return; }
      var nextPin = { messageId: snap.i, authorId: snap.o, author: snap.a, text: snap.t };
      if (group) {
        if (state.view === 'group' && state.activeGroupId === scopeId) {
          nextPin.groupId = scopeId;
          groupPinned = nextPin;
          updatePinnedBar();
          loadGroupMessages(false);
        }
      } else if (state.view === 'chat' && state.activeChatId === scopeId) {
        nextPin.chatId = scopeId;
        chatPinned = nextPin;
        updatePinnedBar();
        loadMessages(false);
      }
      closeSheet();
      toast('Сообщение закреплено');
    }).catch(function () {
      pinMessageBusy = false;
      toast('Нет связи с сервером');
    });
  }

  function unpinChatMessage() {
    if (!me || pinMessageBusy) return;
    var group = state.view === 'group';
    var scopeId = group ? state.activeGroupId : state.activeChatId;
    if (!scopeId) return;
    var pin = currentPinned();
    if (pin && !canManagePin(pin)) { toast('Снять закрепление может создатель группы или автор сообщения'); return; }
    pinMessageBusy = true;
    var marker = group ? (GROUP_MSG_PREFIX + UNPIN_MSG_PREFIX) : UNPIN_MSG_PREFIX;
    var req = group
      ? sb.from('social_comments').insert({ post_id: scopeId, author_id: me.id, text: marker })
      : sb.from('social_messages').insert({ conversation_id: scopeId, sender_id: me.id, text: marker });
    req.then(function (res) {
      pinMessageBusy = false;
      if (res && res.error) { toast('Не удалось снять закрепление'); return; }
      if (group) {
        if (state.view === 'group' && state.activeGroupId === scopeId) {
          groupPinned = null;
          updatePinnedBar();
          loadGroupMessages(false);
        }
      } else if (state.view === 'chat' && state.activeChatId === scopeId) {
        chatPinned = null;
        updatePinnedBar();
        loadMessages(false);
      }
      closeSheet();
      toast('Закрепление снято');
    }).catch(function () {
      pinMessageBusy = false;
      toast('Нет связи с сервером');
    });
  }

  function jumpToPinnedMessage() {
    var pin = currentPinned();
    if (!pin) return;
    if (focusChatMessage(pin.messageId)) return;
    if (state.view === 'group') {
      var gid = state.activeGroupId;
      if (!gid) return;
      sb.from('social_comments')
        .select('id, post_id, author_id, text, created_at, social_profiles!social_comments_author_id_fkey(nick, name, gender, avatar_url)')
        .eq('id', pin.messageId)
        .eq('post_id', gid)
        .maybeSingle()
        .then(function (res) {
          if (!res || res.error || !res.data || state.view !== 'group' || state.activeGroupId !== gid) return;
          var parsedRow = parseGroupComments([res.data], gid);
          if (!parsedRow.messages || !parsedRow.messages.length) return;
          var msg = parsedRow.messages[0];
          var exists = false;
          for (var i = 0; i < state.groupMessages.length; i++) {
            if (state.groupMessages[i].id === msg.id) { exists = true; break; }
          }
          if (!exists) state.groupMessages.push(msg);
          state.groupMessages.sort(function (a, b) {
            return (new Date(a.createdAt).getTime() || 0) - (new Date(b.createdAt).getTime() || 0);
          });
          renderChatMessages();
          focusChatMessage(msg.id);
        }).catch(function () {});
      return;
    }
    var cid = state.activeChatId;
    if (!cid) return;
    sb.from('social_messages')
      .select('id, conversation_id, sender_id, text, created_at, read_at')
      .eq('id', pin.messageId)
      .eq('conversation_id', cid)
      .maybeSingle()
      .then(function (res) {
        if (!res || res.error || !res.data || state.view !== 'chat' || state.activeChatId !== cid) return;
        var row = res.data;
        var exists = false;
        for (var i = 0; i < state.messages.length; i++) {
          if (state.messages[i].id === row.id) { exists = true; break; }
        }
        if (!exists) state.messages.push(row);
        state.messages.sort(function (a, b) {
          return (new Date(a.created_at).getTime() || 0) - (new Date(b.created_at).getTime() || 0);
        });
        renderChatMessages();
        focusChatMessage(row.id);
      }).catch(function () {});
  }

  function chatMessageSearchText(m) {
    if (!m || !m.text) return '';
    var parsed = parseChatText(m.text);
    var body = parsed.text;
    var parts = [];
    if (parsed.reply) {
      if (parsed.reply.author) parts.push(parsed.reply.author);
      if (parsed.reply.text) parts.push(parsed.reply.text);
    }
    var voice = parseVoiceMessage(body);
    var photo = voice ? null : parsePhotoMessage(body);
    var forward = (voice || photo) ? null : parseForwardMessage(body);
    if (voice) {
      parts.push('голосовое сообщение ' + formatVoiceDuration(voice.duration));
    } else if (photo) {
      parts.push('фото');
    } else if (forward) {
      parts.push(forward.text || '');
      if (forward.poll) {
        parts.push(forward.poll.question || '');
        if (forward.poll.options && forward.poll.options.length) parts.push(forward.poll.options.join(' '));
      }
    } else {
      parts.push(body);
    }
    return parts.join(' ').replace(/\[\[[^\]]*\]\]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function computeChatSearchMatches() {
    var q = String(chatSearchQuery || '').trim().toLowerCase();
    var list = state.view === 'group' ? state.groupMessages : state.messages;
    var out = [];
    if (!q) return out;
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (!m || !m.id) continue;
      if (chatMessageSearchText(m).indexOf(q) !== -1) out.push(m.id);
    }
    return out;
  }

  function chatSearchCountText() {
    if (!chatSearchOpen) return '';
    if (!String(chatSearchQuery || '').trim()) return '';
    if (!chatSearchMatches.length) return 'Ничего не найдено';
    var pos = chatSearchIndex >= 0 ? chatSearchIndex + 1 : 0;
    return pos + ' / ' + chatSearchMatches.length;
  }

  function updateChatSearchUi() {
    var count = $('chatSearchCount');
    if (count) count.textContent = chatSearchCountText();
    var prev = document.querySelector('[data-act="chat-search-prev"]');
    var next = document.querySelector('[data-act="chat-search-next"]');
    var has = chatSearchMatches.length > 0;
    if (prev) prev.disabled = !has;
    if (next) next.disabled = !has;
    var btn = document.querySelector('.chat-search-btn');
    if (btn) btn.classList.toggle('active', !!chatSearchOpen);
  }

  function runChatSearch(jumpToLast) {
    chatSearchMatches = computeChatSearchMatches();
    if (!chatSearchMatches.length) {
      chatSearchIndex = -1;
    } else if (jumpToLast) {
      chatSearchIndex = chatSearchMatches.length - 1;
      focusChatMessage(chatSearchMatches[chatSearchIndex]);
    } else if (chatSearchIndex < 0 || chatSearchIndex >= chatSearchMatches.length) {
      chatSearchIndex = chatSearchMatches.length - 1;
    }
    updateChatSearchUi();
  }

  function refreshChatSearch() {
    if (!chatSearchOpen) return;
    var currentId = chatSearchIndex >= 0 && chatSearchMatches[chatSearchIndex] ? chatSearchMatches[chatSearchIndex] : '';
    var matches = computeChatSearchMatches();
    chatSearchMatches = matches;
    if (!matches.length) {
      chatSearchIndex = -1;
    } else if (currentId && matches.indexOf(currentId) !== -1) {
      chatSearchIndex = matches.indexOf(currentId);
    } else {
      chatSearchIndex = matches.length - 1;
    }
    updateChatSearchUi();
  }

  function stepChatSearch(delta) {
    if (!chatSearchMatches.length) return;
    var next = chatSearchIndex + delta;
    if (next < 0) next = chatSearchMatches.length - 1;
    if (next >= chatSearchMatches.length) next = 0;
    chatSearchIndex = next;
    focusChatMessage(chatSearchMatches[chatSearchIndex]);
    updateChatSearchUi();
  }

  function resetChatSearchState() {
    chatSearchOpen = false;
    chatSearchQuery = '';
    chatSearchMatches = [];
    chatSearchIndex = -1;
  }

  function openChatSearch() {
    if (!me) return;
    chatSearchOpen = true;
    var bar = $('chatSearchBar');
    if (bar) bar.hidden = false;
    var input = $('chatSearchInput');
    if (input) {
      input.value = chatSearchQuery || '';
      setTimeout(function () {
        try { input.focus(); } catch (e) {}
      }, 60);
    }
    updateChatSearchUi();
  }

  function closeChatSearch() {
    chatSearchOpen = false;
    chatSearchQuery = '';
    chatSearchMatches = [];
    chatSearchIndex = -1;
    var bar = $('chatSearchBar');
    if (bar) bar.hidden = true;
    var input = $('chatSearchInput');
    if (input) input.value = '';
    var focused = document.querySelectorAll('#chatMessages .msg-focus');
    for (var i = 0; i < focused.length; i++) focused[i].classList.remove('msg-focus');
    updateChatSearchUi();
  }

  function toggleChatSearch() {
    if (chatSearchOpen) closeChatSearch();
    else openChatSearch();
  }

  function chatSearchBarHtml() {
    var hasMatches = chatSearchMatches.length > 0;
    return '<div class="chat-search-bar" id="chatSearchBar"' + (chatSearchOpen ? '' : ' hidden') + '>' +
      '<input class="social-input chat-search-input" id="chatSearchInput" type="search" placeholder="Поиск в чате" value="' + esc(chatSearchQuery) + '" autocomplete="off">' +
      '<span class="chat-search-count" id="chatSearchCount">' + esc(chatSearchCountText()) + '</span>' +
      '<button type="button" class="icon-btn plain chat-search-nav" data-act="chat-search-prev" aria-label="Предыдущее совпадение"' + (hasMatches ? '' : ' disabled') + '>↑</button>' +
      '<button type="button" class="icon-btn plain chat-search-nav" data-act="chat-search-next" aria-label="Следующее совпадение"' + (hasMatches ? '' : ' disabled') + '>↓</button>' +
      '<button type="button" class="icon-btn plain chat-search-close" data-act="chat-search-close" aria-label="Закрыть поиск">✕</button>' +
    '</div>';
  }

  function openReactionPicker(messageId) {
    if (!me || !messageId) return;
    var mine = myReactionFor(messageId);
    var own = isOwnChatMessage(messageId);
    var editable = isEditableChatMessage(messageId);
    var copyPayload = chatMessageCopyText(messageId);
    var pin = currentPinned();
    var html = '<div class="msg-menu">' +
      '<div class="reaction-picker">';
    for (var i = 0; i < REACTION_EMOJIS.length; i++) {
      var e = REACTION_EMOJIS[i];
      html += '<button type="button" class="reaction-option' + (mine && mine.emoji === e ? ' selected' : '') + '" data-act="react-message" data-id="' + esc(messageId) + '" data-emoji="' + esc(e) + '">' + e + '</button>';
    }
    html += '</div>' +
      '<button type="button" class="msg-menu-item" data-act="reply-message" data-id="' + esc(messageId) + '">' + ICON.reply + '<span>Ответить</span></button>';
    if (editable) {
      html += '<button type="button" class="msg-menu-item" data-act="edit-message" data-id="' + esc(messageId) + '">' + ICON.edit + '<span>Изменить</span></button>';
    }
    if (copyPayload) {
      html += '<button type="button" class="msg-menu-item" data-act="copy-message" data-id="' + esc(messageId) + '">' + ICON.copy + '<span>Копировать</span></button>';
    }
    if (pin && pin.messageId === messageId) {
      if (canManagePin(pin)) {
        html += '<button type="button" class="msg-menu-item" data-act="unpin-message">' + ICON.pin + '<span>Открепить</span></button>';
      }
    } else if (canPinMessage(messageId)) {
      html += '<button type="button" class="msg-menu-item" data-act="pin-message" data-id="' + esc(messageId) + '">' + ICON.pin + '<span>Закрепить</span></button>';
    }
    if (!own) {
      html += '<button type="button" class="msg-menu-item" data-act="report-message" data-id="' + esc(messageId) + '">' + ICON.flag + '<span>Пожаловаться</span></button>';
    }
    if (own) {
      html += '<button type="button" class="msg-menu-item msg-menu-delete" data-act="ask-delete-message" data-id="' + esc(messageId) + '">' + ICON.trash + '<span>Удалить</span></button>';
    }
    html += '</div>' +
      '<p class="hint" style="padding:6px 0 0">Нажмите на свою реакцию, чтобы убрать её.</p>';
    openSheet('Сообщение', html);
  }

  function openDeleteMessageSheet(messageId) {
    if (!me || !messageId || !isOwnChatMessage(messageId)) return;
    var html = '<div class="form-stack">' +
      '<p class="hint" style="padding:0">Удалить сообщение? Оно исчезнет у всех участников чата.</p>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="confirm-delete-message" data-id="' + esc(messageId) + '">Удалить</button>' +
        '<button type="button" class="btn small" data-act="cancel-delete-message">Отмена</button>' +
      '</div>' +
    '</div>';
    openSheet('Удалить сообщение', html);
  }

  function openEditMessageSheet(messageId) {
    if (!me || !messageId || !isEditableChatMessage(messageId)) return;
    var m = findChatMessageById(messageId);
    if (!m) return;
    var parsed = parseChatText(m.text);
    var max = chatEditTextLimit(state.view === 'group');
    var html = '<div class="form-stack">' +
      '<textarea class="social-input chat-edit-textarea" id="editMessageText" rows="3" maxlength="' + max + '" placeholder="Текст сообщения">' + esc(parsed.text) + '</textarea>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="save-message-edit" data-id="' + esc(messageId) + '">Сохранить</button>' +
        '<button type="button" class="btn small" data-act="cancel-message-edit">Отмена</button>' +
      '</div>' +
    '</div>';
    openSheet('Изменить сообщение', html);
    setTimeout(function () {
      var ta = $('editMessageText');
      if (ta) { try { ta.focus(); } catch (e) {} }
    }, 60);
  }

  function saveMessageEdit(messageId) {
    if (!me || !messageId || editMessageBusy) return;
    var m = findChatMessageById(messageId);
    if (!m || !isEditableChatMessage(messageId)) return;
    var ta = $('editMessageText');
    var text = ta ? String(ta.value || '').trim() : '';
    if (!text) { toast('Введите текст сообщения'); return; }
    var group = state.view === 'group';
    var scopeId = group ? state.activeGroupId : state.activeChatId;
    if (!scopeId) return;
    var max = chatEditTextLimit(group);
    if (text.length > max) text = text.slice(0, max);
    var parsed = parseChatText(m.text);
    if (text === parsed.text) { closeSheet(); return; }
    var oldText = m.text;
    editMessageBusy = true;
    var req;
    if (group) {
      req = sb.from('social_comments')
        .insert({ post_id: scopeId, author_id: me.id, text: GROUP_MSG_PREFIX + EDIT_PREFIX + messageId + '|' + text })
        .select('id, post_id, author_id, text, created_at')
        .single();
    } else {
      req = sb.from('social_messages')
        .insert({ conversation_id: scopeId, sender_id: me.id, text: EDIT_PREFIX + messageId + '|' + text })
        .select('id, conversation_id, sender_id, text, created_at, read_at')
        .single();
    }
    req.then(function (res) {
      editMessageBusy = false;
      if (res && res.error) {
        toast('Не удалось изменить сообщение');
        return;
      }
      if (group) {
        if (state.view === 'group' && state.activeGroupId === scopeId) {
          for (var i = 0; i < state.groupMessages.length; i++) {
            if (state.groupMessages[i].id === messageId) state.groupMessages[i].text = applyEditToMessageText(oldText, text);
          }
          renderChatMessages();
        }
        loadGroupMessages(false);
        loadGroups();
      } else {
        if (state.view === 'chat' && state.activeChatId === scopeId) {
          for (var j = 0; j < state.messages.length; j++) {
            if (state.messages[j].id === messageId) state.messages[j].text = applyEditToMessageText(oldText, text);
          }
          renderChatMessages();
        }
        loadMessages(false);
        loadChats();
      }
      closeSheet();
      toast('Сообщение изменено');
    }).catch(function () {
      editMessageBusy = false;
      toast('Нет связи с сервером');
    });
  }

  function deleteOwnMessage(messageId) {
    if (!me || !messageId || deleteMessageBusy) return;
    if (!isOwnChatMessage(messageId)) return;
    var group = state.view === 'group';
    var scopeId = group ? state.activeGroupId : state.activeChatId;
    if (!scopeId) return;
    deleteMessageBusy = true;
    var req = group
      ? sb.from('social_comments').delete().eq('id', messageId).eq('author_id', me.id)
      : sb.from('social_messages').delete().eq('id', messageId).eq('sender_id', me.id);
    req.then(function (res) {
      deleteMessageBusy = false;
      if (res && res.error) {
        toast('Не удалось удалить сообщение');
        return;
      }
      if (group) {
        if (state.view === 'group' && state.activeGroupId === scopeId) {
          state.groupMessages = state.groupMessages.filter(function (m) { return m.id !== messageId; });
          delete state.groupReactions[messageId];
          if (state.chatReply && state.chatReply.scope === 'group' && state.chatReply.chatId === scopeId && state.chatReply.messageId === messageId) {
            state.chatReply = null;
            syncChatReplyUi();
          }
          if (voiceAudioId === messageId) stopVoicePlayback();
          renderChatMessages();
        }
        loadGroups();
      } else {
        if (state.view === 'chat' && state.activeChatId === scopeId) {
          state.messages = state.messages.filter(function (m) { return m.id !== messageId; });
          delete state.reactions[messageId];
          if (state.chatReply && state.chatReply.scope === 'chat' && state.chatReply.chatId === scopeId && state.chatReply.messageId === messageId) {
            state.chatReply = null;
            syncChatReplyUi();
          }
          if (voiceAudioId === messageId) stopVoicePlayback();
          renderChatMessages();
        }
        loadChats();
      }
      closeSheet();
      toast('Сообщение удалено');
      loadNotifications(false);
    }).catch(function () {
      deleteMessageBusy = false;
      toast('Нет связи с сервером');
    });
  }

  function toggleReaction(messageId, emoji) {
    if (!me || !messageId || !emoji || reactionBusy) return;
    if (state.view === 'group') { toggleGroupReaction(messageId, emoji); return; }
    if (!state.activeChatId) return;
    var convId = state.activeChatId;
    var existing = myReactionFor(messageId);
    closeSheet();
    if (existing && existing.emoji === emoji) {
      reactionBusy = true;
      sb.from('social_messages').delete().eq('id', existing.rowId).then(function (res) {
        reactionBusy = false;
        if (res.error) { toast('Не удалось убрать реакцию'); return; }
        var arr = state.reactions[messageId] || [];
        state.reactions[messageId] = arr.filter(function (r) { return r.rowId !== existing.rowId; });
        if (!state.reactions[messageId].length) delete state.reactions[messageId];
        renderChatMessages();
        loadMessages(false);
      }).catch(function () {
        reactionBusy = false;
        toast('Нет связи с сервером');
      });
      return;
    }
    reactionBusy = true;
    var chain = Promise.resolve({ error: null });
    if (existing) chain = sb.from('social_messages').delete().eq('id', existing.rowId);
    chain.then(function (delRes) {
      if (delRes && delRes.error) throw delRes.error;
      var marker = REACTION_PREFIX + messageId + '|' + emoji;
      return sb.from('social_messages')
        .insert({ conversation_id: convId, sender_id: me.id, text: marker })
        .select('id, conversation_id, sender_id, text, created_at, read_at')
        .single();
    }).then(function (res) {
      reactionBusy = false;
      if (res && res.error) {
        var msg = res.error.message || '';
        toast(/row-level security/i.test(msg) ? 'Пользователь ограничил личные сообщения' : 'Не удалось поставить реакцию');
        loadMessages(false);
        return;
      }
      if (!res || !res.data) return;
      var arr = (state.reactions[messageId] || []).filter(function (r) { return r.userId !== me.id; });
      arr.push({ rowId: res.data.id, userId: me.id, emoji: emoji, createdAt: res.data.created_at });
      state.reactions[messageId] = arr;
      renderChatMessages();
      loadMessages(false);
    }).catch(function () {
      reactionBusy = false;
      toast('Нет связи с сервером');
      loadMessages(false);
    });
  }

  function cancelChatLongPress() {
    if (lpTimer) {
      clearTimeout(lpTimer);
      lpTimer = null;
    }
    lpMsgId = null;
  }

  function onChatPointerDown(ev) {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('button, a, input, textarea')) return;
    var bubble = t.closest('#chatMessages .bubble');
    if (!bubble) return;
    var msgId = bubble.getAttribute('data-msg');
    if (!msgId) return;
    cancelChatLongPress();
    lpMsgId = msgId;
    lpX = ev.clientX || 0;
    lpY = ev.clientY || 0;
    lpTimer = setTimeout(function () {
      lpTimer = null;
      var id = lpMsgId;
      lpMsgId = null;
      if (!id) return;
      chatLongPressUntil = Date.now() + 700;
      openReactionPicker(id);
    }, 500);
  }

  function onChatPointerMove(ev) {
    if (!lpTimer) return;
    var dx = (ev.clientX || 0) - lpX;
    var dy = (ev.clientY || 0) - lpY;
    if (dx * dx + dy * dy > 144) cancelChatLongPress();
  }

  function mentionContextAt(input) {
    if (!input) return null;
    var value = String(input.value || '');
    var pos = typeof input.selectionStart === 'number' ? input.selectionStart : value.length;
    var before = value.slice(0, pos);
    var m = /(^|[^A-Za-z0-9_.])@([A-Za-z0-9_.]*)$/.exec(before);
    if (!m) return null;
    var query = m[2];
    if (query.length > 24) return null;
    return { start: pos - query.length - 1, end: pos, query: query };
  }

  function hashtagContextAt(input) {
    if (!input) return null;
    var value = String(input.value || '');
    var pos = typeof input.selectionStart === 'number' ? input.selectionStart : value.length;
    var before = value.slice(0, pos);
    var m = /(^|[^A-Za-z0-9_\u0400-\u04FF#])#([A-Za-z0-9_\u0400-\u04FF]*)$/.exec(before);
    if (!m) return null;
    var query = m[2];
    if (query.length > 30) return null;
    return { start: pos - query.length - 1, end: pos, query: query };
  }

  function textMentionsNick(text, nick) {
    if (!nick) return false;
    var s = String(text || '');
    var re = /(^|[^A-Za-z0-9_.])@([A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*)/g;
    var target = String(nick).toLowerCase();
    var m;
    while ((m = re.exec(s))) {
      if (m[2].toLowerCase() === target) return true;
    }
    return false;
  }

  function extractHashtags(text) {
    var s = String(text || '');
    var re = /(^|[^A-Za-z0-9_\u0400-\u04FF#])#([A-Za-z0-9_\u0400-\u04FF]{1,50})/g;
    var tags = [];
    var seen = {};
    var m;
    while ((m = re.exec(s))) {
      var tag = m[2];
      var key = tag.toLowerCase();
      if (!seen[key]) {
        seen[key] = true;
        tags.push(tag);
      }
    }
    return tags;
  }

  function normalizeHashtag(tag) {
    var s = String(tag || '').trim().replace(/^#+/, '');
    return /^[A-Za-z0-9_\u0400-\u04FF]{1,50}$/.test(s) ? s : '';
  }

  function hashtagQuery(q) {
    var s = String(q || '').trim();
    if (s.charAt(0) !== '#') return '';
    return normalizeHashtag(s);
  }

  function linkifyMentions(text) {
    var s = String(text || '');
    var re = /(^|[^A-Za-z0-9_.])@([A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*)|(^|[^A-Za-z0-9_\u0400-\u04FF#])#([A-Za-z0-9_\u0400-\u04FF]{1,50})/g;
    var out = '';
    var last = 0;
    var m;
    while ((m = re.exec(s))) {
      if (m[2]) {
        var start = m.index + m[1].length;
        var nick = m[2];
        out += esc(s.slice(last, start));
        out += '<button type="button" class="mention-link" data-act="open-mention" data-nick="' + esc(nick) + '">@' + esc(nick) + '</button>';
        last = re.lastIndex;
      } else {
        var hstart = m.index + m[3].length;
        var tag = m[4];
        out += esc(s.slice(last, hstart));
        out += '<button type="button" class="mention-link hashtag-link" data-act="open-hashtag" data-tag="' + esc(tag) + '">#' + esc(tag) + '</button>';
        last = re.lastIndex;
      }
    }
    out += esc(s.slice(last));
    return out;
  }

  function ensureMentionBox() {
    var box = $('mentionSuggest');
    if (box) return box;
    box = document.createElement('div');
    box.id = 'mentionSuggest';
    box.className = 'mention-suggest';
    box.hidden = true;
    box.addEventListener('pointerdown', function (ev) { ev.preventDefault(); });
    document.body.appendChild(box);
    return box;
  }

  function positionMentionBox(box, input) {
    var rect = input.getBoundingClientRect();
    var maxH = 220;
    box.style.maxHeight = maxH + 'px';
    var boxH = Math.min(box.offsetHeight || maxH, maxH);
    var below = window.innerHeight - rect.bottom;
    var top;
    if (below >= boxH + 12 || rect.top < window.innerHeight / 2) top = rect.bottom + 6;
    else top = Math.max(8, rect.top - boxH - 6);
    box.style.left = Math.max(8, rect.left) + 'px';
    box.style.width = Math.max(200, Math.min(rect.width, window.innerWidth - 16)) + 'px';
    box.style.top = top + 'px';
  }

  function showMentionSuggest(input, items) {
    var box = ensureMentionBox();
    var filtered = (items || []).filter(function (p) {
      return p && p.id && p.nick && p.id !== me.id;
    }).slice(0, 8);
    if (!filtered.length) {
      box.innerHTML = '<div class="mention-empty">Никого не нашли</div>';
    } else {
      var html = '';
      for (var i = 0; i < filtered.length; i++) {
        var p = filtered[i];
        html += '<button type="button" class="mention-row" data-act="pick-mention" data-target="' + esc(input.id) + '" data-nick="' + esc(p.nick) + '" data-id="' + esc(p.id) + '">' +
          avatarHtml(p, 'sm') +
          '<span class="mention-row-text">' +
            '<span class="mention-row-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="mention-row-nick">@' + esc(p.nick) + '</span>' +
          '</span>' +
        '</button>';
      }
      box.innerHTML = html;
    }
    box.hidden = false;
    positionMentionBox(box, input);
  }

  function maybeShowMentions(input) {
    if (!input || !input.id) return;
    if (input.id !== 'composeText' && input.id.indexOf('commentInput-') !== 0) return;
    var ctx = mentionContextAt(input);
    if (!ctx) {
      closeMentionSuggest();
      return;
    }
    mentionInputId = input.id;
    mentionStart = ctx.start;
    mentionEnd = ctx.end;
    var query = ctx.query;
    if (mentionTimer) clearTimeout(mentionTimer);
    mentionTimer = setTimeout(function () {
      mentionTimer = null;
      var seq = ++mentionSeq;
      var q = query;
      var req = sb.from('social_profiles').select('id, nick, name, gender, avatar_url');
      if (q) req = req.or('nick.ilike.' + q + '%,name.ilike.%' + q + '%');
      req.order('nick', { ascending: true }).limit(8).then(function (res) {
        if (seq !== mentionSeq) return;
        if (!mentionInputId || mentionInputId !== input.id) return;
        if (document.activeElement !== input) return;
        showMentionSuggest(input, res && !res.error ? (res.data || []) : []);
      }).catch(function () {
        if (seq === mentionSeq && mentionInputId === input.id) showMentionSuggest(input, []);
      });
    }, 160);
  }

  function pickMention(el) {
    var targetId = el.getAttribute('data-target') || mentionInputId;
    var nick = el.getAttribute('data-nick') || '';
    var uid = el.getAttribute('data-id') || '';
    var input = targetId ? $(targetId) : null;
    if (!input || !nick) { closeMentionSuggest(); return; }
    var value = String(input.value || '');
    var start = typeof mentionStart === 'number' ? mentionStart : value.lastIndexOf('@');
    var end = typeof mentionEnd === 'number' ? mentionEnd : value.length;
    if (start < 0) start = 0;
    if (end < start) end = start;
    var insert = '@' + nick + ' ';
    var next = value.slice(0, start) + insert + value.slice(end);
    var maxLen = typeof input.maxLength === 'number' && input.maxLength > 0 ? input.maxLength : 0;
    if (maxLen && next.length > maxLen) next = next.slice(0, maxLen);
    input.value = next;
    if (uid) mentionCache[nick.toLowerCase()] = uid;
    if (input.id === 'composeText') state.composeText = next;
    var pos = Math.min(next.length, start + insert.length);
    try {
      input.focus();
      input.setSelectionRange(pos, pos);
    } catch (e) {}
    closeMentionSuggest();
  }

  function showHashtagSuggest(input, tags) {
    var box = ensureMentionBox();
    var list = (tags || []).slice(0, 8);
    if (!list.length) {
      box.innerHTML = '<div class="mention-empty">Хештегов не найдено</div>';
    } else {
      var html = '';
      for (var i = 0; i < list.length; i++) {
        html += '<button type="button" class="mention-row" data-act="pick-hashtag" data-target="' + esc(input.id) + '" data-tag="' + esc(list[i]) + '">' +
          '<span class="mention-row-text">' +
            '<span class="mention-row-name">#' + esc(list[i]) + '</span>' +
            '<span class="mention-row-nick">Найти записи с хештегом</span>' +
          '</span>' +
        '</button>';
      }
      box.innerHTML = html;
    }
    box.hidden = false;
    positionMentionBox(box, input);
  }

  function maybeShowHashtags(input) {
    if (!input || input.id !== 'composeText') return false;
    var ctx = hashtagContextAt(input);
    if (!ctx) return false;
    mentionInputId = input.id;
    mentionStart = ctx.start;
    mentionEnd = ctx.end;
    var query = ctx.query;
    if (mentionTimer) clearTimeout(mentionTimer);
    mentionTimer = setTimeout(function () {
      mentionTimer = null;
      var seq = ++mentionSeq;
      var q = query;
      var req = sb.from('social_posts')
        .select('text')
        .ilike('text', q ? '%#' + q + '%' : '%#%')
        .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
        .not('text', 'like', GROUP_PREFIX + '%')
        .order('created_at', { ascending: false })
        .limit(q ? 60 : 100);
      req.then(function (res) {
        if (seq !== mentionSeq) return;
        if (!mentionInputId || mentionInputId !== input.id) return;
        if (document.activeElement !== input) return;
        var rows = res && !res.error ? (res.data || []) : [];
        var want = String(q || '').toLowerCase();
        var counts = {};
        var order = [];
        rows.forEach(function (row) {
          var visible = parsePostText(row.text).text;
          extractHashtags(visible).forEach(function (tag) {
            var key = tag.toLowerCase();
            if (want && key.indexOf(want) !== 0) return;
            if (!counts[key]) {
              counts[key] = { tag: tag, n: 0 };
              order.push(key);
            }
            counts[key].n++;
          });
        });
        order.sort(function (a, b) {
          if (counts[b].n !== counts[a].n) return counts[b].n - counts[a].n;
          return a.localeCompare(b);
        });
        showHashtagSuggest(input, order.slice(0, 8).map(function (k) { return counts[k].tag; }));
      }).catch(function () {
        if (seq === mentionSeq && mentionInputId === input.id) showHashtagSuggest(input, []);
      });
    }, 220);
    return true;
  }

  function pickHashtag(el) {
    var targetId = el.getAttribute('data-target') || mentionInputId;
    var tag = el.getAttribute('data-tag') || '';
    var input = targetId ? $(targetId) : null;
    if (!input || !tag) { closeMentionSuggest(); return; }
    var value = String(input.value || '');
    var start = typeof mentionStart === 'number' ? mentionStart : value.lastIndexOf('#');
    var end = typeof mentionEnd === 'number' ? mentionEnd : value.length;
    if (start < 0) start = 0;
    if (end < start) end = start;
    var insert = '#' + tag + ' ';
    var next = value.slice(0, start) + insert + value.slice(end);
    var maxLen = typeof input.maxLength === 'number' && input.maxLength > 0 ? input.maxLength : 0;
    if (maxLen && next.length > maxLen) next = next.slice(0, maxLen);
    input.value = next;
    if (input.id === 'composeText') state.composeText = next;
    var pos = Math.min(next.length, start + insert.length);
    try {
      input.focus();
      input.setSelectionRange(pos, pos);
    } catch (e) {}
    closeMentionSuggest();
  }

  function openMention(nick) {
    if (!nick || !me) return;
    closeMentionSuggest();
    var key = String(nick).toLowerCase();
    if (mentionCache[key]) {
      openUser(mentionCache[key]);
      return;
    }
    sb.from('social_profiles')
      .select('id, nick')
      .ilike('nick', nick)
      .limit(20)
      .then(function (res) {
        if (!res || res.error) { toast('Не удалось открыть профиль'); return; }
        var rows = res.data || [];
        var hit = null;
        for (var i = 0; i < rows.length; i++) {
          if (String(rows[i].nick || '').toLowerCase() === key) { hit = rows[i]; break; }
        }
        if (!hit) { toast('Пользователь @' + nick + ' не найден'); return; }
        mentionCache[key] = hit.id;
        openUser(hit.id);
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  function sendMessage() {
    if (state.view === 'group') { sendGroupMessage(); return; }
    if (state.chatOther && !dmAllowed(state.chatOther)) {
      toast(dmHint(state.chatOther) || 'Сообщения ограничены');
      render();
      return;
    }
    var input = $('chatInput');
    var text = input ? input.value.trim() : '';
    if (!text || !state.activeChatId || state.chatSending) return;
    var reply = activeChatReply();
    var payload = buildReplyMessageText(text, reply, 4000);
    state.chatSending = true;
    var convId = state.activeChatId;
    sb.from('social_messages')
      .insert({ conversation_id: convId, sender_id: me.id, text: payload })
      .select('id, conversation_id, sender_id, text, created_at, read_at')
      .single()
      .then(function (res) {
        state.chatSending = false;
        if (res.error) {
          var msg = res.error.message || '';
          toast(writeErrorText(res.error, /row-level security/i.test(msg) ? 'Пользователь ограничил личные сообщения' : 'Не удалось отправить'));
          return;
        }
        trackGoal('community_message');
        if (state.activeChatId !== convId) return;
        if (input) input.value = '';
        clearChatDraft(false, convId);
        if (reply) clearChatReply(reply);
        state.messages.push(res.data);
        renderChatMessages();
        scrollChatToBottom();
        loadMessages(false);
      }).catch(function () {
        state.chatSending = false;
        toast('Нет связи с сервером');
      });
  }

  function openChatPhotoPicker() {
    if (!me || chatPhotoBusy) return;
    if (state.view === 'group') {
      if (!state.activeGroupId) return;
      chatPhotoTarget = { group: true, id: state.activeGroupId, reply: activeChatReply() };
    } else if (state.view === 'chat') {
      if (!state.activeChatId) return;
      if (state.chatOther && !dmAllowed(state.chatOther)) {
        toast(dmHint(state.chatOther) || 'Сообщения ограничены');
        return;
      }
      chatPhotoTarget = { group: false, id: state.activeChatId, reply: activeChatReply() };
    } else {
      return;
    }
    state.pickTarget = 'chat-photo';
    triggerFilePicker('image/*', true);
  }

  function fitPhotoMessagePayload(urls, reply, maxLen) {
    var list = urls.slice(0, MAX_CHAT_PHOTOS);
    for (var n = list.length; n >= 1; n--) {
      var body = PHOTO_PREFIX + list.slice(0, n).join('|');
      var payload = buildReplyMessageText(body, reply, maxLen);
      if (payload.indexOf(body) === 0) return { payload: payload, urls: list.slice(0, n) };
    }
    return { payload: PHOTO_PREFIX + list[0], urls: [list[0]] };
  }

  function sendChatPhotos(files) {
    if (!me || chatPhotoBusy || !chatPhotoTarget) return;
    var draft = chatPhotoTarget;
    chatPhotoTarget = null;
    var list = Array.isArray(files) ? files.filter(Boolean) : [];
    if (!list.length) return;
    if (list.length > MAX_CHAT_PHOTOS) {
      list = list.slice(0, MAX_CHAT_PHOTOS);
      toast('Можно отправить не больше ' + MAX_CHAT_PHOTOS + ' фото');
    }
    if (draft.group) {
      if (state.view !== 'group' || state.activeGroupId !== draft.id) return;
    } else if (state.view !== 'chat' || state.activeChatId !== draft.id) {
      return;
    }
    chatPhotoBusy = true;
    var savedReply = draft.reply;
    var urls = [];
    var chain = Promise.resolve();
    list.forEach(function (file) {
      chain = chain.then(function () {
        return compressImage(file, 1600, 0.85).then(function (blob) {
          return uploadImage(blob, 'chats');
        }).then(function (url) {
          urls.push(url);
        });
      });
    });
    chain.then(function () {
      if (!urls.length) throw new Error('photo');
      if (draft.group) {
        var fittedGroup = fitPhotoMessagePayload(urls, draft.reply, GROUP_TEXT_MAX);
        return sb.from('social_comments')
          .insert({ post_id: draft.id, author_id: me.id, text: GROUP_MSG_PREFIX + fittedGroup.payload })
          .select('id, post_id, author_id, text, created_at')
          .single()
          .then(function (res) { return { res: res, payload: fittedGroup.payload }; });
      }
      var fittedDm = fitPhotoMessagePayload(urls, draft.reply, 4000);
      return sb.from('social_messages')
        .insert({ conversation_id: draft.id, sender_id: me.id, text: fittedDm.payload })
        .select('id, conversation_id, sender_id, text, created_at, read_at')
        .single()
        .then(function (res) { return { res: res, payload: fittedDm.payload }; });
    }).then(function (out) {
      chatPhotoBusy = false;
      var res = out && out.res;
      if (!res || res.error) {
        var msg = (res && res.error && res.error.message) || '';
        toast(/row-level security/i.test(msg) ? 'Пользователь ограничил личные сообщения' : 'Не удалось отправить фото');
        return;
      }
      trackGoal('community_message');
      if (savedReply) clearChatReply(savedReply);
      if (draft.group) {
        if (state.view === 'group' && state.activeGroupId === draft.id && res.data) {
          state.groupMessages.push({
            id: res.data.id,
            senderId: me.id,
            text: out.payload,
            createdAt: res.data.created_at,
            sender: { id: me.id, nick: me.nick || '', name: me.name || '', gender: me.gender || 'm', avatar_url: me.avatar_url || '' }
          });
          renderChatMessages();
          scrollChatToBottom();
        }
        loadGroupMessages(false);
        loadGroups();
      } else {
        if (state.view === 'chat' && state.activeChatId === draft.id && res.data) {
          state.messages.push(res.data);
          renderChatMessages();
          scrollChatToBottom();
        }
        loadMessages(false);
        loadChats();
      }
    }).catch(function () {
      chatPhotoBusy = false;
      toast('Не удалось отправить фото');
    });
  }

  function switchTab(tab) {
    if (!session || !me) return;
    stopChatPolling();
    closeSheet();
    state.notifUnread = {};
    pendingPostFocus = null;
    state.chatReply = null;
    state.view = tab;
    if (tab === 'feed') {
      state.storiesLoaded = false;
      render();
      if (!state.feedBusy) loadFeed(true);
    } else if (tab === 'people') {
      state.peopleQuery = '';
      state.people = [];
      state.peopleLoaded = false;
      state.peopleBusy = false;
      state.peopleSeq++;
      state.recsLoaded = false;
      state.recsBusy = false;
      state.recsSeq++;
      state.recPosts = [];
      state.recPostsLoaded = false;
      if (onInput.peopleTimer) {
        clearTimeout(onInput.peopleTimer);
        onInput.peopleTimer = null;
      }
      render();
    } else if (tab === 'chats') {
      state.chatsLoaded = false;
      state.groupsLoaded = false;
      render();
    } else if (tab === 'profile') {
      state.profilePostsLoaded = false;
      state.profileEdit = false;
      render();
      loadFollowRequests().then(function () { if (state.view === 'profile') render(); });
      loadMyCounts().then(function () { if (state.view === 'profile') render(); });
      loadFollows().then(function () { if (state.view === 'profile') render(); });
    } else {
      render();
    }
  }

  function goToFeed() {
    if (!session || !me || !state.ready) return false;
    if (state.view === 'feed') return false;
    stopChatPolling();
    closeSheet();
    state.notifUnread = {};
    pendingPostFocus = null;
    state.chatReply = null;
    state.profileEdit = false;
    state.view = 'feed';
    state.storiesLoaded = false;
    render();
    if (!state.feedBusy) loadFeed(true);
    return true;
  }

  function ensureCommunityHistoryGuard() {
    if (communityHistoryGuard) return;
    if (!session || !me || !state.ready) return;
    if (state.view === 'feed' || state.view === 'setup' || state.view === 'auth') return;
    communityHistoryGuard = true;
    try { history.pushState({ yahyaCommunity: true }, '', location.href); } catch (e) {}
  }

  function onCommunityPopState() {
    if (!session || !me) {
      communityHistoryGuard = false;
      return;
    }
    if (state.view === 'feed') {
      communityHistoryGuard = false;
      return;
    }
    communityHistoryGuard = false;
    goToFeed();
  }

  function socialHandleBack() {
    var pv = $('photoViewer');
    if (pv && !pv.hidden) { closePhotoViewer(); return true; }
    if (state.storyViewer) { closeStoryViewer(); return true; }
    var sheet = $('socialSheet');
    if (sheet && !sheet.hidden) { closeSheet(); return true; }
    if (!session || !me || !state.ready) return false;
    if (state.view === 'feed') return false;
    if (state.view === 'highlights') { backFromHighlights(); return true; }
    return goToFeed();
  }

  function onPageSwipeDown(ev) {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    if (ev.isPrimary === false) return;
    if (!session || !me || !state.ready) return;
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('input, textarea, select, .sheet-backdrop, .photo-viewer, .post-carousel-track, .rec-cards, .chat-composer, .story-reply')) return;
    pageSwipe = {
      id: ev.pointerId,
      startX: ev.clientX || 0,
      startY: ev.clientY || 0,
      startAt: Date.now()
    };
  }

  function onPageSwipeUp(ev) {
    var ps = pageSwipe;
    if (!ps || ev.pointerId !== ps.id) return;
    pageSwipe = null;
    var dx = (ev.clientX || 0) - ps.startX;
    var dy = (ev.clientY || 0) - ps.startY;
    if (dx > -70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    if (Date.now() - ps.startAt > 1000) return;
    if (state.storyViewer) {
      if (storySwipeCloseTimer) return;
      storySwipeGuardUntil = Date.now() + 400;
      closeStoryViewer();
      return;
    }
    var sheet = $('socialSheet');
    if (sheet && !sheet.hidden) return;
    if (state.view !== 'feed') {
      storySwipeGuardUntil = Date.now() + 400;
      goToFeed();
    }
  }

  function onPageSwipeCancel(ev) {
    if (pageSwipe && ev.pointerId === pageSwipe.id) pageSwipe = null;
  }

  // MARK: - Уведомления

  function readMuteMap() {
    try {
      var map = JSON.parse(localStorage.getItem(MUTE_KEY) || '{}');
      return map && typeof map === 'object' ? map : {};
    } catch (e) {
      return {};
    }
  }

  function muteState() {
    if (!me) return { chats: {}, groups: {} };
    var map = readMuteMap();
    var s = map[me.id];
    if (!s || typeof s !== 'object') s = {};
    return {
      chats: s.chats && typeof s.chats === 'object' ? s.chats : {},
      groups: s.groups && typeof s.groups === 'object' ? s.groups : {}
    };
  }

  function saveMuteState(next) {
    if (!me) return;
    var map = readMuteMap();
    map[me.id] = next;
    try { localStorage.setItem(MUTE_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function isChatMuted(convId) {
    if (!convId) return false;
    return !!muteState().chats[convId];
  }

  function isGroupMuted(groupId) {
    if (!groupId) return false;
    return !!muteState().groups[groupId];
  }

  function countMutedChats() {
    var s = muteState();
    return Object.keys(s.chats).length + Object.keys(s.groups).length;
  }

  function setChatMuted(convId, muted) {
    if (!convId) return;
    var s = muteState();
    if (muted) s.chats[convId] = true;
    else delete s.chats[convId];
    saveMuteState(s);
  }

  function setGroupMuted(groupId, muted) {
    if (!groupId) return;
    var s = muteState();
    if (muted) s.groups[groupId] = true;
    else delete s.groups[groupId];
    saveMuteState(s);
  }

  function toggleChatMute(convId) {
    if (!me || !convId) return;
    var next = !isChatMuted(convId);
    setChatMuted(convId, next);
    toast(next ? 'Уведомления от чата отключены' : 'Уведомления от чата включены');
    if (state.view !== 'notifications') render();
    loadNotifications(false);
    if (state.view === 'chats') loadChats();
  }

  function toggleGroupMute(groupId) {
    if (!me || !groupId) return;
    var next = !isGroupMuted(groupId);
    setGroupMuted(groupId, next);
    toast(next ? 'Уведомления от группы отключены' : 'Уведомления от группы включены');
    if (state.view !== 'notifications') render();
    loadNotifications(false);
    if (state.view === 'chats') loadGroups();
  }

  function readGroupSeenMap() {
    try {
      var map = JSON.parse(localStorage.getItem(GROUP_SEEN_KEY) || '{}');
      return map && typeof map === 'object' ? map : {};
    } catch (e) {
      return {};
    }
  }

  function groupSeenInfo(groupId) {
    if (!me || !groupId) return { known: false, ts: 0 };
    var map = readGroupSeenMap();
    var per = map[me.id];
    if (!per || typeof per !== 'object' || !per[groupId]) return { known: false, ts: 0 };
    var t = new Date(per[groupId]).getTime();
    return { known: isFinite(t) && t > 0, ts: isFinite(t) && t > 0 ? t : 0 };
  }

  function markGroupSeen(groupId, ts) {
    if (!me || !groupId) return;
    var when = ts ? new Date(ts) : new Date();
    if (!isFinite(when.getTime())) when = new Date();
    var info = groupSeenInfo(groupId);
    if (info.known && when.getTime() <= info.ts) return;
    var map = readGroupSeenMap();
    if (!map[me.id] || typeof map[me.id] !== 'object') map[me.id] = {};
    map[me.id][groupId] = when.toISOString();
    try { localStorage.setItem(GROUP_SEEN_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function readNotifSeenMap() {
    try {
      var map = JSON.parse(localStorage.getItem(NOTIF_SEEN_KEY) || '{}');
      return map && typeof map === 'object' ? map : {};
    } catch (e) {
      return {};
    }
  }

  function notifSeenSet(userId) {
    var map = readNotifSeenMap();
    var list = map[userId];
    var set = {};
    if (Array.isArray(list)) {
      for (var i = 0; i < list.length; i++) set[list[i]] = true;
    }
    return set;
  }

  function markNotifSeen(userId, ids) {
    if (!userId || !ids || !ids.length) return;
    var map = readNotifSeenMap();
    var list = Array.isArray(map[userId]) ? map[userId].slice() : [];
    var set = {};
    for (var i = 0; i < list.length; i++) set[list[i]] = true;
    for (var j = 0; j < ids.length; j++) set[ids[j]] = true;
    var next = Object.keys(set);
    if (next.length > 400) next = next.slice(next.length - 400);
    map[userId] = next;
    try { localStorage.setItem(NOTIF_SEEN_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function unreadNotificationCount() {
    if (!me) return 0;
    var seen = notifSeenSet(me.id);
    var count = 0;
    for (var i = 0; i < state.notifications.length; i++) {
      var n = state.notifications[i];
      if (!n.read && !seen[n.id]) count++;
    }
    return count;
  }

  function updateNotifBadge() {
    var badge = $('socialBellBadge');
    if (!badge) return;
    var count = session && me ? unreadNotificationCount() : 0;
    if (count > 0) {
      badge.textContent = count > 99 ? '99+' : String(count);
      badge.hidden = false;
    } else {
      badge.textContent = '0';
      badge.hidden = true;
    }
  }

  function updateBell(signedIn) {
    var bell = $('socialBell');
    if (bell) bell.hidden = !signedIn;
    var searchBtn = $('socialSearchBtn');
    if (searchBtn) searchBtn.hidden = !signedIn;
    if (signedIn) {
      updateNotifBadge();
    } else {
      var badge = $('socialBellBadge');
      if (badge) badge.hidden = true;
    }
  }

  function notificationText(n) {
    var a = n.actor || {};
    var name = a.name || (a.nick ? '@' + a.nick : 'Пользователь');
    if (n.kind === 'like') return name + ' понравилось вашей записи';
    if (n.kind === 'comment') return name + ' прокомментировал вашу запись';
    if (n.kind === 'request') return name + ' хочет подписаться на вас';
    if (n.kind === 'follow') return name + ' подписался на вас';
    if (n.kind === 'message') return name + ' отправил вам сообщение';
    if (n.kind === 'group') return name + ' написал в группе «' + (n.groupName || 'Группа') + '»';
    if (n.kind === 'mention') return name + (n.mentionKind === 'comment' ? ' упомянул вас в комментарии' : ' упомянул вас в записи');
    return name;
  }

  function notificationRow(n, unread) {
    if (n.kind === 'request') {
      return '<div class="card notif-row' + (unread ? ' unread' : '') + '" data-act="open-notification" data-id="' + esc(n.id) + '">' +
        '<button type="button" class="notif-row-main" data-act="open-notification" data-id="' + esc(n.id) + '">' +
          avatarHtml(n.actor, 'sm') +
          '<span class="notif-text">' +
            '<span class="notif-line">' + esc(notificationText(n)) + '</span>' +
            '<span class="notif-time">' + esc(timeAgo(n.createdAt)) + '</span>' +
          '</span>' +
          (unread ? '<span class="notif-dot" aria-label="Непрочитанное"></span>' : '') +
        '</button>' +
        '<button type="button" class="btn gold small notif-accept-btn" data-act="follow-accept-notif" data-id="' + esc(n.actorId) + '">Принять</button>' +
      '</div>';
    }
    return '<button type="button" class="card notif-row' + (unread ? ' unread' : '') + '" data-act="open-notification" data-id="' + esc(n.id) + '">' +
      avatarHtml(n.actor, 'sm') +
      '<span class="notif-text">' +
        '<span class="notif-line">' + esc(notificationText(n)) + '</span>' +
        '<span class="notif-time">' + esc(timeAgo(n.createdAt)) + '</span>' +
      '</span>' +
      (unread ? '<span class="notif-dot" aria-label="Непрочитанное"></span>' : '') +
    '</button>';
  }

  function renderNotifications(root) {
    var filter = state.notifFilter === 'unread' ? 'unread' : 'all';
    var items = state.notifications || [];
    var rows = '';
    var shown = 0;
    for (var i = 0; i < items.length; i++) {
      var unread = !!state.notifUnread[items[i].id];
      if (filter === 'unread' && !unread) continue;
      rows += notificationRow(items[i], unread);
      shown++;
    }
    if (!shown) {
      var emptyText = state.notificationsBusy
        ? 'Загружаем…'
        : (filter === 'unread' ? 'Непрочитанных событий нет.' : 'Пока нет событий. Лайки, комментарии, подписки и сообщения появятся здесь.');
      rows = '<div class="social-empty"><p class="hint">' + emptyText + '</p></div>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="notifications-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>Уведомления</h1>' +
      '</div>' +
      '<div class="segmented notif-tabs">' +
        '<button type="button" data-act="notif-filter" data-v="all" class="' + (filter === 'all' ? 'active' : '') + '">Все</button>' +
        '<button type="button" data-act="notif-filter" data-v="unread" class="' + (filter === 'unread' ? 'active' : '') + '">Непрочитанные</button>' +
      '</div>' +
      '<div class="social-list">' + rows + '</div>';
  }

  function loadNotifications(markRead) {
    if (!me) return Promise.resolve();
    var uid = me.id;
    var seq = ++state.notifSeq;
    state.notificationsBusy = true;
    var qPosts = sb.from('social_posts')
      .select('id, created_at, social_likes(user_id, created_at), social_comments(id, author_id, text, created_at)')
      .eq('author_id', uid)
      .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
      .not('text', 'like', GROUP_PREFIX + '%')
      .order('created_at', { ascending: false })
      .limit(30);
    var qFollows = sb.from('social_follows')
      .select('follower_id, status, created_at')
      .eq('following_id', uid)
      .order('created_at', { ascending: false })
      .limit(50);
    var qMessages = sb.from('social_messages')
      .select('id, conversation_id, sender_id, text, created_at, read_at')
      .neq('sender_id', uid)
      .order('created_at', { ascending: false })
      .limit(50);
    var myNick = me.nick || '';
    var mentionPattern = myNick ? '%@' + myNick + '%' : '';
    var qMentionPosts = myNick
      ? sb.from('social_posts')
        .select('id, author_id, text, created_at')
        .ilike('text', mentionPattern)
        .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
        .not('text', 'like', GROUP_PREFIX + '%')
        .order('created_at', { ascending: false })
        .limit(50)
      : Promise.resolve({ data: [] });
    var qMentionComments = myNick
      ? sb.from('social_comments')
        .select('id, post_id, author_id, text, created_at')
        .ilike('text', mentionPattern)
        .not('text', 'like', GROUP_MSG_PREFIX + '%')
        .order('created_at', { ascending: false })
        .limit(50)
      : Promise.resolve({ data: [] });
    return Promise.all([qPosts, qFollows, qMessages, qMentionPosts, qMentionComments, loadGroups()]).then(function (out) {
      if (seq !== state.notifSeq || !me || me.id !== uid) return;
      var postsRes = out[0] || {};
      var followsRes = out[1] || {};
      var messagesRes = out[2] || {};
      var mentionPostsRes = out[3] || {};
      var mentionCommentsRes = out[4] || {};
      if (postsRes.error && followsRes.error && messagesRes.error && mentionPostsRes.error && mentionCommentsRes.error) {
        state.notificationsBusy = false;
        if (state.view === 'notifications') render();
        return;
      }
      var events = [];
      var actorIds = {};
      (postsRes.data || []).forEach(function (p) {
        (p.social_likes || []).forEach(function (l) {
          if (!l || l.user_id === uid) return;
          actorIds[l.user_id] = true;
          events.push({ id: 'like:' + p.id + ':' + l.user_id, kind: 'like', createdAt: l.created_at, actorId: l.user_id, postId: p.id, read: false });
        });
        (p.social_comments || []).forEach(function (c) {
          if (!c || c.author_id === uid) return;
          if (parsePollVote(c.text) !== null) return;
          if (parseCommentLikeMarker(c.text)) return;
          if (String(c.text || '') === PIN_COMMENT_PREFIX) return;
          actorIds[c.author_id] = true;
          events.push({ id: 'comment:' + c.id, kind: 'comment', createdAt: c.created_at, actorId: c.author_id, postId: p.id, read: false });
        });
      });
      (followsRes.data || []).forEach(function (f) {
        actorIds[f.follower_id] = true;
        events.push({
          id: 'follow:' + f.follower_id + ':' + f.created_at,
          kind: f.status === 'pending' ? 'request' : 'follow',
          createdAt: f.created_at,
          actorId: f.follower_id,
          read: false
        });
      });
      (messagesRes.data || []).forEach(function (m) {
        if (parseReactionMessage(m.text)) return;
        if (parseEditMessage(m.text)) return;
        if (parsePinMarker(m.text)) return;
        actorIds[m.sender_id] = true;
        events.push({
          id: 'message:' + m.id,
          kind: 'message',
          createdAt: m.created_at,
          actorId: m.sender_id,
          conversationId: m.conversation_id,
          read: !!m.read_at
        });
      });
      (mentionPostsRes.data || []).forEach(function (p) {
        if (!p || p.author_id === uid) return;
        if (!textMentionsNick(p.text, myNick)) return;
        actorIds[p.author_id] = true;
        events.push({
          id: 'mention-post:' + p.id,
          kind: 'mention',
          mentionKind: 'post',
          createdAt: p.created_at,
          actorId: p.author_id,
          postId: p.id,
          read: false
        });
      });
      (mentionCommentsRes.data || []).forEach(function (c) {
        if (!c || c.author_id === uid) return;
        if (!textMentionsNick(c.text, myNick)) return;
        actorIds[c.author_id] = true;
        events.push({
          id: 'mention-comment:' + c.id,
          kind: 'mention',
          mentionKind: 'comment',
          createdAt: c.created_at,
          actorId: c.author_id,
          postId: c.post_id,
          read: false
        });
      });
      (state.groups || []).forEach(function (g) {
        if (!g || !g.unread || g.unread <= 0 || !g.last) return;
        if (g.last.sender_id === uid) return;
        actorIds[g.last.sender_id] = true;
        events.push({
          id: 'group:' + g.id + ':' + (g.last.id || g.last.created_at),
          kind: 'group',
          createdAt: g.last.created_at,
          actorId: g.last.sender_id,
          groupId: g.id,
          groupName: g.name || 'Группа',
          read: false
        });
      });
      events = events.filter(function (ev) {
        if (ev.kind === 'message' && isChatMuted(ev.conversationId)) return false;
        if (ev.kind === 'group' && isGroupMuted(ev.groupId)) return false;
        return true;
      });
      var ids = Object.keys(actorIds);
      var qProfiles = ids.length
        ? sb.from('social_profiles').select('id, nick, name, gender, avatar_url').in('id', ids)
        : Promise.resolve({ data: [] });
      return qProfiles.then(function (pres) {
        if (seq !== state.notifSeq || !me || me.id !== uid) return;
        state.notificationsBusy = false;
        var profs = {};
        ((pres && pres.data) || []).forEach(function (pr) { profs[pr.id] = pr; });
        events.forEach(function (ev) {
          var pr = profs[ev.actorId];
          ev.actor = pr
            ? { id: pr.id, nick: pr.nick || '', name: pr.name || '', gender: pr.gender || 'm', avatar_url: pr.avatar_url || '' }
            : { id: ev.actorId, nick: '', name: 'Пользователь', gender: 'm', avatar_url: '' };
        });
        events.sort(function (a, b) {
          var ta = new Date(a.createdAt).getTime() || 0;
          var tb = new Date(b.createdAt).getTime() || 0;
          return tb - ta;
        });
        if (events.length > 80) events = events.slice(0, 80);
        state.notifications = events;
        state.notificationsLoaded = true;
        if (markRead) {
          var seen = notifSeenSet(uid);
          var unread = {};
          for (var i = 0; i < events.length; i++) {
            if (!events[i].read && !seen[events[i].id]) unread[events[i].id] = true;
          }
          var already = state.notifUnread || {};
          Object.keys(unread).forEach(function (k) { already[k] = true; });
          state.notifUnread = already;
          markNotifSeen(uid, events.map(function (e) { return e.id; }));
        }
        updateNotifBadge();
        if (state.view === 'notifications') render();
      });
    }).catch(function () {
      if (seq === state.notifSeq) state.notificationsBusy = false;
      if (state.view === 'notifications') render();
    });
  }

  function openNotifications() {
    if (!me) return;
    if (state.view !== 'notifications') state.prevView = state.view;
    state.view = 'notifications';
    state.notifUnread = {};
    render();
    loadNotifications(true);
  }

  function openNotification(id) {
    var n = null;
    for (var i = 0; i < state.notifications.length; i++) {
      if (state.notifications[i].id === id) { n = state.notifications[i]; break; }
    }
    if (!n) return;
    if (n.kind === 'like' || n.kind === 'comment' || n.kind === 'mention') {
      openPostFromNotification(n.postId);
      return;
    }
    if (n.kind === 'message') {
      openChatFromNotification(n.conversationId);
      return;
    }
    if (n.kind === 'group') {
      closeSheet();
      openGroup(n.groupId, findGroup(n.groupId));
      return;
    }
    if (n.kind === 'follow' || n.kind === 'request') {
      openUser(n.actorId);
    }
  }

  function openPostFromNotification(postId) {
    if (!postId) return;
    closeSheet();
    pendingPostFocus = postId;
    state.view = 'feed';
    state.profileEdit = false;
    if (getPost(postId)) {
      render();
      return;
    }
    render();
    sb.from('social_posts')
      .select(POST_FIELDS)
      .eq('id', postId)
      .maybeSingle()
      .then(function (res) {
        if (state.view !== 'feed') return;
        if (res && res.data) {
          var p = mapPost(res.data);
          if (!getPost(p.id)) state.feed = [p].concat(state.feed);
          render();
        } else if (pendingPostFocus === postId) {
          pendingPostFocus = null;
          toast('Запись не найдена');
        }
      }).catch(function () {
        if (pendingPostFocus === postId) pendingPostFocus = null;
      });
  }

  function openChatFromNotification(convId) {
    if (!convId || !me) return;
    closeSheet();
    var known = null;
    for (var i = 0; i < state.chats.length; i++) {
      if (state.chats[i].id === convId) known = state.chats[i];
    }
    if (known) { openChat(convId); return; }
    sb.from('social_conversations')
      .select('id, user_a, user_b')
      .eq('id', convId)
      .maybeSingle()
      .then(function (res) {
        var c = res && res.data;
        if (!c) { toast('Чат не найден'); return; }
        var otherId = c.user_a === me.id ? c.user_b : c.user_a;
        return sb.from('social_profiles')
          .select('id, nick, name, gender, avatar_url, dm_policy, is_private, bio')
          .eq('id', otherId)
          .maybeSingle()
          .then(function (pres) {
            if (!pres || !pres.data) { toast('Чат не найден'); return; }
            state.activeChatId = c.id;
            state.chatOther = pres.data;
            state.messages = [];
            state.messagesSig = '';
            state.reactions = {};
            chatUnreadDivider = null;
            groupUnreadDivider = null;
            chatPinned = null;
            groupPinned = null;
            resetChatSearchState();
            pendingChatFocus = null;
            chatFocusAnchor = null;
            pendingGroupFocus = null;
            groupFocusAnchor = null;
            state.chatReply = null;
            state.view = 'chat';
            render();
            loadMessages(true);
            startChatPolling();
          });
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  // MARK: - Закладки

  function readBookmarksMap() {
    try {
      var map = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '{}');
      return map && typeof map === 'object' ? map : {};
    } catch (e) {
      return {};
    }
  }

  function readBookmarkIds(userId) {
    var map = readBookmarksMap();
    var list = map[userId];
    if (!Array.isArray(list)) return [];
    return list.filter(function (x) { return typeof x === 'string' && x; });
  }

  function writeBookmarkIds(userId, ids) {
    if (!userId) return;
    var map = readBookmarksMap();
    map[userId] = (ids || []).slice(0, 300);
    try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function isBookmarked(postId) {
    return !!postId && state.bookmarkIds.indexOf(postId) !== -1;
  }

  function toggleBookmark(postId) {
    if (!me || !postId) return;
    var ids = state.bookmarkIds.slice();
    var idx = ids.indexOf(postId);
    var savedNow;
    if (idx !== -1) {
      ids.splice(idx, 1);
      savedNow = false;
      state.bookmarks = state.bookmarks.filter(function (p) { return p.id !== postId; });
      toast('Убрано из закладок');
    } else {
      ids.unshift(postId);
      savedNow = true;
      toast('Сохранено в закладки');
    }
    state.bookmarkIds = ids;
    writeBookmarkIds(me.id, ids);
    render();
  }

  function bookmarkMatches(post, words) {
    var a = post.author || {};
    var hay = [post.text || '', a.name || '', a.nick || ''].join(' ').toLowerCase();
    for (var i = 0; i < words.length; i++) {
      if (hay.indexOf(words[i]) === -1) return false;
    }
    return true;
  }

  function bookmarkCard(post) {
    var a = post.author || {};
    var name = a.name || a.nick || 'Пользователь';
    var text = post.text || (post.poll ? post.poll.question : (post.videoUrl ? 'Запись с видео' : (post.imageUrl ? 'Запись с фото' : 'Запись без текста')));
    return '<div class="card bookmark-card">' +
      '<div class="bookmark-body">' +
        '<p class="post-text' + (post.text ? '' : ' muted') + '">' + linkifyMentions(text) + '</p>' +
        '<p class="bookmark-author">' + esc(name) + (a.nick ? ' · @' + esc(a.nick) : '') + (post.edited ? ' · изменено' : '') + '</p>' +
      '</div>' +
      '<button type="button" class="icon-btn plain bookmark-remove" data-act="bookmark" data-id="' + esc(post.id) + '" aria-label="Убрать из закладок">' + ICON.bookmarkFilled + '</button>' +
    '</div>';
  }

  function bookmarksListHtml() {
    if (!state.bookmarkIds.length) {
      return '<div class="social-empty"><p class="hint">Здесь пока пусто. Нажмите на закладку у записи в ленте, чтобы сохранить её.</p></div>';
    }
    if (!state.bookmarksLoaded || state.bookmarksBusy) {
      return '<div class="social-empty"><p class="hint">Загружаем закладки…</p></div>';
    }
    var query = String(state.bookmarksQuery || '').trim().toLowerCase();
    var words = query ? query.split(/\s+/) : [];
    var html = '';
    var shown = 0;
    for (var i = 0; i < state.bookmarks.length; i++) {
      var p = state.bookmarks[i];
      if (words.length && !bookmarkMatches(p, words)) continue;
      html += bookmarkCard(p);
      shown++;
    }
    if (!shown) {
      html = '<div class="social-empty"><p class="hint">' + (words.length ? 'Ничего не найдено.' : 'Сохранённые записи не найдены.') + '</p></div>';
    }
    return html;
  }

  function renderBookmarksList() {
    var el = $('bookmarksList');
    if (el) el.innerHTML = bookmarksListHtml();
  }

  function renderBookmarks(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="bookmarks-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>Закладки</h1>' +
      '</div>' +
      (state.bookmarkIds.length
        ? '<input class="social-input bookmarks-search" id="bookmarksSearch" type="search" placeholder="Поиск по закладкам" autocomplete="off" value="' + esc(state.bookmarksQuery) + '">'
        : '') +
      '<div class="social-list" id="bookmarksList">' + bookmarksListHtml() + '</div>';
    if (!state.bookmarksLoaded && !state.bookmarksBusy) loadBookmarks();
  }

  function loadBookmarks() {
    if (!me || state.bookmarksBusy) return;
    var ids = state.bookmarkIds.slice();
    if (!ids.length) {
      state.bookmarks = [];
      state.bookmarksLoaded = true;
      state.bookmarksBusy = false;
      if (state.view === 'bookmarks') render();
      return;
    }
    state.bookmarksBusy = true;
    sb.from('social_posts')
      .select(POST_FIELDS)
      .in('id', ids)
      .then(function (res) {
        state.bookmarksBusy = false;
        state.bookmarksLoaded = true;
        if (res.error) {
          toast('Не удалось загрузить закладки');
          if (state.view === 'bookmarks') render();
          return;
        }
        var byId = {};
        filterVisiblePosts((res.data || []).map(mapPost)).forEach(function (p) { byId[p.id] = p; });
        var ordered = [];
        ids.forEach(function (id) { if (byId[id]) ordered.push(byId[id]); });
        state.bookmarks = ordered;
        if (state.view === 'bookmarks') render();
      }).catch(function () {
        state.bookmarksBusy = false;
        state.bookmarksLoaded = true;
        toast('Нет связи с сервером');
        if (state.view === 'bookmarks') render();
      });
  }

  function openBookmarks() {
    if (!me) return;
    state.view = 'bookmarks';
    state.profileEdit = false;
    state.bookmarksLoaded = false;
    state.bookmarksBusy = false;
    state.bookmarksQuery = '';
    render();
    loadBookmarks();
  }

  // MARK: - Поиск по сообществу

  function searchPostRow(post) {
    var a = post.author || {};
    var text = post.text || (post.poll ? post.poll.question : (post.videoUrl ? 'Запись с видео' : (post.imageUrl ? 'Запись с фото' : 'Запись без текста')));
    return '<button type="button" class="card search-post-row" data-act="open-search-post" data-id="' + esc(post.id) + '">' +
      avatarHtml(a, 'sm') +
      '<span class="search-post-text">' +
        '<span class="search-post-author">' + esc(a.name || a.nick || 'Пользователь') + (a.nick ? ' · @' + esc(a.nick) : '') + ' · ' + esc(timeAgo(post.createdAt)) + '</span>' +
        '<span class="search-post-line' + (post.text ? '' : ' muted') + '">' + esc(text) + '</span>' +
      '</span>' +
    '</button>';
  }

  function searchPersonRow(p) {
    return '<button type="button" class="card search-person-row" data-act="open-user" data-id="' + esc(p.id) + '">' +
      avatarHtml(p, 'md') +
      '<span class="search-person-text">' +
        '<span class="search-person-name">' + esc(p.name || p.nick) + '</span>' +
        '<span class="search-person-nick">@' + esc(p.nick) + '</span>' +
      '</span>' +
    '</button>';
  }

  function searchResultsHtml() {
    var q = String(state.searchQuery || '').trim();
    if (!q) {
      return '<div class="social-empty"><p class="hint">Введите запрос для поиска</p></div>';
    }
    if (state.searchBusy && !state.searchLoaded) {
      return '<div class="social-center"><div class="progress-spinner"></div></div>';
    }
    if (state.searchTab === 'people') {
      var people = state.searchPeople || [];
      if (!people.length) return '<div class="social-empty"><p class="hint">Ничего не найдено</p></div>';
      var out = '';
      for (var i = 0; i < people.length; i++) out += searchPersonRow(people[i]);
      return out;
    }
    var posts = state.searchPosts || [];
    if (!posts.length) return '<div class="social-empty"><p class="hint">Ничего не найдено</p></div>';
    var html = '';
    for (var j = 0; j < posts.length; j++) html += searchPostRow(posts[j]);
    return html;
  }

  function renderSearchResults() {
    var el = $('searchResults');
    if (el) el.innerHTML = searchResultsHtml();
  }

  function renderSearch(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="search-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>Поиск</h1>' +
      '</div>' +
      '<input class="social-input search-field" id="searchInput" type="search" placeholder="Поиск по записям, людям и #хештегам" autocomplete="off" value="' + esc(state.searchQuery) + '">' +
      '<div class="segmented search-tabs">' +
        '<button type="button" data-act="search-tab" data-v="posts" class="' + (state.searchTab === 'posts' ? 'active' : '') + '">Записи</button>' +
        '<button type="button" data-act="search-tab" data-v="people" class="' + (state.searchTab === 'people' ? 'active' : '') + '">Люди</button>' +
      '</div>' +
      '<div class="social-list" id="searchResults">' + searchResultsHtml() + '</div>';
  }

  function runSearch() {
    if (!me) return;
    var q = String(state.searchQuery || '').trim();
    var seq = ++state.searchSeq;
    if (!q) {
      state.searchPosts = [];
      state.searchPeople = [];
      state.searchBusy = false;
      state.searchLoaded = true;
      renderSearchResults();
      return;
    }
    state.searchBusy = true;
    state.searchLoaded = false;
    renderSearchResults();
    if (state.searchTab === 'posts') {
      var tag = hashtagQuery(q);
      sb.from('social_posts')
        .select('id, author_id, text, image_url, repost_of, repost_author_id, created_at, social_profiles!social_posts_author_id_fkey(nick, name, gender, avatar_url, is_private), repost_author:social_profiles!social_posts_repost_author_id_fkey(nick, name, gender, avatar_url, is_private)')
        .ilike('text', tag ? '%#' + tag + '%' : '%' + q + '%')
        .not('text', 'like', STORY_PREFIX + '%')
      .not('text', 'like', HIGHLIGHT_PREFIX + '%')
        .not('text', 'like', GROUP_PREFIX + '%')
        .order('created_at', { ascending: false })
        .limit(tag ? 100 : 30)
        .then(function (res) {
          if (seq !== state.searchSeq) return;
          state.searchBusy = false;
          state.searchLoaded = true;
          var list = res && !res.error ? filterVisiblePosts((res.data || []).map(mapPost)) : [];
          if (tag) {
            var want = tag.toLowerCase();
            list = list.filter(function (p) {
              var tags = extractHashtags(p.text || '');
              for (var ti = 0; ti < tags.length; ti++) {
                if (tags[ti].toLowerCase() === want) return true;
              }
              return false;
            }).slice(0, 100);
          }
          state.searchPosts = list;
          renderSearchResults();
        }).catch(function () {
          if (seq !== state.searchSeq) return;
          state.searchBusy = false;
          state.searchLoaded = true;
          state.searchPosts = [];
          renderSearchResults();
        });
      return;
    }
    var pat = '%' + q + '%';
    var qNick = sb.from('social_profiles').select('id, nick, name, gender, avatar_url').ilike('nick', pat).order('nick', { ascending: true }).limit(30);
    var qName = sb.from('social_profiles').select('id, nick, name, gender, avatar_url').ilike('name', pat).order('nick', { ascending: true }).limit(30);
    Promise.all([qNick, qName]).then(function (out) {
      if (seq !== state.searchSeq) return;
      state.searchBusy = false;
      state.searchLoaded = true;
      var rows = [];
      if (out[0] && !out[0].error) rows = rows.concat(out[0].data || []);
      if (out[1] && !out[1].error) rows = rows.concat(out[1].data || []);
      var seen = {};
      var list = [];
      rows.forEach(function (p) {
        if (!p || !p.id || seen[p.id]) return;
        seen[p.id] = true;
        list.push(p);
      });
      list.sort(function (a, b) { return String(a.nick || '').localeCompare(String(b.nick || '')); });
      state.searchPeople = list.slice(0, 30);
      renderSearchResults();
    }).catch(function () {
      if (seq !== state.searchSeq) return;
      state.searchBusy = false;
      state.searchLoaded = true;
      state.searchPeople = [];
      renderSearchResults();
    });
  }

  function openHashtag(tag) {
    if (!me) return;
    var clean = normalizeHashtag(tag);
    if (!clean) return;
    closeMentionSuggest();
    if (state.view !== 'search') state.prevView = state.view;
    state.view = 'search';
    state.searchQuery = '#' + clean;
    state.searchTab = 'posts';
    state.searchPosts = [];
    state.searchPeople = [];
    state.searchBusy = false;
    state.searchLoaded = true;
    state.searchSeq++;
    if (searchTimer) {
      clearTimeout(searchTimer);
      searchTimer = null;
    }
    render();
    runSearch();
  }

  function openSearch() {
    if (!me) return;
    if (state.view !== 'search') state.prevView = state.view;
    state.view = 'search';
    state.searchQuery = '';
    state.searchTab = 'posts';
    state.searchPosts = [];
    state.searchPeople = [];
    state.searchBusy = false;
    state.searchLoaded = true;
    state.searchSeq++;
    if (searchTimer) {
      clearTimeout(searchTimer);
      searchTimer = null;
    }
    render();
    var input = $('searchInput');
    if (input) {
      setTimeout(function () {
        try { input.focus(); } catch (e) {}
      }, 80);
    }
  }

  // MARK: - Events

  function onClick(ev) {
    if (Date.now() < storySwipeGuardUntil) return;
    if (Date.now() < chatLongPressUntil) {
      var lpArea = ev.target && ev.target.closest ? ev.target.closest('#chatMessages') : null;
      if (lpArea) {
        chatLongPressUntil = 0;
        return;
      }
    }
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id') || '';
    var postId = el.getAttribute('data-post') || '';
    if (act === 'setup-save') { saveSetup(); return; }
    if (act === 'copy-schema') { copySchema(); return; }
    if (act === 'open-notifications') { openNotifications(); return; }
    if (act === 'open-search') { openSearch(); return; }
    if (act === 'open-story') { openStoryViewer(id); return; }
    if (act === 'story-open-user') {
      closeStoryViewer();
      if (id) openUser(id);
      return;
    }
    if (act === 'new-story') { openStoryCreate(); return; }
    if (act === 'close-story') { closeStoryViewer(); return; }
    if (act === 'story-prev') { prevStory(); return; }
    if (act === 'story-next') { advanceStory(); return; }
    if (act === 'send-story-reply') { sendStoryReply(); return; }
    if (act === 'like-story') { toggleStoryLike(id); return; }
    if (act === 'story-viewers') { openStoryViewers(id); return; }
    if (act === 'pick-story-image') { state.pickTarget = 'story'; triggerFilePicker('image/*'); return; }
    if (act === 'remove-story-image') {
      if (state.storyCreate && state.storyCreate.image && state.storyCreate.image.url) URL.revokeObjectURL(state.storyCreate.image.url);
      if (state.storyCreate) state.storyCreate.image = null;
      renderStoryCreateSheet();
      return;
    }
    if (act === 'publish-story') { publishStory(); return; }
    if (act === 'story-to-highlight') { openStoryToHighlight(id); return; }
    if (act === 'open-highlights') {
      openHighlight(el.getAttribute('data-owner') || me.id, null);
      return;
    }
    if (act === 'open-highlight') {
      openHighlight(el.getAttribute('data-owner') || me.id, id);
      return;
    }
    if (act === 'highlights-back') { backFromHighlights(); return; }
    if (act === 'new-highlight') { openNewHighlightEditor(); return; }
    if (act === 'save-highlight') { saveNewHighlight(); return; }
    if (act === 'pick-highlight-cover') {
      state.pickTarget = 'highlight-cover';
      triggerFilePicker('image/*');
      return;
    }
    if (act === 'pick-highlight-pick-cover') {
      state.pickTarget = 'highlight-cover';
      triggerFilePicker('image/*');
      return;
    }
    if (act === 'pick-highlight-image') {
      state.pickTarget = 'highlight-story';
      triggerFilePicker('image/*');
      return;
    }
    if (act === 'remove-highlight-cover') {
      if (state.highlightEditor) {
        revokeHighlightPic(state.highlightEditor.cover);
        state.highlightEditor.cover = null;
        renderHighlightEditorSheet();
      }
      return;
    }
    if (act === 'remove-highlight-pick-cover') {
      if (state.highlightPickStory) {
        revokeHighlightPic(state.highlightPickStory.cover);
        state.highlightPickStory.cover = null;
        renderStoryToHighlightSheet();
      }
      return;
    }
    if (act === 'remove-highlight-image') {
      if (state.highlightEditor) {
        revokeHighlightPic(state.highlightEditor.image);
        state.highlightEditor.image = null;
        renderHighlightEditorSheet();
      }
      return;
    }
    if (act === 'add-story-to-highlight') { addStoryToHighlight(id); return; }
    if (act === 'save-story-highlight') { saveStoryAsNewHighlight(); return; }
    if (act === 'highlight-prev') { stepHighlight(-1); return; }
    if (act === 'highlight-next') { stepHighlight(1); return; }
    if (act === 'toggle-story-close') {
      if (!state.storyCreate) return;
      state.storyCreate.closeOnly = !state.storyCreate.closeOnly;
      if (state.storyCreate.closeOnly && !state.closePeopleLoaded) {
        loadClosePeople().then(function () { if (state.storyCreate) renderStoryCreateSheet(); });
      }
      renderStoryCreateSheet();
      return;
    }
    if (act === 'toggle-story-close-friend') {
      if (!me || !id) return;
      toggleCloseFriend(me.id, id);
      var storyOn = readCloseFriends(me.id).indexOf(id) !== -1;
      el.classList.toggle('selected', storyOn);
      el.setAttribute('aria-pressed', storyOn ? 'true' : 'false');
      var storyChk = el.querySelector('.group-pick-check');
      if (storyChk) storyChk.textContent = storyOn ? '✓' : '';
      return;
    }
    if (act === 'open-photo') {
      var openUrl = el.getAttribute('data-url') || '';
      var galleryRaw = el.getAttribute('data-urls') || '';
      var gallery = galleryRaw ? galleryRaw.split('|').filter(function (u) { return !!u; }) : [];
      openPhotoViewer(openUrl, gallery, Number(el.getAttribute('data-index')) || 0);
      return;
    }
    if (act === 'close-photo') { closePhotoViewer(); return; }
    if (act === 'photo-prev') { stepPhotoViewer(-1); return; }
    if (act === 'photo-next') { stepPhotoViewer(1); return; }
    if (act === 'search-back') {
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
      state.searchSeq++;
      state.view = state.prevView && state.prevView !== 'search' ? state.prevView : 'feed';
      render();
      if (state.view === 'chat' && state.activeChatId) {
        loadMessages(false);
        startChatPolling();
      } else if (state.view === 'group' && state.activeGroupId) {
        loadGroupMessages(false);
        startChatPolling();
      }
      return;
    }
    if (act === 'search-tab') {
      var stab = el.getAttribute('data-v') === 'people' ? 'people' : 'posts';
      if (stab === state.searchTab) return;
      state.searchTab = stab;
      render();
      if (String(state.searchQuery || '').trim()) {
        if (searchTimer) {
          clearTimeout(searchTimer);
          searchTimer = null;
        }
        runSearch();
      }
      return;
    }
    if (act === 'open-search-post') {
      openPostFromNotification(id);
      return;
    }
    if (act === 'open-bookmarks') { openBookmarks(); return; }
    if (act === 'bookmarks-back') { state.view = 'settings'; state.profileEdit = false; render(); return; }
    if (act === 'bookmark') { toggleBookmark(id); return; }
    if (act === 'open-notification') { openNotification(id); return; }
    if (act === 'notif-filter') { state.notifFilter = el.getAttribute('data-v') === 'unread' ? 'unread' : 'all'; render(); return; }
    if (act === 'notifications-back') {
      state.notifUnread = {};
      pendingPostFocus = null;
      state.view = state.prevView && state.prevView !== 'notifications' ? state.prevView : 'feed';
      render();
      if (state.view === 'chat' && state.activeChatId) {
        loadMessages(false);
        startChatPolling();
      } else if (state.view === 'group' && state.activeGroupId) {
        loadGroupMessages(false);
        startChatPolling();
      }
      return;
    }
    if (act === 'auth-mode') { state.authMode = el.getAttribute('data-mode') === 'signup' ? 'signup' : 'signin'; render(); return; }
    if (act === 'pick-gender') {
      state.signupGender = el.getAttribute('data-gender') === 'f' ? 'f' : 'm';
      var gbtns = document.querySelectorAll('[data-act="pick-gender"]');
      for (var g = 0; g < gbtns.length; g++) {
        gbtns[g].classList.toggle('active', gbtns[g].getAttribute('data-gender') === state.signupGender);
      }
      return;
    }
    if (act === 'submit-auth') { submitAuth(); return; }
    if (act === 'forgot') { forgotPassword(); return; }
    if (act === 'save-password') { savePassword(); return; }
    if (act === 'pick-compose-image') {
      if (state.composeImages.length >= MAX_PHOTOS) {
        toast('Можно прикрепить не больше ' + MAX_PHOTOS + ' фото');
        return;
      }
      state.pickTarget = 'compose';
      triggerFilePicker('image/*');
      return;
    }
    if (act === 'pick-compose-video') { state.pickTarget = 'compose-video'; triggerFilePicker('video/*'); return; }
    if (act === 'remove-compose-image') {
      var cidx = Number(el.getAttribute('data-v'));
      if (!isFinite(cidx) || cidx < 0 || cidx >= state.composeImages.length) cidx = 0;
      var removedImg = state.composeImages.splice(cidx, 1)[0];
      if (removedImg && removedImg.url) URL.revokeObjectURL(removedImg.url);
      render();
      return;
    }
    if (act === 'remove-compose-video') {
      if (state.composeVideo && state.composeVideo.url) URL.revokeObjectURL(state.composeVideo.url);
      state.composeVideo = null;
      render();
      return;
    }
    if (act === 'open-poll') {
      if (!state.composePoll) {
        state.composePoll = { q: '', options: ['', ''] };
        render();
      }
      setTimeout(function () {
        var el2 = $('pollQuestion');
        if (el2) { try { el2.focus(); } catch (e) {} }
      }, 60);
      return;
    }
    if (act === 'remove-poll') {
      state.composePoll = null;
      render();
      return;
    }
    if (act === 'add-poll-option') {
      if (state.composePoll && state.composePoll.options.length < 4) {
        state.composePoll.options.push('');
        var nidx = state.composePoll.options.length - 1;
        render();
        setTimeout(function () {
          var inp = $('pollOption-' + nidx);
          if (inp) { try { inp.focus(); } catch (e) {} }
        }, 60);
      }
      return;
    }
    if (act === 'remove-poll-option') {
      var ridx = Number(el.getAttribute('data-v'));
      if (state.composePoll && state.composePoll.options.length > 2 && ridx >= 0 && ridx < state.composePoll.options.length) {
        state.composePoll.options.splice(ridx, 1);
        render();
      }
      return;
    }
    if (act === 'poll-vote') {
      pollVote(postId, Number(el.getAttribute('data-v')));
      return;
    }
    if (act === 'play-video') {
      var wrap = el.parentNode;
      var vidEl = wrap ? wrap.querySelector('video') : null;
      if (vidEl) {
        var playRes = vidEl.play();
        if (playRes && playRes.catch) playRes.catch(function () {});
      }
      el.hidden = true;
      return;
    }
    if (act === 'publish') { publishPost(); return; }
    if (act === 'dismiss-welcome') { state.justSignedUp = false; render(); return; }
    if (act === 'load-more') { loadFeed(false); return; }
    if (act === 'like') { toggleLike(id); return; }
    if (act === 'repost') { toggleRepost(id); return; }
    if (act === 'toggle-private') { togglePrivate(); return; }
    if (act === 'follow-requests') { openFollowRequests(); return; }
    if (act === 'follow-accept') { answerFollowRequest(id, true); return; }
    if (act === 'follow-accept-notif') { answerFollowRequest(id, true, true); return; }
    if (act === 'follow-reject') { answerFollowRequest(id, false); return; }
    if (act === 'accounts') { openAccountsSheet(); return; }
    if (act === 'accounts-noop') { return; }
    if (act === 'switch-account') { switchAccount(id, false); return; }
    if (act === 'add-account') { startAddAccount(); return; }
    if (act === 'cancel-add-account') { cancelAddAccount(); return; }
    if (act === 'comments') { toggleComments(id); return; }
    if (act === 'send-comment') { sendComment(id); return; }
    if (act === 'delete-comment') { deleteComment(id, postId); return; }
    if (act === 'like-comment') { toggleCommentLike(postId, id); return; }
    if (act === 'reply-comment') { startCommentReply(postId, id); return; }
    if (act === 'cancel-comment-reply') { cancelCommentReply(postId); return; }
    if (act === 'post-menu') { postMenu(id); return; }
    if (act === 'pin-post') { togglePinPost(id); return; }
    if (act === 'forward-post') { openForwardSheet(id); return; }
    if (act === 'forward-to') { sendForward(id); return; }
    if (act === 'edit-post') { openEditPost(id); return; }
    if (act === 'save-post-edit') { savePostEdit(id); return; }
    if (act === 'cancel-post-edit') { closeSheet(); return; }
    if (act === 'delete-post') { deletePost(id); return; }
    if (act === 'report-post') { reportSheet('post', id, 'Жалоба на запись'); return; }
    if (act === 'report-profile') { reportSheet('profile', id, 'Жалоба на профиль'); return; }
    if (act === 'report-send') { sendReport(el.getAttribute('data-kind'), id, el.getAttribute('data-reason')); return; }
    if (act === 'open-user') { openUser(id); return; }
    if (act === 'follow') { toggleFollow(id); return; }
    if (act === 'dismiss-rec') { dismissRec(id); return; }
    if (act === 'open-chat-user') { openChatWithUser(id); return; }
    if (act === 'user-menu') { userMenu(id); return; }
    if (act === 'block-user') { blockUser(id); return; }
    if (act === 'unblock-user') { unblockUser(id); return; }
    if (act === 'unblock-sheet') { unblockFromSheet(id); return; }
    if (act === 'blocked-list') { openBlockedSheet(); return; }
    if (act === 'rules') { openRules(); return; }
    if (act === 'notif-settings') { openNotificationSettingsSheet(); return; }
    if (act === 'close-friends') { openCloseFriendsSheet(); return; }
    if (act === 'toggle-close-friend') {
      if (!me || !id) return;
      toggleCloseFriend(me.id, id);
      var closeOn = readCloseFriends(me.id).indexOf(id) !== -1;
      el.classList.toggle('selected', closeOn);
      el.setAttribute('aria-pressed', closeOn ? 'true' : 'false');
      var closeChk = el.querySelector('.group-pick-check');
      if (closeChk) closeChk.textContent = closeOn ? '✓' : '';
      if (state.view === 'settings') render();
      return;
    }
    if (act === 'toggle-mute-chat') {
      if (!me || !id) return;
      toggleChatMute(id);
      el.classList.toggle('on', !isChatMuted(id));
      return;
    }
    if (act === 'toggle-mute-group') {
      if (!me || !id) return;
      toggleGroupMute(id);
      el.classList.toggle('on', !isGroupMuted(id));
      return;
    }
    if (act === 'open-settings') { state.view = 'settings'; state.profileEdit = false; render(); return; }
    if (act === 'settings-back') { state.view = 'profile'; state.profileEdit = false; state.profilePostsLoaded = false; render(); return; }
    if (act === 'admin') { openAdmin(); return; }
    if (act === 'admin-back') { state.view = 'settings'; state.profileEdit = false; render(); return; }
    if (act === 'admin-toggle-moderator') { adminToggleModerator(id); return; }
    if (act === 'admin-section') {
      var sec = el.getAttribute('data-v') || 'reports';
      state.admin.section = sec;
      state.admin.loaded[sec] = false;
      state.admin.busy = false;
      render();
      return;
    }
    if (act === 'admin-delete-post') { adminDeletePost(id); return; }
    if (act === 'admin-delete-comment') { adminDeleteComment(id); return; }
    if (act === 'admin-delete-message') { adminDeleteMessage(id, el.getAttribute('data-table') || 'messages'); return; }
    if (act === 'admin-dismiss-report') { adminDismissReport(id); return; }
    if (act === 'admin-toggle-admin') { adminToggleAdmin(id); return; }
    if (act === 'open-chat') { openChat(id); return; }
    if (act === 'open-group') { openGroup(id); return; }
    if (act === 'search-open-chat') {
      openChatFromSearch(el.getAttribute('data-conv') || '', el.getAttribute('data-other') || '', null);
      return;
    }
    if (act === 'search-open-group') {
      openGroup(el.getAttribute('data-group') || '');
      return;
    }
    if (act === 'search-open-message') {
      var msgKind = el.getAttribute('data-kind') || '';
      var msgCreated = el.getAttribute('data-created') || '';
      if (msgKind === 'group') {
        var searchGid = el.getAttribute('data-group') || '';
        openGroup(searchGid, null, { groupId: searchGid, messageId: id, createdAt: msgCreated });
      } else {
        var searchConv = el.getAttribute('data-conv') || '';
        openChatFromSearch(searchConv, el.getAttribute('data-other') || '', { convId: searchConv, messageId: id, createdAt: msgCreated });
      }
      return;
    }
    if (act === 'open-group-create') { openGroupCreate(); return; }
    if (act === 'toggle-group-pick') { toggleGroupPick(id); return; }
    if (act === 'create-group') { createGroup(); return; }
    if (act === 'leave-group') { openLeaveGroupSheet(); return; }
    if (act === 'confirm-leave-group') { leaveGroup(); return; }
    if (act === 'cancel-leave-group') { closeSheet(); return; }
    if (act === 'open-group-members') { openGroupMembers(); return; }
    if (act === 'open-group-add') { openGroupAddMembers(); return; }
    if (act === 'toggle-group-add-pick') { toggleGroupAddPick(id); return; }
    if (act === 'confirm-group-add') { addSelectedGroupMembers(); return; }
    if (act === 'ask-remove-group-member') { openRemoveGroupMemberSheet(id); return; }
    if (act === 'confirm-remove-group-member') { removeGroupMember(id); return; }
    if (act === 'cancel-remove-group-member') {
      if (groupMembersSheet) renderGroupMembersSheet();
      else openGroupMembers();
      return;
    }
    if (act === 'back-chats') {
      stopChatPolling();
      state.view = 'chats';
      state.chatsLoaded = false;
      state.groupsLoaded = false;
      state.activeGroupId = null;
      state.activeGroup = null;
      state.groupMessages = [];
      state.groupReactions = {};
      state.groupMessagesSig = '';
      pendingChatFocus = null;
      pendingGroupFocus = null;
      chatFocusAnchor = null;
      groupFocusAnchor = null;
      chatUnreadDivider = null;
      groupUnreadDivider = null;
      chatPinned = null;
      groupPinned = null;
      resetChatSearchState();
      state.chatReply = null;
      render();
      return;
    }
    if (act === 'back-user') {
      state.view = state.prevView || 'feed';
      render();
      return;
    }
    if (act === 'send-message') { sendMessage(); return; }
    if (act === 'chat-photo') { openChatPhotoPicker(); return; }
    if (act === 'react-message') { toggleReaction(id, el.getAttribute('data-emoji') || ''); return; }
    if (act === 'reaction-chip') { toggleReaction(id, el.getAttribute('data-emoji') || ''); return; }
    if (act === 'reply-message') { startMessageReply(id); return; }
    if (act === 'cancel-message-reply') { cancelMessageReply(); return; }
    if (act === 'edit-message') { openEditMessageSheet(id); return; }
    if (act === 'save-message-edit') { saveMessageEdit(id); return; }
    if (act === 'cancel-message-edit') { closeSheet(); return; }
    if (act === 'copy-message') {
      var copyMsg = chatMessageCopyText(id);
      closeSheet();
      if (!copyMsg) { toast('Нечего скопировать'); return; }
      copyText(copyMsg).then(function (ok) {
        toast(ok === false ? 'Не удалось скопировать' : 'Скопировано');
      });
      return;
    }
    if (act === 'pin-message') { pinChatMessage(id); return; }
    if (act === 'unpin-message') { unpinChatMessage(); return; }
    if (act === 'jump-to-pinned') { jumpToPinnedMessage(); return; }
    if (act === 'chat-search-toggle') { toggleChatSearch(); return; }
    if (act === 'chat-search-close') { closeChatSearch(); return; }
    if (act === 'chat-search-prev') { stepChatSearch(-1); return; }
    if (act === 'chat-search-next') { stepChatSearch(1); return; }
    if (act === 'report-message') { reportSheet('message', id, 'Пожаловаться на сообщение'); return; }
    if (act === 'ask-delete-message') { openDeleteMessageSheet(id); return; }
    if (act === 'confirm-delete-message') { deleteOwnMessage(id); return; }
    if (act === 'cancel-delete-message') { closeSheet(); return; }
    if (act === 'jump-to-message') { focusChatMessage(id); return; }
    if (act === 'pick-mention') { pickMention(el); return; }
    if (act === 'pick-hashtag') { pickHashtag(el); return; }
    if (act === 'open-mention') { openMention(el.getAttribute('data-nick') || ''); return; }
    if (act === 'open-hashtag') { openHashtag(el.getAttribute('data-tag') || ''); return; }
    if (act === 'voice-toggle') { toggleVoiceRecording(); return; }
    if (act === 'play-voice') { toggleVoicePlayback(el); return; }
    if (act === 'visibility') {
      var v = el.getAttribute('data-v');
      if (v && v !== me.visibility) updateMe({ visibility: v }, 'Видимость сохранена');
      return;
    }
    if (act === 'dm') {
      var d = el.getAttribute('data-v');
      if (d) setDmPolicy(d);
      return;
    }
    if (act === 'theme') {
      var th = el.getAttribute('data-v');
      if (th === 'dark' || th === 'light' || th === 'yahya') setTheme(th);
      return;
    }
    if (act === 'edit-profile') { state.view = 'settings'; state.profileEdit = true; render(); return; }
    if (act === 'cancel-edit-profile') { state.profileEdit = false; render(); return; }
    if (act === 'save-profile') { saveProfile(); return; }
    if (act === 'add-profile-link') { openProfileLinkSheet(); return; }
    if (act === 'pick-profile-link-service') { pickProfileLinkService(el.getAttribute('data-service') || ''); return; }
    if (act === 'save-profile-link') { saveProfileLink(); return; }
    if (act === 'remove-profile-link') { removeProfileLink(Number(el.getAttribute('data-index'))); return; }
    if (act === 'pick-avatar') { state.pickTarget = 'avatar'; triggerFilePicker(); return; }
    if (act === 'logout') { logout(); return; }
  }

  function triggerFilePicker(accept, multiple) {
    var input = $('socialFileInput');
    if (!input) return;
    input.multiple = !!multiple;
    input.setAttribute('accept', accept || 'image/*');
    input.click();
  }

  function onInput(ev) {
    var t = ev.target;
    if (!t || !t.id) return;
    if (t.id === 'chatInput') {
      var draftGroup = state.view === 'group';
      var draftId = draftGroup ? state.activeGroupId : state.activeChatId;
      if (draftId) saveChatDraft(draftGroup, draftId, t.value);
      if (!String(t.value || '').trim()) {
        var draftNote = $('chatDraftNote');
        if (draftNote) draftNote.hidden = true;
      }
      return;
    }
    if (t.id === 'chatSearchInput') {
      chatSearchQuery = t.value;
      chatSearchMatches = computeChatSearchMatches();
      if (!chatSearchMatches.length) {
        chatSearchIndex = -1;
      } else {
        chatSearchIndex = chatSearchMatches.length - 1;
        focusChatMessage(chatSearchMatches[chatSearchIndex]);
      }
      updateChatSearchUi();
      return;
    }
    if (t.id === 'authEmail') { state.authForm.email = t.value; return; }
    if (t.id === 'authPassword') { state.authForm.password = t.value; return; }
    if (t.id === 'authNick') { state.authForm.nick = t.value; return; }
    if (t.id === 'composeText') {
      state.composeText = t.value;
      if (!maybeShowHashtags(t)) maybeShowMentions(t);
      return;
    }
    if (t.id === 'storyText') {
      state.storyText = t.value;
      return;
    }
    if (t.id === 'highlightTitle') {
      if (state.highlightEditor) state.highlightEditor.title = t.value;
      return;
    }
    if (t.id === 'highlightStoryText') {
      if (state.highlightEditor) state.highlightEditor.text = t.value;
      return;
    }
    if (t.id === 'highlightPickTitle') {
      if (state.highlightPickStory) state.highlightPickStory.title = t.value;
      return;
    }
    if (t.id === 'groupNameInput') {
      if (state.groupCreate) state.groupCreate.name = t.value;
      return;
    }
    if (t.id === 'profileLinkLabel') {
      if (profileLinkDraft) profileLinkDraft.label = t.value;
      return;
    }
    if (t.id === 'profileLinkUrl') {
      if (profileLinkDraft) profileLinkDraft.url = t.value;
      return;
    }
    if (t.id.indexOf('commentInput-') === 0) {
      maybeShowMentions(t);
      return;
    }
    if (t.id === 'pollQuestion') {
      if (state.composePoll) state.composePoll.q = t.value;
      return;
    }
    if (t.id.indexOf('pollOption-') === 0) {
      var pidx = Number(t.id.slice('pollOption-'.length));
      if (state.composePoll && pidx >= 0 && pidx < state.composePoll.options.length) {
        state.composePoll.options[pidx] = t.value;
      }
      return;
    }
    if (t.id === 'searchInput') {
      state.searchQuery = t.value;
      state.searchSeq++;
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
      if (!t.value.trim()) {
        state.searchPosts = [];
        state.searchPeople = [];
        state.searchBusy = false;
        state.searchLoaded = true;
        renderSearchResults();
        return;
      }
      state.searchBusy = true;
      state.searchLoaded = false;
      renderSearchResults();
      searchTimer = setTimeout(function () {
        searchTimer = null;
        runSearch();
      }, 280);
      return;
    }
    if (t.id === 'chatsSearch') {
      state.chatsQuery = t.value;
      state.chatsSearchSeq++;
      if (chatsSearchTimer) {
        clearTimeout(chatsSearchTimer);
        chatsSearchTimer = null;
      }
      if (!t.value.trim()) {
        state.chatsSearchBusy = false;
        state.chatsSearchLoaded = true;
        state.chatsSearchChats = [];
        state.chatsSearchMessages = [];
        renderChatsList();
        return;
      }
      state.chatsSearchBusy = true;
      state.chatsSearchLoaded = false;
      state.chatsSearchChats = [];
      state.chatsSearchMessages = [];
      renderChatsList();
      chatsSearchTimer = setTimeout(function () {
        chatsSearchTimer = null;
        runChatsSearch();
      }, 280);
      return;
    }
    if (t.id === 'bookmarksSearch') {
      state.bookmarksQuery = t.value;
      renderBookmarksList();
      return;
    }
    if (t.id === 'peopleSearch') {
      state.peopleQuery = t.value;
      state.peopleSeq++;
      clearTimeout(onInput.peopleTimer);
      onInput.peopleTimer = null;
      var pq = t.value.trim();
      if (!pq) {
        state.people = [];
        state.peopleBusy = false;
        state.peopleLoaded = true;
        if (!state.recsLoaded && !state.recsBusy) loadRecommendations();
        renderPeopleList();
        return;
      }
      state.people = [];
      state.peopleBusy = true;
      state.peopleLoaded = false;
      renderPeopleList();
      onInput.peopleTimer = setTimeout(function () {
        onInput.peopleTimer = null;
        loadPeople();
      }, 300);
      return;
    }
  }

  function onKeydown(ev) {
    var t = ev.target;
    if (ev.key === 'Escape') {
      var pvEl = $('photoViewer');
      if (pvEl && !pvEl.hidden) { closePhotoViewer(); return; }
      if (state.storyViewer) closeStoryViewer();
      else if (state.storyCreate) closeSheet();
      return;
    }
    if (ev.key !== 'Enter') return;
    if (!t || !t.id) return;
    if (t.id === 'storyReplyInput') {
      ev.preventDefault();
      sendStoryReply();
      return;
    }
    if (t.id === 'chatInput') {
      ev.preventDefault();
      sendMessage();
      return;
    }
    if (t.id.indexOf('commentInput-') === 0) {
      ev.preventDefault();
      var pid = t.getAttribute('data-post');
      if (pid) sendComment(pid);
    }
  }

  function bindGlobal() {
    document.addEventListener('click', onClick);
    document.addEventListener('click', onPostDoubleTap);
    document.addEventListener('input', onInput);
    document.addEventListener('change', function (ev) {
      var t = ev.target;
      if (t && t.id === 'authConsent') state.authForm.consent = !!t.checked;
    });
    document.addEventListener('search', function (ev) {
      var t = ev.target;
      if (t && t.id === 'chatsSearch' && !String(t.value || '').trim()) onInput(ev);
      if (t && t.id === 'chatSearchInput') onInput(ev);
    });
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('pointerdown', onChatPointerDown);
    document.addEventListener('pointermove', onChatPointerMove);
    document.addEventListener('pointerup', cancelChatLongPress);
    document.addEventListener('pointercancel', cancelChatLongPress);
    document.addEventListener('pointerdown', onStorySwipeDown);
    document.addEventListener('pointermove', onStorySwipeMove);
    document.addEventListener('pointerup', onStorySwipeUp);
    document.addEventListener('pointercancel', onStorySwipeCancel);
    document.addEventListener('pointerdown', onPageSwipeDown);
    document.addEventListener('pointerup', onPageSwipeUp);
    document.addEventListener('pointercancel', onPageSwipeCancel);
    window.addEventListener('popstate', onCommunityPopState);
    document.addEventListener('contextmenu', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var bubble = t.closest('#chatMessages .bubble');
      if (!bubble) return;
      ev.preventDefault();
      cancelChatLongPress();
      var msgId = bubble.getAttribute('data-msg');
      if (msgId) {
        chatLongPressUntil = Date.now() + 700;
        openReactionPicker(msgId);
      }
    });
    document.addEventListener('focusout', function (ev) {
      var t = ev.target;
      if (!t || !t.id) return;
      if (t.id === 'storyReplyInput') {
        resumeStoryTimer();
        return;
      }
      if (t.id === 'composeText' || t.id.indexOf('commentInput-') === 0) {
        setTimeout(function () {
          var box = $('mentionSuggest');
          if (box && !box.hidden && document.activeElement !== t) closeMentionSuggest();
        }, 180);
      }
    });
    document.addEventListener('focusin', function (ev) {
      var t = ev.target;
      if (!t || t.id !== 'storyReplyInput') return;
      pauseStoryTimer();
    });
    window.addEventListener('scroll', function () {
      var box = $('mentionSuggest');
      if (box && !box.hidden) closeMentionSuggest();
    }, true);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) return;
      if (!session || !me || !state.ready) return;
      loadNotifications(state.view === 'notifications');
      if (state.view === 'feed') loadStories();
    });

    var sheetClose = $('socialSheetClose');
    if (sheetClose) sheetClose.addEventListener('click', closeSheet);
    var sheet = $('socialSheet');
    if (sheet) {
      sheet.addEventListener('click', function (ev) {
        if (ev.target === sheet) closeSheet();
      });
    }
    var photoViewer = $('photoViewer');
    if (photoViewer) {
      photoViewer.addEventListener('click', function (ev) {
        if (ev.target === photoViewer) closePhotoViewer();
      });
    }
    var tabbar = $('socialTabbar');
    if (tabbar) {
      tabbar.addEventListener('click', function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('[data-soc-tab]') : null;
        if (!btn) return;
        switchTab(btn.getAttribute('data-soc-tab'));
      });
    }
    var fileInput = $('socialFileInput');
    if (fileInput) {
      fileInput.addEventListener('change', function () {
        var files = fileInput.files ? Array.prototype.slice.call(fileInput.files) : [];
        fileInput.value = '';
        fileInput.multiple = false;
        if (files.length) onFilePicked(files[0], files);
      });
    }
    if ('serviceWorker' in navigator) {
      try { navigator.serviceWorker.register('./sw.js'); } catch (err) {}
    }
  }

  // MARK: - Init

  function pendingFresh(rec) {
    return !!rec && (!rec.ts || Date.now() - rec.ts < 24 * 3600 * 1000);
  }

  function readPendingCommunity() {
    try {
      var raw = localStorage.getItem(SHARE_FALLBACK_KEY);
      if (!raw) return null;
      var rec = JSON.parse(raw);
      return pendingFresh(rec) ? rec : null;
    } catch (e) {
      return null;
    }
  }

  function clearPendingCommunity() {
    pendingCommunity = null;
    try { localStorage.removeItem(SHARE_FALLBACK_KEY); } catch (e) {}
  }

  function dataUrlToBlob(dataUrl) {
    try {
      var parts = String(dataUrl).split(',');
      if (parts.length < 2) return null;
      var m = /^data:([^;]+)/.exec(parts[0]);
      var mime = m ? m[1] : 'image/jpeg';
      var bin = atob(parts[1]);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Blob([bytes], { type: mime });
    } catch (e) {
      return null;
    }
  }

  function applyPendingCommunity() {
    if (!pendingCommunity || !me) return false;
    var rec = pendingCommunity;
    clearPendingCommunity();
    var blob = rec.image ? dataUrlToBlob(rec.image) : null;
    if (blob) {
      if (state.composeImages && state.composeImages.length) {
        state.composeImages.forEach(function (img) {
          if (img && img.url) {
            try { URL.revokeObjectURL(img.url); } catch (e) {}
          }
        });
      }
      if (state.composeVideo && state.composeVideo.url) URL.revokeObjectURL(state.composeVideo.url);
      state.composeVideo = null;
      state.composeImages = [{ blob: blob, url: URL.createObjectURL(blob) }];
    }
    if (rec.text) state.composeText = String(rec.text).slice(0, 4000);
    state.view = 'feed';
    state.profileEdit = false;
    return true;
  }

  function bootSocial() {
    config = readConfig();
    if (!config || typeof supabase === 'undefined' || !supabase.createClient) {
      state.ready = true;
      state.view = 'setup';
      render();
      return;
    }
    sb = supabase.createClient(config.url, config.key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    sb.auth.onAuthStateChange(function (event, sess) {
      // Работу с базой запускаем вне обработчика, чтобы не блокировать сессию Supabase.
      setTimeout(function () {
        if (sess && sess.user && me && me.id === sess.user.id && (event === 'TOKEN_REFRESHED' || event === 'SIGNED_IN')) {
          saveAccountSession(sess, me);
        }
        if (event === 'PASSWORD_RECOVERY') {
          state.recoveryMode = true;
          state.ready = true;
          state.view = 'recover';
          if (sess) session = sess;
          render();
          return;
        }
        if (sess && (!session || !me)) {
          if (!session || session.user.id !== sess.user.id) startSession(sess);
        } else if (!sess && session) {
          endSession();
        }
      }, 0);
    });
    sb.auth.getSession().then(function (res) {
      var sess = res && res.data ? res.data.session : null;
      if (sess) {
        startSession(sess);
      } else {
        state.ready = true;
        state.view = 'auth';
        render();
      }
    }).catch(function () {
      state.ready = true;
      state.view = 'auth';
      render();
    });
  }

  function init() {
    applyTheme(readTheme());
    window.yahyaSocialBack = socialHandleBack;
    bindGlobal();
    pendingCommunity = readPendingCommunity();
    bootSocial();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
