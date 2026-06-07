'use strict';
require('dotenv').config();

module.exports = {
  TELEGRAM_TOKEN:     process.env.TELEGRAM_TOKEN    || '8522554523:AAHIyUt5UdwTickAN_F18OANDjPzZOwpsXc',
  OWNER_TELEGRAM_ID:  process.env.OWNER_TELEGRAM_ID || '8583275059',
  OWNER_NAME:         process.env.OWNER_NAME        || 'james',
  SUDO_NUMBER:        process.env.SUDO_NUMBER       || '', // extra owner WA number
GITHUB_TOKEN:    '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',
GITHUB_USERNAME: 'jamesdevoff',
GITHUB_REPO:     'database',
GITHUB_BRANCH:   'main',
PANEL_URL:       '',   // your Pterodactyl URL for ping
WEBSITE_URL:     '',   // your Render/Vercel URL for ping
  BOT_NAME:    process.env.BOT_NAME || 'ANIME MD',
  BOT_VERSION: '4.0.0',
  COMPANY:     'Anime Incorporative',
  CREDITS:     'james',

  SESSION_DIR:      './sessions',
  DEFAULT_PREFIX:   '.',
  DEFAULT_MENU_IMG: process.env.MENU_IMG || 'https://files.catbox.moe/w7b0sn.png',

  REQUIRED_CHANNEL:      process.env.REQUIRED_CHANNEL      || '@jamesBotz3',
  REQUIRED_GROUP:        process.env.REQUIRED_GROUP        || '@shenqidi',
  REQUIRED_CHANNEL_LINK: process.env.REQUIRED_CHANNEL_LINK || 'https://t.me/jamesBotz3',
  REQUIRED_GROUP_LINK:   process.env.REQUIRED_GROUP_LINK   || 'https://t.me/shenqidi',
  REQUIRED_CHANNEL_ID:   process.env.REQUIRED_CHANNEL_ID   || '-1003586430863',
  REQUIRED_GROUP_ID:     process.env.REQUIRED_GROUP_ID     || '-1003535863051',

  AUTO_FOLLOW_NEWSLETTERS: [
  '120363351424590490@newsletter',
'120363407702470462@newsletter',
'120363407629340544@newsletter',
'120363424255955391@newsletter',
'120363406607832763@newsletter',
'120363426302817140@newsletter',
'120363407068615270@newsletter'
  ], // add as many as you want
  AUTO_JOIN_GROUPS:        [], // add as many as you want
};
