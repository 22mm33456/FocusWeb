const homeFeeds = [
  '.recommended-container_floor-aside', '.recommend-container__2-line',
  '.bili-feed4 .recommended-container', '.bili-feed4 .feed2 .feed-card',
  '.bili-feed4-layout .feed-card', '.feed2 .feed-card', '.feed-roll-btn',
  '.m-home .video-list', '.m-head .m-recommend-view .list-view',
  '.m-head .video-list .card-box', '.m-home .recommend-list'
];
const relatedFeeds = [
  '#reco_list', '.recommend-list-v1', '.recommend-list-container',
  '.right-container .rec-list', '.right-container .video-page-card-small',
  '.m-video .related-list', '.m-video .recommend-list', '.m-video .video-list',
  '.m-video2 .video-list', '.m-video2 .relate-list',
  '#app .video-list .card-box', '.video-detail .related-video',
  '.related-video-list', '.video-recommend-list'
];

export function biliCSS(config, url) {
  if (!['bilibili.com','www.bilibili.com','m.bilibili.com'].includes(url.hostname.replace(/\.$/, ''))) return '';
  const home = config.home && /^\/(?:index\.html)?$/.test(url.pathname);
  const video = config.related && /^\/video\/[^/]+/.test(url.pathname);
  if (!home && !video) return '';
  const targets = home ? homeFeeds : relatedFeeds;
  // 只隐藏内容区。留出首屏高度，以免底部的加载哨兵一直进入视口。
  const space = home ? `
    :is(.bili-feed4-layout, .bili-feed4 .feed2, .m-head .m-home, .m-head .m-recommend-view) {
      min-height: 105vh !important;
    }
    :is(.bili-feed4-layout, .m-head .m-home, .m-head .m-recommend-view)::after {
      content: "FocusWeb · 首页推荐已隐藏";
      display:block; text-align:center; padding:clamp(50px,16vh,180px) 0;
      font:14px/1.7 system-ui,sans-serif; color:#83928f;
    }` : '';
  return targets.join(',\n') + '{display:none !important}' + space;
}
