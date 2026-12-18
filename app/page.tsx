import type React from 'react';

import type { Metadata } from 'next';

// ツール集のトップ（アプリ選択画面）は廃止した。各ツールは takumi-oda.com のトップに
// 個別に並べている。本番では staticwebapp.config.json の "/" ルートで 301 転送するので、
// このページはローカル開発や転送が効かない場合の保険として、同じ転送先へ案内する。
const PORTAL_URL = 'https://takumi-oda.com/';

export const metadata: Metadata = {
  title: 'ツール一覧は takumi-oda.com に移りました',
  robots: { index: false, follow: true },
};

export default function Home(): React.JSX.Element {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8 text-center dark:bg-gray-900">
      <meta httpEquiv="refresh" content={`0; url=${PORTAL_URL}`} />
      <p className="text-gray-700 dark:text-gray-300">
        ツール一覧は{' '}
        <a href={PORTAL_URL} className="text-blue-600 underline dark:text-blue-400">
          takumi-oda.com
        </a>{' '}
        に移りました。
      </p>
    </main>
  );
}
