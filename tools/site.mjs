// Where the site lives, and the codes search engines gave us. Read by tools/build_pages.mjs and tools/indexnow.mjs.

// The public address of the site. Change this one line when the site moves, then rebuild
// (python3 tools/build_catalog.py) and give the new sitemap.xml to Google Search Console and Bing Webmaster Tools.
export const SITE = 'https://skhaligh.github.io/qasas/';

// Proving to a search engine that the site is ours. Each one shows a meta tag when you add the site; paste only the
// content="…" value here and rebuild. The tag is written into index.html. Empty means no tag.
export const VERIFY = {
  google: '',   // Google Search Console, "HTML tag" method: <meta name="google-site-verification" content="…">
  bing: '',     // Bing Webmaster Tools, "HTML Meta Tag" method: <meta name="msvalidate.01" content="…">
};

// IndexNow: tells Bing, Yandex, Naver, Seznam and the search engines built on them about new or changed pages at
// once. The key is not a secret: the builder publishes it as <SITE><key>.txt so they can check the ping is ours.
export const INDEXNOW_KEY = '3a55dca3f6955f9093f866b52f797b94';
